from __future__ import annotations

import asyncio
import json
import os
import re
import stat
import time
import unicodedata
from dataclasses import dataclass
from datetime import datetime
from pathlib import Path

from backend.schemas import AiActivityItem, AiEventInput, AiPhase, AiProvider, AiStateEnvelope, AiTaskState

RECENT_SECONDS = 30 * 60
COMPLETED_DISPLAY_MS = 3 * 60 * 1000
TAIL_BYTES = 256 * 1024
ALERTS = {'waiting_user', 'completed', 'error'}
LABELS = {'antigravity': 'Antigravity', 'codex': 'Codex', 'claude': 'Claude Code', 'custom': 'Custom'}
PRIORITY = {'waiting_user': 6, 'error': 5, 'working': 4, 'thinking': 3, 'completed': 2, 'idle': 1}
STEP_STATUSES = {
    'done': 'done', 'completed': 'done', 'complete': 'done',
    'in_progress': 'in_progress', 'running': 'in_progress', 'working': 'in_progress',
    'skipped': 'skipped', 'cancelled': 'skipped', 'canceled': 'skipped',
    'failed': 'failed', 'error': 'failed',
}
ASYNC_WAIT_TOOLS = {'invoke_subagent', 'schedule', 'run_workflow'}
USER_REQUEST_RE = re.compile(r'<USER_REQUEST>\s*(.*?)\s*</USER_REQUEST>', re.DOTALL | re.IGNORECASE)
XML_TAG_RE = re.compile(r'</?[A-Z_][A-Z0-9_-]*\b[^>]*>')
GENERIC_PHASES = frozenset({
    '', '分析需求中', '处理任务中', '等待你的确认',
    '定位与排查中', '编写与修改代码', '测试与构建验证', '同步与检测平板',
    '执行命令中', '协同编码中', '子代理协作中',
})
READ_TOOLS = frozenset({'read_file', 'view_file', 'grep_search', 'find_by_name', 'list_dir', 'search_web', 'Read', 'Grep', 'Glob', 'WebFetch', 'WebSearch'})
EDIT_TOOLS = frozenset({'edit_file', 'write_file', 'replace_file_content', 'multi_replace_file_content', 'apply_patch', 'Edit', 'Write', 'MultiEdit'})


COMMAND_TOOLS = frozenset({'run_command', 'Bash', 'exec_command', 'shell_command', 'shell', 'exec'})


def _command_text(args: dict) -> str:
    for key in ('CommandLine', 'command', 'cmd', 'input', 'code'):
        raw = args.get(key)
        if isinstance(raw, str) and raw.strip():
            return raw.strip()
        if isinstance(raw, list) and raw:
            return ' '.join(str(part) for part in raw if part is not None).strip()
    return ''


def _infer_tool_phase(name: str, args: dict) -> str:
    if name in EDIT_TOOLS:
        return '编写与修改代码'
    if name in READ_TOOLS:
        return '定位与排查中'
    if name in ('invoke_subagent', 'send_message', 'run_workflow'):
        return '子代理协作中'
    if name == 'call_mcp_tool':
        tool_name = _text(args.get('ToolName')).strip("\"'")
        if tool_name in ('external_worker_run', 'external_ask'):
            return '协同编码中'
        return '调用扩展工具'
    if name in COMMAND_TOOLS:
        cmd = _command_text(args).lower()
        if any(k in cmd for k in ('pytest', 'pnpm build', 'typecheck', 'vite', 'tsc', 'build_apk', 'test')):
            return '测试与构建验证'
        if 'adb' in cmd:
            return '同步与检测平板'
        return '执行命令中'
    return '处理任务中'
CHATTER_PREFIX_RE = re.compile(
    r'^(?:好的.*|好吧.*|可以了.*|可以$|行$|嗯.*|呃.*|收到.*|继续.*|开始吧?$|已经.+|确实.+|然后.+|那个.+|还有.+|但是.+|不过.+|我(?:已经|现在|刚|把|觉得|这边).+)$'
)
POLITE_PREFIX_RE = re.compile(r'^(?:请帮我|请先|请|帮我|麻烦|能不能|可以帮我|帮忙)\s*')
CLAUSE_SPLIT_RE = re.compile(r'[，。！？；,!?]+')


def _text(value) -> str:
    return value.strip()[:500] if isinstance(value, str) else ''


def _concise_summary(text: str, max_len: int = 24) -> str:
    if max_len <= 0:
        return ''
    text = ''.join(c for c in text if unicodedata.category(c) not in ('So', 'Sk', 'Cf')
                   and c not in '\ufe0e\ufe0f\u20e3•◦·')
    text = re.sub(r'(?m)^\s*(?:[-+]|\d+[.)])\s+', '', text)
    text = re.sub(r'[*`#>~]|(?<!\w)_+|_+(?!\w)', '', text).strip()
    label = next((' '.join(line.split()) for line in text.splitlines() if line.strip()), '')
    if len(label) <= max_len:
        return label
    clause = re.split(r'[：，。—！？；:;,!?]|\.(?=\s|$)', label, maxsplit=1)[0].strip()
    label = clause or label
    if len(label) <= max_len:
        return label
    return label[:max_len - 1].rstrip() + '…'


