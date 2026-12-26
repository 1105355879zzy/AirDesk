import { memo, useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Check, ChevronDown, ChevronRight, CircleAlert, Eye, EyeOff, Hand, Pause, Play, Plus, RotateCcw, Square, X } from 'lucide-react';
import type { AirDeskCommand, AiActivityItem, AiPhase, AiProvider, AiTaskState, AiTaskStatus } from '../types/airdesk';
import { canExtend, countdownCaption, finishLabel, formatElapsed, formatTimer, formatWorkTime, startBreak, type UsePomodoroResult } from '../hooks/usePomodoro';
import { workPresetFor } from '../hooks/focusJournal';
import TimerOrbit from './focus/TimerOrbit';
import { useEscape } from '../hooks/useEscape';
import './island.css';

interface DynamicIslandProps {
  expanded: boolean;
  setExpanded: (open: boolean) => void;
  activeTask: AiTaskState | null;
  tasks: AiTaskState[];
  privateTasks: boolean;
  setPrivateTasks: (enabled: boolean) => void;
  connected: boolean;
  pomodoro: UsePomodoroResult;
  onOpenFocus: () => void;
  suppressStandalonePomo?: boolean;
  postControl: (cmd: AirDeskCommand, signal?: AbortSignal) => Promise<Response>;
}

const PROVIDER_LABEL: Record<AiProvider, string> = {
  antigravity: 'Antigravity',
  codex: 'Codex',
  claude: 'Claude Code',
  custom: 'Agent',
};

const PROVIDER_ACCENT: Record<AiProvider, string> = {
  antigravity: '#8fd0ff',
  codex: '#6ee7b7',
  claude: '#f6c47f',
  custom: '#c4b5fd',
};

const STATUS_LABEL: Record<AiTaskStatus, string> = {
  idle: '空闲',
  thinking: '思考中',
  working: '执行中',
  waiting_user: '待确认',
  completed: '已完成',
  error: '出错',
};

const STATUS_TONE: Record<AiTaskStatus, { solid: string; glow: string; text: string }> = {
  idle: { solid: 'rgba(255,255,255,0.5)', glow: 'rgba(255,255,255,0)', text: 'text-white/60' },
  thinking: { solid: '#a9b6ff', glow: 'rgba(150,165,255,0.45)', text: 'text-[#c3ccff]' },
  working: { solid: '#8fd0ff', glow: 'rgba(120,195,255,0.45)', text: 'text-[#b5e0ff]' },
  waiting_user: { solid: '#f5b862', glow: 'rgba(245,170,80,0.55)', text: 'text-[#f7cd8f]' },
  completed: { solid: '#5fd4a1', glow: 'rgba(72,200,150,0.5)', text: 'text-[#93e3bf]' },
  error: { solid: '#f27a8f', glow: 'rgba(240,96,120,0.5)', text: 'text-[#f6a3b1]' },
};

const PHASES = [
  { id: 'understand', label: '理解', color: '#93b5ff' },
  { id: 'code', label: '编写', color: '#7dd3fc' },
  { id: 'verify', label: '构建', color: '#6ee7b7' },
  { id: 'review', label: '验收', color: '#f5c06b' },
] as const;

const PHASE_COLOR = Object.fromEntries(PHASES.map(({ id, color }) => [id, color]));

const AURA_COLOR: Partial<Record<AiTaskStatus, string>> = {
  waiting_user: '245, 170, 80',
  completed: '72, 200, 150',
  error: '240, 96, 120',
};

// Mask the display model once, before it reaches the capsule, panel or accessibility labels.
function statusOnly(task: AiTaskState): AiTaskState {
  return { ...task, label: PROVIDER_LABEL[task.provider], summary: '', steps: [], recentTrail: [],
    touchedFiles: [], actionVerb: undefined, actionTarget: undefined };
}

function ProviderEmblem({ provider, size = 18 }: { provider: AiProvider; size?: number }) {
  const uid = useId().replace(/:/g, '');
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    shapeRendering: 'geometricPrecision' as const,
    'aria-hidden': true as const,
  };

  if (provider === 'antigravity') {
    // Antigravity: tapered rising arch "A", cool silver-blue gradient
    return (
      <svg {...common}>
        <defs>
          <linearGradient id={`ag${uid}`} x1="12" y1="3" x2="12" y2="21" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#dbeafe" />
            <stop offset="0.55" stopColor="#93c5fd" />
            <stop offset="1" stopColor="#60a5fa" />
          </linearGradient>
        </defs>
        <path
          fill={`url(#ag${uid})`}
          d="M3.2 20.6C5.3 12.9 7.9 3.4 12 3.4s6.7 9.5 8.8 17.2h-3.6C15.8 15.4 14.2 10.2 12 10.2S8.2 15.4 6.8 20.6Z"
        />
        <circle cx="12" cy="6.1" r="0.9" fill="#eff6ff" opacity="0.85" />
      </svg>
    );
  }
  if (provider === 'codex') {
    // OpenAI / Codex: 6 interlaced capsules around a hexagonal center
    return (
      <svg {...common}>
        <g fill="none" stroke="#e2e8f0" strokeWidth="1.5" strokeLinejoin="round">
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <rect
              key={a}
              x="9.2"
              y="2.9"
              width="7.2"
              height="12"
              rx="3.6"
              transform={`rotate(${a} 12 12)`}
            />
          ))}
        </g>
      </svg>
    );
  }
  if (provider === 'claude') {
    // Claude / Anthropic: 12-ray organic starburst, warm terracotta-amber
    const lens = [9.6, 8.1, 9.2, 7.7, 9.8, 8.3, 9.0, 7.9, 9.5, 8.0, 9.3, 7.6];
    return (
      <svg {...common}>
        <g fill="#e8956b">
          {lens.map((L, i) => (
            <path
              key={i}
              transform={`rotate(${i * 30 + 4} 12 12)`}
              d={`M11.1 12 L12 ${12 - L} L12.9 12 Q12 12.9 11.1 12Z`}
            />
          ))}
        </g>
        <circle cx="12" cy="12" r="1.75" fill="#f0a37e" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="#94a3b8" strokeWidth="1.5" />
      <path d="M12 7.5l1.2 3.3 3.3 1.2-3.3 1.2L12 16.5l-1.2-3.3L7.5 12l3.3-1.2Z" fill="#cbd5e1" />
    </svg>
  );
}