def _object(value) -> dict:
    if isinstance(value, str):
        try:
            value = json.loads(value)
        except (ValueError, RecursionError):
            return {}
    return value if isinstance(value, dict) else {}


def _basename(raw: str) -> str:
    if not isinstance(raw, str):
        return ''
    path = raw.strip().strip("\"'").strip()
    return re.split(r'[/\\]', path)[-1]


def _touched_files(name: str, args: dict) -> list[str]:
    if name not in EDIT_TOOLS:
        return []
    if name == 'apply_patch':
        patch = args.get('patch') or args.get('input') or args.get('command')
        paths = re.findall(r'^\*\*\* (?:Add File|Update File|Move to): (.+)$', patch, re.M) if isinstance(patch, str) else []
    else:
        paths = [args.get(key) for key in ('Path', 'TargetFile', 'file_path', 'path', 'AbsolutePath')]
    return [base for path in paths if (base := _basename(path)) and base not in ('.', '..')]


def _extract_activity(name: str, args: dict, touched_files: list[str] | None = None) -> tuple[AiPhase, str, str] | None:
    if name in EDIT_TOOLS:
        files = _touched_files(name, args) if touched_files is None else touched_files
        return 'code', '编辑', files[-1][:24] if files else '代码文件'
    if name in ('read_file', 'view_file', 'Read'):
        target = _basename(args.get('Path') or args.get('AbsolutePath') or args.get('file_path'))
        return 'understand', '查看', target[:24] or '代码文件'
    if name in READ_TOOLS:
        query = _text(args.get('Query') or args.get('query') or args.get('Pattern') or args.get('pattern'))
        return 'understand', '排查', _concise_summary(query, max_len=16) or '项目文件'
    if name in COMMAND_TOOLS:
        cmd = _command_text(args).lower()
        if re.search(r'\b(?:pytest|test)\b', cmd):
            return 'verify', '测试', '后端全量'
        if re.search(r'\b(?:(?:pnpm|npm|yarn)\b[^;&|\n]*\bbuild|vite\s+build|typecheck|tsc)\b', cmd):
            return 'verify', '构建', '前端产物'
        if 'build_apk' in cmd:
            return 'verify', '打包', 'AirDesk.apk'
        if re.search(r'\badb\b', cmd):
            return 'review', '同步', 'MatePad Air'
        if name in ('exec_command', 'shell_command', 'shell', 'exec') and re.search(r'\b(?:rg|grep|git\s+(?:status|diff|log)|get-content|cat|sed|ls|dir|find)\b', cmd):
            return 'understand', '排查', '项目文件'
        return 'verify', '执行', '脚本命令' if name == 'exec' else '本地命令'
    if name == 'js':
        ns = _text(args.get('_namespace')).lower()
        code = _command_text(args).lower()
        if 'cua' in ns or 'browser' in code or 'cua.' in code:
            return 'review', '浏览', '网页验证'
        return 'verify', '执行', 'JS 脚本'
    if name == 'call_mcp_tool':
        tool_name = _text(args.get('ToolName')).strip("\"'")
        raw_args = args.get('Arguments')
        arguments = _object(raw_args)
        target = ' '.join(_text(arguments.get(key)) for key in ('target', 'role')).lower()
        if not target and isinstance(raw_args, str):
            target = raw_args.lower()
        if tool_name == 'external_worker_run':
            return 'code', '协同', 'Opus 精雕' if 'opus' in target else 'Claude' if 'claude' in target else 'Sol 编码'
        if tool_name == 'external_ask':
            return 'understand', '会诊', 'Opus 方案' if 'opus' in target else '跨模型讨论'
        return 'code', '调用', _concise_summary(tool_name, max_len=16) or '扩展工具'
    if name in ('invoke_subagent', 'send_message'):
        context = ' '.join(_text(args.get(key)) for key in (
            'Role', 'role', 'Type', 'type', 'AgentType', 'agent_type', 'Message', 'message',
        )).lower()
        if any(word in context for word in ('browser', 'viewport', '截图')):
            return 'review', '验收', '双视口截图'
        return 'understand', '协作', '子代理任务'
    if name == 'webview_browser':
        return 'review', '验收', '浏览器'
    return None


def _phase_from_label(label: str) -> AiPhase | None:
    if re.search(r'验收|截图|浏览器|复核|审阅|同步|\b(?:review|browser|viewport|acceptance)\b', label, re.I):
        return 'review'
    if re.search(r'测试|构建|打包|验证|\b(?:test|tests|build|verify|typecheck)\b', label, re.I):
        return 'verify'
    if re.search(r'编写|编辑|编码|修改|实现|落地|接入|\b(?:code|edit|write|implement)\b', label, re.I):
        return 'code'
    if re.search(r'理解|分析|查看|排查|检查|核查|阅读|规划|\b(?:understand|read|inspect|plan)\b', label, re.I):
        return 'understand'
    return None


def _list(value) -> list:
    if isinstance(value, str):
        try:
            value = json.loads(value)
        except (ValueError, RecursionError):
            return []
    return value if isinstance(value, list) else []


QUESTION_FIELD_RE = re.compile(r'"question"\s*:\s*"((?:\\.|[^"\\])+)"')


def _question(args: dict) -> str:
    direct = _text(args.get('question')) or _text(args.get('title'))
    if direct:
        return _concise_summary(direct, max_len=24) or direct
    raw_questions = args.get('questions')
    questions = _list(raw_questions)
    if questions:
        first = _object(questions[0])
        text = _text(first.get('question')) or _text(first.get('title'))
        if text:
            return _concise_summary(text, max_len=24) or text
    if isinstance(raw_questions, str):
        # Compact transcript logs may truncate long JSON-encoded `questions` strings.
        match = QUESTION_FIELD_RE.search(raw_questions)
        if match:
            try:
                decoded = json.loads(f'"{match.group(1)}"')
            except ValueError:
                decoded = match.group(1)
            text = _text(decoded)
            if text:
                return _concise_summary(text, max_len=24) or text
    return '等待你的确认'


def _extract_clean_topic(text: str, max_len: int = 18) -> str | None:
    """Return a clean short task title only when the prompt itself is concise; never chop long chatter."""
    if not isinstance(text, str):
        return None
    match = USER_REQUEST_RE.search(text)
    if match:
        text = match.group(1)
    text = XML_TAG_RE.sub(' ', text)
    stripped = ''.join(
        c for c in text if unicodedata.category(c) not in ('So', 'Sk', 'Cf')
        and c not in '\ufe0e\ufe0f\u20e3•◦·'
    )
    stripped = re.sub(r'(?m)^\s*(?:[-+]|\d+[.)])\s+', '', stripped)
    stripped = re.sub(r'[*`#>~]|(?<!\w)_+|_+(?!\w)', '', stripped).strip()
    lines = [' '.join(line.split()) for line in stripped.splitlines() if line.strip()]
    if not lines:
        return None
    first = POLITE_PREFIX_RE.sub('', lines[0]).strip(' ，,、：:。！？!?')
    if len(first) < 3 or CHATTER_PREFIX_RE.match(first):
        return None
    clauses = [part.strip() for part in CLAUSE_SPLIT_RE.split(first) if part.strip()]
    # Long conversational multi-clause paragraphs should never be truncated into half-sentences.
    if len(clauses) >= 2 and len(first) > 22:
        return None
    if len(first) > 28:
        return None
    return _concise_summary(first, max_len=max_len) or None


def parse_antigravity_event(row: dict) -> list[dict]:
    output = []
    kind = row.get('type')
    row_status = _text(row.get('status')).upper()
    source = _text(row.get('source')).upper()
    if kind in ('completed', 'task_complete', 'error'):
        output.append({'status': 'error' if kind == 'error' else 'completed', 'summary': _text(row.get('summary'))})
        return output

    if kind == 'USER_INPUT':
        # Ignore internal system wakeups (subagent/background task notifications) so active steps stay intact.
        if source and source != 'USER_EXPLICIT':
            return [dict(status='working', keep_summary_if_present=True, clear_async_wait=True)]
        content = row.get('content')
        if isinstance(content, str) and '<SYSTEM_MESSAGE>' in content:
            return [dict(status='working', keep_summary_if_present=True, clear_async_wait=True)]
        topic = _extract_clean_topic(content if isinstance(content, str) else '')
        return [dict(status='thinking', summary=topic or '分析需求中', topic=topic, reset=True, steps=[])]

    calls = row.get('tool_calls')
    if not isinstance(calls, list):
        calls = []

    saw_special = False
    launched_async = False
    inferred_phase = ''
    activities = []
    touched = []
    for raw in calls:
        call = _object(raw)
        name = _text(call.get('name'))
        args = _object(call.get('args'))
        files = _touched_files(name, args)
        touched.extend(files)
        if activity := _extract_activity(name, args, files):
            activities.append(activity)
        if name in ASYNC_WAIT_TOOLS:
            launched_async = True
        if name == 'run_command' and isinstance(args, dict) and args.get('IsDaemon'):
            launched_async = False
        if name == 'ask_question':
            saw_special = True
            output.append(dict(status='waiting_user', summary=_question(args), needs_attention=True))
        elif name == 'update_steps':
            raw_steps = _list(args.get('steps'))
            if not raw_steps:
                continue
            steps = []
            for step in raw_steps:
                if not isinstance(step, dict):
                    continue
                state = _text(step.get('status')).lower().replace('-', '_').replace(' ', '_')
                title = next((_text(step.get(key)) for key in ('title', 'name', 'description')
                              if _text(step.get(key))), f'步骤 {len(steps) + 1}')
                steps.append(dict(title=title, status=STEP_STATUSES.get(state, 'pending')))
            if not steps:
                continue
            saw_special = True
            completed = [step['title'] for step in steps if step['status'] == 'done']
            current = next((step['title'] for step in steps if step['status'] == 'in_progress'), '')
            summary = current or ('整理输出结果' if len(completed) == len(steps) else '')
            output.append(dict(status='working', steps=steps, step_current=len(completed),
                               step_total=len(steps), progress=len(completed) / len(steps),
                               summary=summary, keep_summary_if_present=not summary,
                               phase='review' if len(completed) == len(steps) else _phase_from_label(current)))
        elif name == 'update_focus':
            focus = _concise_summary(_text(args.get('focus')), max_len=22)
            if focus:
                saw_special = True
                output.append(dict(status='working', summary=focus, focus=focus, phase=_phase_from_label(focus)))
        elif name:
            phase = _infer_tool_phase(name, args)
            if phase != '处理任务中' or not inferred_phase:
                inferred_phase = phase

    if kind == 'PLANNER_RESPONSE' and row_status == 'DONE' and not calls:
        # Final assistant turn (no tool calls). _apply will still keep 'working' if unfinished steps or async wait remain!
        output.append(dict(status='completed', planner_done=True))
    elif not saw_special:
        if calls or (kind == 'GENERIC' and row_status == 'RUNNING'):
            output.append(dict(status='working', keep_summary_if_present=True,
                               phase_hint=inferred_phase, awaiting_async=launched_async))
        elif kind == 'PLANNER_RESPONSE' and row_status == 'RUNNING':
            output.append(dict(status='thinking', keep_summary_if_present=True))
    elif launched_async:
        output.append(dict(status='working', keep_summary_if_present=True, awaiting_async=True))
    if activities:
        output[-1]['activities'] = activities
    if touched:
        output[-1]['touched_files'] = touched
    return output