/** Calm overflow text: static when short; glides slowly once in a while only if wider than available space. */
function CalmSummaryText({ text }: { text: string }) {
  const wrapRef = useRef<HTMLSpanElement | null>(null);
  const innerRef = useRef<HTMLSpanElement | null>(null);
  const [shift, setShift] = useState(0);

  useLayoutEffect(() => {
    const measure = () => {
      const wrap = wrapRef.current;
      const inner = innerRef.current;
      if (!wrap || !inner) return;
      const diff = inner.scrollWidth - wrap.clientWidth;
      setShift(diff > 8 ? -(diff + 8) : 0);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (wrapRef.current) ro.observe(wrapRef.current);
    return () => ro.disconnect();
  }, [text]);

  return (
    <span
      ref={wrapRef}
      className="min-w-0 flex-1 overflow-hidden text-left"
      style={
        shift < 0
          ? {
              maskImage: 'linear-gradient(90deg, transparent 0%, #000 5%, #000 92%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(90deg, transparent 0%, #000 5%, #000 92%, transparent 100%)',
            }
          : undefined
      }
    >
      <span
        ref={innerRef}
        className={`inline-block whitespace-nowrap text-[13px] text-white/88 ${shift < 0 ? 'ad-calm-marquee' : ''}`}
        style={shift < 0 ? ({ '--marquee-shift': `${shift}px` } as React.CSSProperties) : undefined}
      >
        {text}
      </span>
    </span>
  );
}

export function normalizeProgress(task: AiTaskState): number | null {
  if (task.progress != null && Number.isFinite(task.progress)) {
    const p = task.progress <= 1 ? task.progress * 100 : task.progress;
    return Math.max(0, Math.min(100, p));
  }
  if (task.stepCurrent != null && task.stepTotal != null && task.stepTotal > 0) {
    return Math.max(0, Math.min(100, (task.stepCurrent / task.stepTotal) * 100));
  }
  return null;
}

function useNow(active: boolean): number {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!active) return;
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [active]);
  return now;
}

function formatActivityAge(timestamp: number, now: number): string {
  const seconds = Math.max(0, Math.floor((now - timestamp) / 1000));
  if (seconds < 5) return '刚刚';
  if (seconds < 60) return `${seconds}秒前`;
  if (seconds < 3600) return `${Math.floor(seconds / 60)}分钟前`;
  return `${Math.floor(seconds / 3600)}小时前`;
}

function isQuiet(task: AiTaskState, now: number): boolean {
  return (task.status === 'working' || task.status === 'thinking') && now - task.updatedAt > 20_000;
}

function PhaseRail({ phase }: { phase: AiPhase }) {
  return (
    <ol aria-label="任务阶段" className="mb-2.5 flex items-center gap-1.5 text-[11px]">
      {PHASES.map(({ id, label, color }, index) => (
        <li key={id} aria-current={id === phase ? 'step' : undefined} className="flex items-center gap-1.5">
          {index > 0 && <span aria-hidden className="text-white/20">→</span>}
          <span
            className={`rounded-full px-2 py-0.5 ${id === phase ? 'font-medium' : 'text-white/45'}`}
            style={id === phase ? { color, backgroundColor: `${color}1a` } : undefined}
          >
            {label}
          </span>
        </li>
      ))}
    </ol>
  );
}