def _step_event(raw_steps: list) -> dict | None:
    steps = []
    for step in raw_steps:
        if not isinstance(step, dict):
            continue
        state = _text(step.get('status')).lower().replace('-', '_').replace(' ', '_')
        title = next((_text(step.get(key)) for key in ('title', 'step', 'content', 'name', 'description')
                      if _text(step.get(key))), f'步骤 {len(steps) + 1}')
        steps.append(dict(title=title, status=STEP_STATUSES.get(state, 'pending')))
    if not steps:
        return None
    completed = [step['title'] for step in steps if step['status'] == 'done']
    current = next((step['title'] for step in steps if step['status'] == 'in_progress'), '')
    summary = current or ('整理输出结果' if len(completed) == len(steps) else '')
    return dict(
        status='working',
        steps=steps,
        step_current=len(completed),
        step_total=len(steps),
        progress=len(completed) / len(steps),
        summary=summary,
        keep_summary_if_present=not summary,
        phase='review' if len(completed) == len(steps) else _phase_from_label(current),
    )


def _codex_message_text(content) -> str:
    if isinstance(content, str):
        return content
    if isinstance(content, list):
        parts = []
        for part in content:
            if isinstance(part, dict) and isinstance(part.get('text'), str):
                parts.append(part['text'])
        return ' '.join(p.strip() for p in parts if p.strip())
    return ''


def _codex_reply(text: str) -> list[dict] | None:
    """Consume the reply envelope without copying answers into the task title."""
    tag = 'send_user_message_question_reply'
    if not text.startswith(f'<{tag}>'):
        return None
    items = _list(text.removeprefix(f'<{tag}>').removesuffix(f'</{tag}>'))
    for item in items:
        key = _list(_object(item).get('questionItemId'))
        if len(key) >= 2 and key[0] == 'request_user_input_async' and _text(key[1]):
            return [dict(status='working', answered_question=(key[0], _text(key[1])), keep_summary_if_present=True)]
    return []


def _codex_url_target(url: str) -> str:
    if not isinstance(url, str) or not url.strip():
        return '参考网页'
    clean = url.split('#', 1)[0].split('?', 1)[0].rstrip('/')
    parts = [seg for seg in clean.split('/') if seg and not seg.endswith(':')]
    if len(parts) >= 2 and '.' in parts[-1]:
        return parts[-1][:20]
    if len(parts) >= 2 and parts[0].endswith('github.com'):
        return '/'.join(parts[1:3])[:20] or 'github.com'
    return (parts[-1] if parts else '参考网页')[:20]


def parse_codex_event(row: dict) -> list[dict]:
    payload = _object(row.get('payload'))
    kind = _text(payload.get('type'))
    if row.get('type') == 'response_item':
        if kind == 'function_call_output':
            # The async variant returns immediately, before the user responds.
            call_id = _text(payload.get('call_id'))
            if call_id:
                return [dict(status='working', answered_question=('request_user_input', call_id),
                             keep_summary_if_present=True)]
            return []
        if kind in ('function_call', 'custom_tool_call'):
            name = _text(payload.get('name'))
            args = _object(payload.get('arguments')) if kind == 'function_call' else {'input': payload.get('input')}
            if payload.get('namespace'):
                args = {**args, '_namespace': payload.get('namespace')}
            if name in ('request_user_input', 'request_user_input_async'):
                return [dict(status='waiting_user', summary=_question(args),
                             question_key=(name, _text(payload.get('call_id'))))]
            if name == 'update_plan':
                event = _step_event(_list(args.get('plan')))
                return [event] if event else []
            if name == 'wait':
                return [dict(status='working', keep_summary_if_present=True)]
            touched = _touched_files(name, args)
            activity = _extract_activity(name, args, touched)
            if touched or activity:
                return [dict(status='working', keep_summary_if_present=True, phase_hint=_infer_tool_phase(name, args),
                             activities=[activity] if activity else [], touched_files=touched)]
            return []
        if kind == 'web_search_call':
            action = _object(payload.get('action'))
            act_type = _text(action.get('type')).lower()
            if act_type == 'open_page':
                target = _codex_url_target(_text(action.get('url')))
                activity = ('understand', '浏览', target)
            elif act_type == 'find_in_page':
                target = _concise_summary(_text(action.get('pattern')), max_len=16) or '页面内容'
                activity = ('understand', '检索', target)
            else:
                queries = action.get('queries')
                q = _text(action.get('query')) or (_text(queries[0]) if isinstance(queries, list) and queries else '')
                q = re.sub(r'\bsite:\S+\s*', '', q).strip()
                activity = ('understand', '搜索', _concise_summary(q, max_len=16) or '网页资料')
            return [dict(status='working', keep_summary_if_present=True, phase_hint='定位与排查中', activities=[activity])]
        if kind == 'message':
            role = _text(payload.get('role')).lower()
            raw_text = _codex_message_text(payload.get('content')).strip()
            if role == 'user' and raw_text:
                if (reply := _codex_reply(raw_text)) is not None:
                    return reply
                if raw_text.startswith(('# AGENTS.md', '<INSTRUCTIONS>', '<environment_context>', '<app-context>')):
                    return []
                cleaned = re.sub(r'\[([^\]]+)\]\([^)]+\)', r'\1', raw_text)
                topic = _extract_clean_topic(cleaned)
                if topic:
                    return [dict(status='working', topic=topic, summary=topic, keep_summary_if_present=False)]
            elif role == 'assistant' and _text(payload.get('phase')).lower() == 'commentary' and raw_text:
                if raw_text.startswith('::'):
                    return []
                summary = _concise_summary(raw_text, max_len=22)
                if summary:
                    return [dict(status='working', summary=summary, focus=summary, phase=_phase_from_label(summary))]
        return []
    if row.get('type') != 'event_msg':
        return []
    if kind == 'user_message':
        text = _codex_message_text(payload.get('message')).strip()
        if (reply := _codex_reply(text)) is not None:
            return reply
        topic = _extract_clean_topic(_text(text))
        return [dict(status='working', topic=topic, summary=topic or '', keep_summary_if_present=not topic)]
    if kind == 'task_started':
        return [dict(status='working', summary='处理任务中', reset=True, steps=[])]
    if kind == 'item_completed':
        item = _object(payload.get('item'))
        if _text(item.get('type')) == 'UserMessage':
            raw_text = _codex_message_text(item.get('content')).strip()
            if (reply := _codex_reply(raw_text)) is not None:
                return reply
            if raw_text and not raw_text.startswith(('# AGENTS.md', '<INSTRUCTIONS>', '<environment_context>', '<app-context>')):
                cleaned = re.sub(r'\[([^\]]+)\]\([^)]+\)', r'\1', raw_text)
                topic = _extract_clean_topic(cleaned)
                if topic:
                    return [dict(status='working', topic=topic, summary=topic, keep_summary_if_present=False)]
        label = _concise_summary(_text(payload.get('summary')) or _text(item.get('title')) or _text(item.get('name')), max_len=20)
        return [dict(status='working', summary=label, keep_summary_if_present=not label)]
    if kind == 'task_complete':
        return [dict(status='completed', planner_done=True)]
    if kind == 'turn_aborted':
        return [dict(status='idle', summary='已中止')]
    return []


def parse_claude_event(row: dict) -> list[dict]:
    kind = row.get('type')
    if kind == 'system' and row.get('subtype') == 'turn_duration':
        return [dict(status='completed', planner_done=True)]
    if kind == 'user' and not row.get('isMeta'):
        content = _object(row.get('message')).get('content')
        raw_text = ''
        if isinstance(content, str):
            raw_text = content
        elif isinstance(content, list):
            parts = [_text(_object(part).get('text')) for part in content if _object(part).get('type') == 'text']
            raw_text = ' '.join(p for p in parts if p)
        if raw_text or (isinstance(content, list) and any(_object(part).get('type') == 'text' for part in content)):
            topic = _extract_clean_topic(raw_text)
            return [dict(status='thinking', summary=topic or '分析需求中', topic=topic, reset=True, steps=[])]
    if kind == 'assistant':
        content = _object(row.get('message')).get('content')
        if not isinstance(content, list):
            return []
        tools = [_object(part) for part in content if _object(part).get('type') == 'tool_use']
        if tools:
            calls = [(_text(tool.get('name')), _object(tool.get('input'))) for tool in tools]
            activities = []
            touched = []
            step_update = None
            for name, args in calls:
                if name == 'TodoWrite':
                    step_update = _step_event(_list(args.get('todos'))) or step_update
                files = _touched_files(name, args)
                touched.extend(files)
                if activity := _extract_activity(name, args, files):
                    activities.append(activity)
            for name, args in calls:
                if name == 'AskUserQuestion':
                    return [dict(status='waiting_user', summary=_question(args), needs_attention=True,
                                 activities=activities, touched_files=touched)]
            if step_update is not None:
                step_update['activities'] = activities
                step_update['touched_files'] = touched
                return [step_update]
            return [dict(status='working', keep_summary_if_present=True, phase_hint=_infer_tool_phase(*calls[-1]),
                         activities=activities, touched_files=touched)]
    return []