function ActivityTrail({ trail, now }: { trail: AiActivityItem[]; now: number }) {
  return (
    <div className="mt-2 border-t border-white/[0.06] pt-1.5">
      <p className="mb-1 text-[11px] text-white/45">最近足迹</p>
      <ul className="space-y-1">
        {trail.slice(-5).reverse().map(({ phase, verb, target, timestamp }, index) => (
          <li
            key={`${timestamp}-${index}`}
            className="flex items-center gap-2 text-[11.5px] text-white/80"
            style={{ opacity: 1 - index * 0.085 }}
          >
            <span aria-hidden className="size-1 shrink-0 rounded-full" style={{ backgroundColor: PHASE_COLOR[phase] }} />
            <span className="min-w-0 flex-1 truncate">{verb} · <span className="font-mono">{target}</span></span>
            <span className="shrink-0 tabular-nums text-white/55">{formatActivityAge(timestamp, now)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function StatusGlyph({ status, size = 'md' }: { status: AiTaskStatus; size?: 'sm' | 'md' }) {
  const tone = STATUS_TONE[status];
  const box = size === 'sm' ? 'size-4 shrink-0' : 'size-[18px] shrink-0';
  if (status === 'thinking') {
    return (
      <span className={`relative flex ${box} items-center justify-center gap-[2px]`}>
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="ad-think block h-[3px] w-[3px] rounded-full"
            style={{ background: tone.solid, animationDelay: `${i * 0.18}s` }}
          />
        ))}
      </span>
    );
  }
  if (status === 'working') {
    return (
      <span className={`relative flex ${box} items-center justify-center`}>
        <span
          className="ad-spin block h-[78%] w-[78%] rounded-full border-[1.5px]"
          style={{ borderColor: 'rgba(255,255,255,0.12)', borderTopColor: tone.solid }}
        />
      </span>
    );
  }
  if (status === 'waiting_user') {
    return (
      <span className={`relative flex ${box} items-center justify-center`}>
        <span className="ad-halo absolute h-2 w-2 rounded-full" style={{ background: tone.glow }} />
        <Hand className="relative h-[13px] w-[13px]" strokeWidth={1.8} style={{ color: tone.solid }} />
      </span>
    );
  }
  if (status === 'completed') {
    return (
      <span
        className={`relative flex ${box} items-center justify-center rounded-full`}
        style={{ background: 'rgba(72,200,150,0.18)' }}
      >
        <Check className="h-[10px] w-[10px]" strokeWidth={2.6} style={{ color: tone.solid }} />
      </span>
    );
  }
  if (status === 'error') {
    return (
      <span className={`relative flex ${box} items-center justify-center`}>
        <CircleAlert className="h-[14px] w-[14px]" strokeWidth={1.9} style={{ color: tone.solid }} />
      </span>
    );
  }
  return <span className="block h-1.5 w-1.5 rounded-full bg-white/40" />;
}

function ProgressHairline({ value, status }: { value: number; status: AiTaskStatus }) {
  return (
    <span role="progressbar" aria-label="任务进度" aria-valuenow={Math.round(value)}
      className="block h-[3px] w-full overflow-hidden rounded-full bg-white/10">
      <span className="block h-full origin-left rounded-full transition-transform duration-500 motion-reduce:transition-none"
        style={{ transform: `scaleX(${value / 100})`, background: STATUS_TONE[status].solid }} />
    </span>
  );
}

function taskElapsedText(task: AiTaskState | null, now: number): string | null {
  if (!task || task.startedAt == null) return null;
  const end = task.status === 'completed' || task.status === 'error' ? task.updatedAt : now;
  return formatElapsed(Math.max(0, end - task.startedAt));
}

function stepText(task: AiTaskState): string | null {
  if (task.stepCurrent != null && task.stepTotal != null && task.stepTotal > 0) {
    return `${task.stepCurrent}/${task.stepTotal}`;
  }
  return null;
}

function TaskDetail({ task, now, connected, onAcknowledge }: {
  task: AiTaskState; now: number; connected: boolean; onAcknowledge: () => Promise<boolean>;
}) {
  const [ack, setAck] = useState<'idle' | 'sending' | 'failed'>('idle');
  const read = task.status !== 'completed' && !task.needsAttention;
  const acknowledge = async () => {
    setAck('sending');
    setAck(await onAcknowledge() ? 'idle' : 'failed');
  };
  const quietTask = isQuiet(task, now);
  const t = STATUS_TONE[task.status];
  const p = normalizeProgress(task);
  const st = stepText(task);
  const el = taskElapsedText(task, now);
  return (
    <div className="ad-task-detail" aria-label="任务详情" role="region" tabIndex={0}>
      <div className="flex items-center gap-2">
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/[0.06]">
          <ProviderEmblem provider={task.provider} size={15} />
        </span>
        <span className="text-[13px] font-medium text-white/80">
          {PROVIDER_LABEL[task.provider]}
        </span>
        {el && <span className="font-mono text-[12px] tabular-nums text-white/55">{el}</span>}
        <span className={`ml-auto flex items-center gap-1.5 text-[11.5px] font-medium ${quietTask ? 'text-white/55' : t.text}`}>
          {!quietTask && <StatusGlyph status={task.status} size="sm" />}
          {quietTask ? `${formatActivityAge(task.updatedAt, now)}更新` : STATUS_LABEL[task.status]}
        </span>
      </div>
      {(task.summary || task.label !== PROVIDER_LABEL[task.provider]) &&
        <p className="ad-task-title">{task.summary || task.label}</p>}
      <div className="ad-task-actions">
        {p != null && <div className="flex min-w-0 flex-1 items-center gap-2.5">
          <ProgressHairline value={p} status={task.status} />
          <span className="shrink-0 font-mono text-[12px] tabular-nums text-white/65">{st ?? `${Math.round(p)}%`}</span>
        </div>}
        {(task.status === 'completed' || task.status === 'waiting_user' || task.status === 'error') && <button
          type="button"
          onClick={acknowledge}
          disabled={!connected || read || ack === 'sending'}
          className={`ad-task-ack ml-auto flex h-11 shrink-0 items-center gap-1.5 rounded-full px-3.5 text-[12px] font-medium transition-colors duration-150 active:scale-95 ${
            task.needsAttention && connected
              ? 'bg-white/[0.92] text-[#0b0c10] shadow-[0_6px_20px_-8px_rgba(255,255,255,0.5)]'
              : 'bg-white/[0.06] text-white/55 hover:bg-white/[0.1]'
          }`}
        >
          <Check className="h-3.5 w-3.5" strokeWidth={2.2} />
          {read ? '已读' : !connected ? '等待重连' : ack === 'sending' ? '同步中…'
            : ack === 'failed' ? '重新同步' : task.status === 'completed' ? '归档' : '标为已读'}
        </button>}
      </div>
      {task.phase && <div className="mt-2"><PhaseRail phase={task.phase} /></div>}
      {task.status === 'completed' && task.touchedFiles?.length > 0 && (
        <div className="mt-2.5">
          <div className="mb-1.5 text-[12px] text-white/55">本次改动</div>
          <ul className="flex flex-wrap gap-1.5">
            {task.touchedFiles.slice(0, 6).map((file, index) => (
              <li key={`${file}-${index}`} title={file} className="max-w-full truncate rounded-full border border-white/[0.08] bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-white/75">
                {file}
              </li>
            ))}
          </ul>
        </div>
      )}
      {task.steps && task.steps.length > 0 && (
        <ul className="ad-task-steps">
          {task.steps.map((step, idx) => {
            const done = step.status === 'done';
            const running = step.status === 'in_progress';
            const failed = step.status === 'failed';
            return (
              <li key={`${step.title}-${idx}`} className="flex items-center gap-2.5 text-[12.5px]">
                {done ? (
                  <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-white/[0.08] text-[#93e3bf]">
                    <Check className="h-2.5 w-2.5" strokeWidth={2.8} />
                  </span>
                ) : running ? (
                  <span className="relative flex h-4 w-4 shrink-0 items-center justify-center">
                    <span className="ad-breathe-dot h-2 w-2 rounded-full bg-[#8fd0ff] shadow-[0_0_8px_rgba(120,195,255,0.7)]" />
                  </span>
                ) : failed ? (
                  <span className="h-2 w-2 shrink-0 rounded-full bg-[#f27a8f]" />
                ) : (
                  <span className="ml-0.5 h-3 w-3 shrink-0 rounded-full border border-white/25" />
                )}
                <span
                  className={`[overflow-wrap:anywhere] ${
                    done
                      ? 'text-white/40 line-through decoration-white/20'
                      : running
                        ? 'font-medium text-white/95'
                        : failed
                          ? 'text-[#f6a3b1]'
                          : 'text-white/50'
                  }`}
                >
                  {step.title}
                </span>
              </li>
            );
          })}
        </ul>
      )}
      {!!task.recentTrail?.length && <ActivityTrail trail={task.recentTrail} now={now} />}
    </div>
  );
}

function TaskList({ tasks, current, now, select, reveal }: {
  tasks: AiTaskState[]; current: string; now: number; select: (id: string) => void; reveal: number;
}) {
  const list = useRef<HTMLDivElement>(null);
  const selected = useRef<HTMLButtonElement>(null);
  const index = tasks.findIndex(task => task.id === current);
  useLayoutEffect(() => {
    const rail = list.current;
    if (!rail) return;
    const showSelection = () => {
      const button = selected.current;
      if (!button) return;
      const r = rail.getBoundingClientRect();
      const b = button.getBoundingClientRect();
      if (b.left < r.left || b.right > r.right) rail.scrollLeft += b.left - r.left - (r.width - b.width) / 2;
      if (b.top < r.top || b.bottom > r.bottom) rail.scrollTop += b.top - r.top - (r.height - b.height) / 2;
    };
    showSelection();
    // WebView 114 fires scrollend for the programmatic jump and again when
    // its existing fling settles. Keep the selection visible until new input.
    const cancel = () => rail.removeEventListener('scrollend', showSelection);
    rail.addEventListener('scrollend', showSelection);
    rail.addEventListener('keydown', cancel);
    rail.addEventListener('pointerdown', cancel);
    rail.addEventListener('wheel', cancel, { passive: true });
    window.addEventListener('resize', showSelection);
    return () => {
      cancel();
      rail.removeEventListener('keydown', cancel);
      rail.removeEventListener('pointerdown', cancel);
      rail.removeEventListener('wheel', cancel);
      window.removeEventListener('resize', showSelection);
    };
  }, [current, index, reveal]);
  return (
    <div ref={list} className="ad-task-list" role="group" aria-label="选择任务">
      {tasks.map(task => {
        const quiet = isQuiet(task, now);
        const active = current === task.id;
        const tone = STATUS_TONE[task.status];
        return (
          <button type="button" key={task.id} ref={active ? selected : undefined} aria-pressed={active}
            onClick={() => select(task.id)} style={{ '--task-color': tone.solid } as React.CSSProperties}>
            <span className="flex items-center gap-1.5">
              <ProviderEmblem provider={task.provider} size={16} />
              <span className="truncate">{PROVIDER_LABEL[task.provider]}</span>
              <span className={`ml-auto flex shrink-0 items-center gap-1.5 text-xs ${quiet ? 'text-white/60' : tone.text}`}>
                {task.needsAttention && <span className="size-1.5 rounded-full bg-current"><span className="sr-only">未读</span></span>}
                {quiet ? '静默' : STATUS_LABEL[task.status]}
              </span>
            </span>
            <span className="mt-1 block truncate text-xs text-white/65">
              {task.summary || [stepText(task), taskElapsedText(task, now)].filter(Boolean).join(' · ') || task.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export default memo(function DynamicIsland({ expanded, setExpanded, activeTask, tasks, connected, privateTasks, setPrivateTasks,
  pomodoro, onOpenFocus, suppressStandalonePomo = false, postControl }: DynamicIslandProps) {
  const [visible, setVisible] = useState(!document.hidden);
  useEffect(() => {
    const onVisibility = () => setVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);
  const [selectedId, setSelectedId] = useState<string>();
  const [reveal, setReveal] = useState(0);
  const capsuleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [held, setHeld] = useState(false);
  const interruption = useRef<number | null>(null);
  const mounted = expanded || held;
  const [cycleIndex, setCycleIndex] = useState(0);

  const [archivedIds, setArchivedIds] = useState<Record<string, number>>({});
  const isArchived = useCallback(
    (task: AiTaskState) => task.status === 'completed' && task.updatedAt <= (archivedIds[task.id] ?? -Infinity),
    [archivedIds],
  );
  const visibleTasks = useMemo(() => {
    const all = activeTask && !tasks.some(t => t.id === activeTask.id) ? [activeTask, ...tasks] : tasks;
    const rank = (task: AiTaskState) => {
      const unread = task.needsAttention;
      if (unread && task.status === 'waiting_user') return 0;
      if (unread && task.status === 'error') return 1;
      if (task.status === 'working' || task.status === 'thinking') return 2;
      if (unread && task.status === 'completed') return 3;
      return task.status === 'completed' ? 5 : 4;
    };
    const visible = all.filter(t => t.status !== 'idle' && !isArchived(t)).sort((a, b) =>
      rank(a) - rank(b) || (a.startedAt ?? 0) - (b.startedAt ?? 0) || a.id.localeCompare(b.id));
    return privateTasks ? visible.map(statusOnly) : visible;
  }, [tasks, activeTask, isArchived, privateTasks]);
  const runningTasks = useMemo(
    // Updates can reorder the server list several times inside one rotation.
    () => visibleTasks.filter((t) => t.status === 'working' || t.status === 'thinking'),
    [visibleTasks]
  );

  // Calmly rotate spotlight every 7s ONLY when 2+ AI tasks are actively working and none urgently needs attention
  const topTask = visibleTasks[0] ?? null;
  const shouldRotate = !mounted && (topTask?.status === 'working' || topTask?.status === 'thinking') && runningTasks.length > 1;

  useEffect(() => {
    if (!visible || !shouldRotate) {
      return;
    }
    const id = window.setInterval(() => {
      setCycleIndex((idx) => (idx + 1) % runningTasks.length);
    }, 7000);
    return () => window.clearInterval(id);
  }, [visible, shouldRotate, runningTasks.length]);

  const displayedTask = mounted ? visibleTasks.find(t => t.id === selectedId) ?? topTask
    : shouldRotate ? runningTasks[cycleIndex % runningTasks.length] : topTask;

  const aiActive = displayedTask != null && displayedTask.status !== 'idle';
  const pomoActive = pomodoro.status !== 'idle';
  const showStandalonePomo = !aiActive && pomoActive && !suppressStandalonePomo;
  const isActive = aiActive || showStandalonePomo;
  // The real panel can finish folding without retaining focus or handling a tap.
  // Reverse from the current reveal, including rapid tap-open-tap sequences.
  useLayoutEffect(() => {
    const cap = capsuleRef.current, panel = panelRef.current;
    const start = interruption.current ?? (expanded ? 1 : 0);
    interruption.current = null;
    if (!cap || !panel || !isActive || document.hidden || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setHeld(false);
      return;
    }
    const end = expanded ? 0 : 1;
    const width = cap.offsetWidth, height = cap.offsetHeight;
    const outline = (k: number) =>
      `inset(0 max(0px, ${50 * k}% - ${width * k / 2}px) calc(${100 * k}% - ${height * k}px) round ${26 - 2 * k}px)`;
    const motion = panel.animate({ clipPath: [outline(start), outline(end)] }, {
      duration: expanded ? 270 : 215,
      easing: expanded ? 'cubic-bezier(.22,.75,.22,1)' : 'cubic-bezier(.32,.06,.17,1)',
      fill: 'both',
    });
    if (expanded) setHeld(true);
    else motion.onfinish = () => setHeld(false);
    return () => {
      motion.onfinish = null;
      const progress = motion.effect?.getComputedTiming().progress;
      if (progress != null && progress < 1) interruption.current = start + (end - start) * progress;
      motion.cancel();
    };
  }, [expanded, mounted, isActive]);
  const now = useNow(visible && (expanded || displayedTask?.status === 'working' ||
    displayedTask?.status === 'thinking' || displayedTask?.status === 'waiting_user'));
  const quiet = displayedTask != null && isQuiet(displayedTask, now);
  const emblemRef = useRef<HTMLSpanElement>(null);
  const previousEvent = useRef<{ taskId?: string; seq?: number }>({});
  const displayedId = displayedTask?.id;
  const eventSeq = displayedTask?.eventSeq;
  const unread = visibleTasks.filter(t => t.needsAttention);
  const nextUnread = () => {
    const next = unread[(unread.findIndex(t => t.id === displayedId) + 1) % unread.length];
    if (!next) return;
    setSelectedId(next.id);
    if (next.id === displayedId) {
      setReveal(n => n + 1);
      panelRef.current?.querySelector('.ad-task-detail')?.scrollTo(0, 0);
    }
  };

  useEffect(() => {
    const prior = previousEvent.current;
    previousEvent.current = { taskId: displayedId, seq: eventSeq };
    if (prior.taskId !== displayedId || prior.seq == null || eventSeq == null || eventSeq <= prior.seq) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const glint = emblemRef.current?.animate?.([
      { transform: 'scale(1)', opacity: 1 },
      { transform: 'scale(1.10)', opacity: 0.82, offset: 0.35 },
      { transform: 'scale(1)', opacity: 1 },
    ], { duration: 140, easing: 'ease-out' });
    return () => glint?.cancel();
  }, [displayedId, eventSeq]);

  useEscape(expanded, () => setExpanded(false));
  useEffect(() => {
    if (!expanded) return;
    if (!isActive) setExpanded(false);
    else panelRef.current?.focus({ preventScroll: true });
    return () => capsuleRef.current?.focus({ preventScroll: true });
  }, [expanded, isActive, setExpanded]);

  const acknowledgeOrArchive = async (task: AiTaskState) => {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 4000);
    try {
      const response = await postControl({ type: 'ai_acknowledge', taskId: task.id, alertSeq: task.alertSeq }, controller.signal);
      if (!response.ok || !(await response.json()).ok) return false;
      if (task.status === 'completed') {
        setArchivedIds(ids => ({ ...ids, [task.id]: Math.max(ids[task.id] ?? 0, task.updatedAt) }));
      }
      // Only the live snapshot can clear the alert and its attention glow.
      return true;
    } catch {
      return false;
    } finally {
      window.clearTimeout(timeout);
    }
  };

  const aiAuraTask = visibleTasks.find(
    (t) => t.needsAttention && AURA_COLOR[t.status] != null
  );
  const aiAuraActive = aiAuraTask != null;
  const pomoAuraActive = !suppressStandalonePomo && pomodoro.status === 'finished' && pomodoro.needsAttention;
  const auraActive = aiAuraActive || pomoAuraActive;
  const auraRgb = aiAuraActive && aiAuraTask
    ? (AURA_COLOR[aiAuraTask.status] ?? '255,255,255')
    : pomoAuraActive
      ? '159, 220, 205'
      : '255,255,255';

  const progress = displayedTask ? normalizeProgress(displayedTask) : null;
  const tone = aiActive && displayedTask
    ? STATUS_TONE[displayedTask.status]
    : { solid: '#a4e8d6', glow: 'rgba(164,232,214,0.5)', text: 'text-[#a4e8d6]' };
  const steps = displayedTask ? stepText(displayedTask) : null;
  const elapsed = taskElapsedText(displayedTask, now);
  const urgent = displayedTask?.needsAttention &&
    (displayedTask.status === 'waiting_user' || displayedTask.status === 'error');
  const islandWidth = aiActive ? (urgent ? 440 : 336) : pomodoro.label.length > 4 ? 268 : 214;
  const activeStep = displayedTask?.status === 'working'
    ? displayedTask.steps?.find((step) => step.status === 'in_progress')
    : undefined;
  const isStopwatch = pomodoro.mode === 'stopwatch';
  const nextWork = pomodoro.kind === 'break' ? workPresetFor(pomodoro) : null;
  const nextTime = nextWork ? formatWorkTime(nextWork) : '';
  const resume = () => {
    pomodoro.resumeWork();
    if (!aiActive) setExpanded(false);
  };
  const pomoText = formatTimer(pomodoro);
  const timerState = pomodoro.status === 'finished' ? (pomodoro.kind === 'break' ? '已结束' : '已完成') : pomodoro.status === 'paused' ? '已暂停'
    : isStopwatch ? '正计时' : countdownCaption(pomodoro);
  const timerKind = pomodoro.kind === 'break' ? '休息' : '专注';
  const finished = pomodoro.status === 'finished';
  const brief = pomodoro.status === 'paused' ? '暂停' : timerKind;
  const TimerLine = suppressStandalonePomo ? 'div' : 'button';

  return (
    <>
      {/* ── Screen-edge attention breathing aura ── */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-40 transition-opacity duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{ opacity: auraActive ? 1 : 0 }}
      >
        <div
          className={`absolute inset-0 ${auraActive ? 'ad-aura' : ''}`}
          style={{
            boxShadow: `inset 0 0 0 1px rgba(${auraRgb},0.22), inset 0 0 60px 6px rgba(${auraRgb},0.22), inset 0 0 160px 24px rgba(${auraRgb},0.1)`,
            borderRadius: 'inherit',
          }}
        />
      </div>

      {/* Tap-away backdrop for the popover */}
      <button
        tabIndex={-1}
        disabled={!expanded}
        aria-hidden={!expanded}
        aria-label={aiActive ? '关闭任务列表' : '收起计时面板'}
        className="ad-island-shade fixed inset-0 z-40 cursor-default"
        onClick={() => setExpanded(false)}
      />

      {/* Center top slot — width mathematically bounded so it NEVER touches left clock (~92px) or right button (~64px) */}
      <div className="ad-island-slot pointer-events-none fixed inset-x-0 top-0 z-50 flex flex-col items-center pt-4"
        data-expanded={expanded}>
        {/* ── Capsule ── */}
        <button
          type="button"
          ref={capsuleRef}
          disabled={!isActive || expanded}
          aria-hidden={!isActive || expanded}
          aria-label={showStandalonePomo ? `${pomodoro.label} · ${timerState} ${pomoText}` : undefined}
          onClick={() => {
            if (!expanded) setSelectedId(displayedId);
            setExpanded(!expanded);
          }}
          aria-expanded={expanded}
          className={`ad-island-capsule ad-obsidian relative overflow-hidden rounded-full transition-[width,height,opacity,transform] duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isActive ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
          style={{
            width: isActive ? `min(${islandWidth}px, calc(100vw - var(--ad-island-gutter, 208px)))` : !connected ? 34 : 0,
            height: isActive ? (urgent ? 50 : 44) : !connected ? 14 : 0,
            opacity: isActive || !connected ? 1 : 0,
            transform: isActive ? 'scale(1)' : 'scale(0.9)',
            boxShadow: urgent || pomoAuraActive
              ? `inset 0 1px 0 rgba(255,255,255,0.1), 0 18px 50px -18px rgba(0,0,0,0.85), 0 0 34px -12px ${tone.glow}`
              : undefined,
          }}
        >
          {/* Reconnecting dot (minimal state) */}
          <span
            className="absolute inset-0 flex items-center justify-center transition-opacity duration-500"
            style={{ opacity: !isActive && !connected ? 1 : 0 }}
          >
            <span className={`block h-[5px] w-[5px] rounded-full bg-[#f5b862] ${!isActive && !connected ? 'ad-breathe-dot' : ''}`} />
          </span>

          {/* One status, one action and at most one numeric readout. */}
          {aiActive && displayedTask && (
            <span key={displayedTask.id} className="ad-island-content ad-rise absolute inset-0 flex flex-col justify-center px-3.5">
              <span className="flex items-center gap-2">
                <span className="flex shrink-0 items-center" title={PROVIDER_LABEL[displayedTask.provider]}>
                  <span className="sr-only">{PROVIDER_LABEL[displayedTask.provider]}</span>
                  <span
                    ref={emblemRef}
                    className="grid size-6 place-items-center rounded-full"
                    style={{ backgroundColor: `${PROVIDER_ACCENT[displayedTask.provider]}16` }}
                  >
                    <ProviderEmblem provider={displayedTask.provider} size={16} />
                  </span>
                  {visibleTasks.length > 1 && (
                    <span className="ad-island-extra ml-1 text-[10px] tabular-nums text-white/55">
                      +{visibleTasks.length - 1}
                    </span>
                  )}
                </span>

                <span className={`shrink-0 text-[12px] font-medium ${quiet ? 'text-white/55' : tone.text}`}>
                  {quiet ? '静默' : STATUS_LABEL[displayedTask.status]}
                </span>

                {!expanded && !quiet && displayedTask.status === 'working' && !displayedTask.steps?.length &&
                  displayedTask.actionVerb && displayedTask.actionTarget ? (
                    <span className="min-w-0 flex-1 overflow-hidden text-left">
                      <span
                        key={`${displayedTask.actionVerb}-${displayedTask.actionTarget}`}
                        className="ad-rise block truncate motion-reduce:animate-none"
                      >
                        <span className="text-[13px] font-normal text-white/65">{displayedTask.actionVerb} · </span>
                        <span className="font-mono text-[12.5px] text-white/92">{displayedTask.actionTarget}</span>
                      </span>
                    </span>
                  ) : <CalmSummaryText text={expanded ? PROVIDER_LABEL[displayedTask.provider]
                    : activeStep?.title || displayedTask.summary || displayedTask.label} />}

                <span className="flex shrink-0 items-center gap-2 font-mono text-[11px] tabular-nums text-white/45">
                  {pomoActive && (
                    <span className="ad-island-active-timer flex items-center gap-1">
                      <TimerOrbit size={18} timer={pomodoro} />
                      {finished ? `${timerKind}${pomodoro.kind === 'break' ? '结束' : '完成'}` : pomoText}
                    </span>
                  )}
                  {!pomoActive && <span className="ad-island-extra text-white/55">{steps ?? elapsed}</span>}
                  <ChevronDown
                    className={`h-3.5 w-3.5 text-white/40 transition-transform duration-500 ${expanded ? 'rotate-180' : ''}`}
                    strokeWidth={2}
                  />
                </span>
              </span>
              {progress != null && (
                <span className="mt-1 block px-1">
                  <ProgressHairline value={progress} status={displayedTask.status} />
                </span>
              )}
            </span>
          )}

          {/* Standalone Pomodoro capsule when AI is idle */}
          {showStandalonePomo && (
            <span className="ad-island-clock ad-rise">
              <TimerOrbit size={26} timer={pomodoro} />
              <span className="ad-timer-name truncate">{pomodoro.label}</span>
              <span className="ad-timer-brief">{brief}</span>
              {finished ? <span className="ad-timer-result">{timerState}</span> : <time>{pomoText}</time>}
              <ChevronDown size={14} className={`text-white/50 transition-transform ${expanded ? 'rotate-180' : ''}`} />
            </span>
          )}
        </button>

        {/* ── Expanded Multi-Task Popover ── */}
        {mounted && (
          <div
            ref={panelRef}
            tabIndex={-1}
            inert={!expanded}
            aria-hidden={!expanded}
            data-alone={!aiActive}
            data-multiple={visibleTasks.length > 1}
            className="ad-island-panel ad-obsidian pointer-events-auto w-[min(498px,calc(100vw-24px))] overscroll-contain rounded-[26px] p-2 outline-none"
            role={expanded ? 'dialog' : undefined}
            aria-label={aiActive ? '任务与提醒' : '专注计时'}
          >
            {pomoActive && (
              <div className="ad-island-timer" data-state={pomodoro.status} data-kind={pomodoro.kind}>
                {!aiActive && <button type="button" className="ad-island-fold" aria-label="收起" onClick={() => setExpanded(false)}>
                  <ChevronDown size={18} strokeWidth={1.7} />
                </button>}
                <TimerLine className="ad-island-clock-line" type={suppressStandalonePomo ? undefined : 'button'}
                  aria-label={suppressStandalonePomo ? undefined : `打开专注页面 · ${pomodoro.label} · ${timerState} ${pomoText}`}
                  onClick={suppressStandalonePomo ? undefined : () => {
                    setExpanded(false);
                    onOpenFocus();
                  }}>
                  <TimerOrbit size={aiActive ? 34 : 46} timer={pomodoro} />
                  <span className="min-w-0">
                    <span className="ad-timer-title">{pomodoro.label}</span>
                    <small>{timerState}{!suppressStandalonePomo && <ChevronRight size={13} aria-hidden />}</small>
                  </span>
                  <time>{pomoText}</time>
                </TimerLine>
                {nextWork && (pomodoro.status === 'finished' ? (
                  <div className="ad-island-next">
                    <span>接下来</span><strong>{nextWork.label}</strong>
                  </div>
                ) : (
                  <button type="button" className="ad-island-next" onClick={resume}
                    aria-label={`结束休息并开始${nextWork.label}，${nextTime}`}>
                    <span>回到</span><strong>{nextWork.label}</strong>
                    <span>{nextTime}<Play size={12} fill="currentColor" /></span>
                  </button>
                ))}
                <div className="ad-island-timer-actions mt-3 flex items-center gap-2 [&_button]:min-h-11">
                  {pomodoro.status === 'finished' ? (
                    <button
                      type="button"
                      onClick={() => {
                        pomodoro.dismiss();
                        if (!aiActive) setExpanded(false);
                      }}
                      className="flex h-9 items-center gap-1.5 rounded-full bg-white/[0.92] px-4 text-[12px] font-medium text-[#0b0c10]"
                    >
                      <Check className="h-3.5 w-3.5" strokeWidth={2.2} />
                      {nextWork ? '暂不开始' : '完成'}
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={pomodoro.togglePause}
                      className="flex h-9 items-center gap-1.5 rounded-full bg-white/[0.12] px-3.5 text-[12px] font-medium text-white hover:bg-white/[0.18]"
                    >
                      {pomodoro.status === 'running' ? (
                        <>
                          <Pause className="h-3.5 w-3.5" /> 暂停
                        </>
                      ) : (
                        <>
                          <Play className="h-3.5 w-3.5" /> 继续
                        </>
                      )}
                    </button>
                  )}
                  {pomodoro.status !== 'finished' && !isStopwatch && (
                    <button type="button" onClick={pomodoro.extend} disabled={!canExtend(pomodoro)}
                      aria-label={canExtend(pomodoro) ? '加时 5 分钟' : '加时已达上限'}
                      className="flex items-center gap-1 rounded-full bg-white/[0.08] px-3 text-xs text-white disabled:opacity-45">
                      <Plus size={14} />5 分钟
                    </button>
                  )}
                  {pomodoro.status === 'finished' ? <button
                    type="button"
                    aria-label={nextWork ? `回到${nextWork.label}，${nextTime}` : undefined}
                    onClick={() => {
                      if (nextWork) return resume();
                      startBreak(pomodoro);
                      if (!aiActive) setExpanded(false);
                    }}
                    className="flex min-w-0 items-center gap-2 rounded-full bg-white/[0.1] px-3.5 text-[12px] text-white"
                  >
                    {nextWork ? <><Play size={13} fill="currentColor" />继续专注<span>{nextTime}</span></>
                      : `休息 ${pomodoro.breakMinutes} 分钟`}
                  </button> : <button
                    type="button"
                    onClick={() => {
                      pomodoro.finishSession();
                      if (!aiActive) setExpanded(false);
                    }}
                    className="flex h-9 items-center gap-1.5 rounded-full bg-white/[0.06] px-3.5 text-[12px] text-white/65 hover:bg-white/[0.1] hover:text-white"
                  >
                    {pomodoro.kind === 'work' && pomodoro.elapsedMs < 60_000 ? <RotateCcw size={14} /> : <Square size={13} />}
                    {finishLabel(pomodoro)}
                  </button>}
                </div>
              </div>
            )}

            {aiActive && displayedTask && (
              <>
                <div className="ad-task-heading">
                  <span>AI 任务 <span className="ml-1 font-mono text-white/55">{visibleTasks.length}</span></span>
                  {unread.length > 0 && (
                    <button type="button" className="ad-task-next" onClick={nextUnread} aria-label={`查看未读提醒，共 ${unread.length} 条`}>
                      未读 {unread.length} <ChevronRight size={13} />
                    </button>
                  )}
                  <button type="button" className="ad-task-privacy" role="switch" aria-label="本机仅显示 AI 状态"
                    aria-checked={privateTasks} onClick={() => setPrivateTasks(!privateTasks)}>
                    {privateTasks ? <EyeOff size={16} /> : <Eye size={16} />}
                    <span>{privateTasks ? '仅状态' : '显示内容'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setExpanded(false)}
                    className="flex size-11 items-center justify-center rounded-full text-white/60 transition-colors hover:bg-white/[0.06] hover:text-white/80"
                    aria-label="收起"
                  >
                    <X className="h-4 w-4" strokeWidth={1.8} />
                  </button>
                </div>
                <div className="ad-task-body">
                  {visibleTasks.length > 1 && <TaskList tasks={visibleTasks} current={displayedTask.id}
                    now={now} select={setSelectedId} reveal={reveal} />}
                  <TaskDetail key={`${displayedTask.id}:${displayedTask.alertSeq}`} task={displayedTask} now={now}
                    connected={connected}
                    onAcknowledge={() => acknowledgeOrArchive(displayedTask)} />
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </>
  );
});