@dataclass
class Cursor:
    identity: tuple[int, int]
    offset: int
    mtime_ns: int


@dataclass
class _SessionIndex:
    files: list[str]
    folders: dict[str, tuple[int, int, int]]
    expires: float

    def current(self) -> bool:
        if time.monotonic() >= self.expires:
            return False
        try:
            return all(_folder_stamp(path) == stamp for path, stamp in self.folders.items())
        except OSError:
            return False


def _folder_stamp(path: str) -> tuple[int, int, int]:
    info = os.stat(path, follow_symlinks=False)
    return info.st_dev, info.st_ino, info.st_mtime_ns


def _index_sessions(root: Path, antigravity: bool) -> _SessionIndex:
    """Cache paths, never file metadata: old sessions can resume at any time."""
    index = _SessionIndex([], {}, time.monotonic() + 30)
    pending = [os.fspath(root)]
    while pending:
        folder = pending.pop()
        try:
            # Stamp before enumeration so a concurrent addition triggers a rescan.
            index.folders[folder] = _folder_stamp(folder)
            with os.scandir(folder) as entries:
                for entry in entries:
                    try:
                        if entry.is_dir(follow_symlinks=False):
                            if os.name == 'nt' and entry.stat(follow_symlinks=False).st_file_attributes & stat.FILE_ATTRIBUTE_REPARSE_POINT:
                                continue
                            if antigravity:
                                # Probe this path even if the first transcript is created later.
                                index.files.append(os.path.join(entry.path, '.system_generated', 'logs', 'transcript.jsonl'))
                            else:
                                pending.append(entry.path)
                        elif not antigravity and entry.name.lower().endswith('.jsonl'):
                            index.files.append(entry.path)
                    except OSError:
                        index.expires = 0
        except OSError:
            index.expires = 0
    return index


def _timestamp(value, fallback: int) -> int:
    if isinstance(value, (int, float)):
        try:
            return int(value if abs(value) > 1e11 else value * 1000)
        except (ValueError, OverflowError):
            return fallback
    if isinstance(value, str):
        try:
            return int(datetime.fromisoformat(value.replace('Z', '+00:00')).timestamp() * 1000)
        except (ValueError, OSError, OverflowError):
            pass
    return fallback


class AiMonitor:
    def __init__(self, home: Path | None = None) -> None:
        self.home = home
        self._tasks: dict[str, AiTaskState] = {}
        self._topics: dict[str, str] = {}
        self._focuses: dict[str, str] = {}
        self._awaiting_async: set[str] = set()
        self._questions: dict[str, tuple[str, str]] = {}
        self._watched: set[str] = set()
        self._cursors: dict[Path, Cursor] = {}
        self._indexes: dict[Path, _SessionIndex] = {}
        self._seq = 0
        self._scan_lock = asyncio.Lock()

    def ingest_event(self, event: AiEventInput) -> AiTaskState:
        task_id = event.id or event.provider
        if event.id is None and event.provider == 'claude':
            claude = [task for task in self._tasks.values() if task.provider == 'claude']
            if len(claude) == 1:
                task_id = claude[0].id
        fields = event.model_dump(exclude={'id', 'provider'}, exclude_unset=True)
        fields.pop('status', None)
        return self._apply(task_id, event.provider, event.status, int(time.time() * 1000), **fields)

    def _apply(self, task_id: str, provider: AiProvider, status: str, now: int, **fields) -> AiTaskState:
        old = self._tasks.get(task_id)
        reset = fields.pop('reset', False) or not old or old.provider != provider
        if old and now < old.updated_at:
            return old

        question = fields.pop('question_key', None)
        pending = self._questions.get(task_id)
        if reset or status in ('completed', 'error', 'idle') or fields.pop('answered_question', None):
            self._questions.pop(task_id, None)
        elif pending and status in ('working', 'thinking'):
            # Continue collecting tools and steps while an async question is open.
            status = 'waiting_user'
            fields.update(summary=old.summary, keep_summary_if_present=False)
        if question:
            self._questions[task_id] = question

        topic = fields.pop('topic', None)
        focus = fields.pop('focus', None)
        if reset:
            self._awaiting_async.discard(task_id)
            self._focuses.pop(task_id, None)
            if topic:
                self._topics[task_id] = topic
            else:
                self._topics.pop(task_id, None)
        elif topic:
            self._topics[task_id] = topic
        if focus:
            self._focuses[task_id] = focus

        if fields.pop('clear_async_wait', False):
            self._awaiting_async.discard(task_id)
        if fields.pop('awaiting_async', False):
            self._awaiting_async.add(task_id)

        previous = {} if reset else old.model_dump()
        keep_summary = fields.pop('keep_summary_if_present', False)
        phase_hint = fields.pop('phase_hint', '')
        planner_done = fields.pop('planner_done', False)
        activity = fields.pop('activity', None)
        activities = fields.pop('activities', ())
        touched = fields.pop('touched_files', ())
        touched = list(dict.fromkeys((*reversed(touched), *previous.get('touched_files', ()))))[:6]
        phase = fields.pop('phase', None) or previous.get('phase') or 'understand'
        trail = previous.get('recent_trail', [])
        verb, target = previous.get('action_verb'), previous.get('action_target')
        if activity:
            activities = (*activities, activity)
        for phase, verb, target in activities:
            if trail and (trail[-1]['verb'], trail[-1]['target']) == (verb, target):
                trail[-1]['timestamp'] = now
            else:
                trail.append(AiActivityItem(phase=phase, verb=verb, target=target, timestamp=now).model_dump())

        if planner_done:
            steps = previous.get('steps') or []
            has_unfinished_steps = any(step.get('status') in ('in_progress', 'pending') for step in steps)
            if provider != 'codex' and (has_unfinished_steps or task_id in self._awaiting_async):
                # Intermediate wait turn (e.g. waiting for subagent or background command) — task is still running!
                status = 'working'
                keep_summary = True
            else:
                # Clean, non-chopped completion summary anchored on topic / focus / step count.
                topic_or_focus = self._topics.get(task_id) or self._focuses.get(task_id)
                if topic_or_focus:
                    fields['summary'] = topic_or_focus
                elif steps:
                    fields['summary'] = f'共 {len(steps)} 项步骤'
                else:
                    fields['summary'] = '本轮回复已输出'

        if status == 'completed':
            phase, verb, target = 'review', None, None

        if keep_summary:
            prev_summary = previous.get('summary') or ''
            prev_status = previous.get('status')
            if status in ('working', 'thinking') and (prev_status == 'waiting_user' or prev_summary in ('分析需求中', '等待你的确认')):
                prev_summary = ''
            active_step = next(
                (step.get('title') for step in (previous.get('steps') or []) if step.get('status') == 'in_progress'),
                '',
            )
            # Only upgrade generic phase labels with semantic tool phases; never clobber steps, focus, or clean topic.
            if active_step:
                resolved = active_step
            elif self._focuses.get(task_id):
                resolved = self._focuses[task_id]
            elif self._topics.get(task_id):
                resolved = self._topics[task_id]
            elif phase_hint and prev_summary in GENERIC_PHASES:
                resolved = phase_hint
            else:
                resolved = prev_summary or phase_hint or ('分析需求中' if status == 'thinking' else '处理任务中')
            fields['summary'] = resolved
        if not reset and fields.get('steps') == []:
            fields.pop('steps')

        changed = reset or old.status != status or (question is not None and question != pending)
        if status == 'waiting_user' and not changed:
            # A heartbeat (including the default Claude notification) must not
            # replace a specific question or reopen its acknowledgement.
            prompt = (fields.get('summary') or '').strip()
            if not prompt or prompt in ('等待你的确认', '等待你的确认或输入'):
                fields['summary'] = old.summary or prompt
            elif prompt != old.summary.strip():
                changed = True
        seq = old.alert_seq if old else 0
        if changed and status in ALERTS:
            self._seq += 1
            seq = self._seq
        requested_attention = fields.pop('needs_attention', None)
        if changed:
            attention = status in ALERTS if requested_attention is None else requested_attention
        else:
            # Repeated notifications for the same state do not undo an acknowledgement.
            attention = old.needs_attention if status in ALERTS or requested_attention is None else requested_attention

        previous.update(fields)
        previous.update(id=task_id, provider=provider, status=status, alert_seq=seq,
                        needs_attention=attention, updated_at=now, phase=phase,
                        action_verb=verb, action_target=target, recent_trail=trail[-5:], touched_files=touched,
                        event_seq=1 if reset else old.event_seq + 1)
        previous['label'] = previous.get('label') or LABELS[provider]
        previous['summary'] = previous.get('summary') or ''
        previous['started_at'] = now if reset else (previous.get('started_at') or now)
        task = AiTaskState.model_validate(previous)
        self._tasks[task_id] = task
        return task

    def acknowledge(self, task_id: str, alert_seq: int | None = None) -> bool:
        task = self._tasks.get(task_id)
        # A delayed tap on the previous prompt must not clear a newer alert.
        if task is None or (alert_seq is not None and task.alert_seq != alert_seq):
            return False
        self._tasks[task_id] = task.model_copy(update={'needs_attention': False})
        return True

    def snapshot(self) -> AiStateEnvelope:
        now = int(time.time() * 1000)

        def rank(task: AiTaskState):
            urgent_attention = task.needs_attention and task.status in ('waiting_user', 'error')
            fresh_done_attention = (
                task.needs_attention and task.status == 'completed' and (now - task.updated_at) <= 90_000
            )
            return (
                urgent_attention,
                task.status in ('working', 'thinking'),
                fresh_done_attention,
                PRIORITY[task.status],
                task.updated_at,
                task.alert_seq,
            )

        tasks = sorted(self._tasks.values(), key=rank, reverse=True)
        visible = [
            task for task in tasks
            if task.status != 'completed' or (now - task.updated_at) <= COMPLETED_DISPLAY_MS
        ]
        return AiStateEnvelope(
            active_task=next((task for task in visible if task.status != 'idle' or task.needs_attention), None),
            tasks=visible,
        )

    async def scan(self) -> None:
        async with self._scan_lock:
            now = int(time.time() * 1000)
            cursors, events = await asyncio.to_thread(
                self._read_logs, self.home or Path.home(), self._cursors, now, set(self._questions.items()),
            )
            self._cursors = cursors
            cutoff = now - RECENT_SECONDS * 1000
            for updated, provider, task_id, fields in sorted(events, key=lambda item: item[0]):
                if 'answered_question' in fields and self._questions.get(task_id) != fields['answered_question']:
                    continue  # Other tool results, duplicate replies and answers to an earlier prompt.
                self._watched.add(task_id)
                self._apply(task_id, provider, fields['status'], updated,
                            **{key: val for key, val in fields.items() if key != 'status'})
            for task_id in tuple(self._watched):
                if self._tasks[task_id].updated_at < cutoff:
                    self._tasks.pop(task_id)
                    self._topics.pop(task_id, None)
                    self._focuses.pop(task_id, None)
                    self._awaiting_async.discard(task_id)
                    self._questions.pop(task_id, None)
                    self._watched.remove(task_id)

    def _read_logs(self, home: Path, previous: dict[Path, Cursor], now: int,
                   questions: set[tuple[str, tuple[str, str]]]):
        sources = (
            ('antigravity', home / '.gemini' / 'antigravity' / 'brain', parse_antigravity_event),
            ('codex', home / '.codex' / 'sessions', parse_codex_event),
            ('claude', home / '.claude' / 'projects', parse_claude_event),
        )
        cursors = {}
        events = []
        cutoff = now - RECENT_SECONDS * 1000
        for provider, root, parse in sources:
            index = self._indexes.get(root)
            if index is None or not index.current():
                index = self._indexes[root] = _index_sessions(root, provider == 'antigravity')
            for name in index.files:
                try:
                    # On Windows directory metadata can lag writes to an open
                    # transcript. A single fresh stat also gives its file ID.
                    info = os.stat(name)
                    modified = info.st_mtime_ns // 10**6
                    if modified < cutoff or not stat.S_ISREG(info.st_mode):
                        continue
                    path = Path(name)
                    identity = (info.st_dev, info.st_ino)
                    cursor = previous.get(path)
                    if cursor and cursor.identity == identity and cursor.mtime_ns == info.st_mtime_ns and cursor.offset == info.st_size:
                        cursors[path] = cursor
                        continue
                    floor = max(0, info.st_size - TAIL_BYTES)
                    append = cursor and cursor.identity == identity and floor <= cursor.offset < info.st_size
                    start = cursor.offset if append else floor
                    with path.open('rb') as file:
                        if start and not append:
                            file.seek(start - 1)
                            if file.read(1) != b'\n':
                                file.readline(TAIL_BYTES)
                        else:
                            file.seek(start)
                        start = file.tell()
                        chunk = file.read(TAIL_BYTES)
                    key = path.relative_to(root).parts[0] if provider == 'antigravity' else path.stem
                    if provider == 'codex' and key.startswith('rollout-') and len(key) > 36:
                        key = key[-36:]
                    task_id = f'{provider}:{key}'
                    last_ts = 0
                    for line in chunk.splitlines(keepends=True):
                        try:
                            row = _object(json.loads(line))
                        except (ValueError, RecursionError):
                            if not line.endswith(b'\n'):
                                break  # writer may still be appending the record
                            start += len(line)
                            continue
                        start += len(line)
                        updated = _timestamp(row.get('timestamp') or row.get('created_at'), modified)
                        if updated < last_ts:
                            updated = last_ts
                        last_ts = updated
                        if updated < cutoff:
                            continue
                        for fields in parse(row):
                            # Keep same-batch questions as well as pending ones.
                            # Ordinary tool results need no event-loop sorting.
                            if 'question_key' in fields:
                                questions.add((task_id, fields['question_key']))
                            if 'answered_question' in fields and (task_id, fields['answered_question']) not in questions:
                                continue
                            events.append((min(updated, now), provider, task_id, fields))
                    cursors[path] = Cursor(identity, start, info.st_mtime_ns)
                except OSError:
                    continue
        return cursors, events
