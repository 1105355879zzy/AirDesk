import { useLayoutEffect, useRef, useState } from 'react';
import { ArrowLeftRight, ArrowRight, Check, ChevronRight, Coffee, History, Images, Pause, Play, Plus, RotateCcw, Square, X } from 'lucide-react';
import SongLink, { type SongControl } from '../SongLink';
import type { MediaState } from '../../types/airdesk';
import { workPresetFor } from '../../hooks/focusJournal';
import { canExtend, finishLabel, formatWorkTime, startBreak, type UsePomodoroResult } from '../../hooks/usePomodoro';
import { useEscape } from '../../hooks/useEscape';
import type { FocusSceneId } from './types';
import { sceneDef } from './scenes';

export function FocusHeader({ scene, onOpenAppearance, sessions, minutes, media, visible, onOpenMusic, songControl, onOpenDaily, syncNotice }: {
  songControl?: SongControl;
  scene: FocusSceneId; onOpenAppearance: () => void; sessions: number;
  minutes: number; media: MediaState; visible: boolean; onOpenMusic: () => void;
  onOpenDaily?: () => void; syncNotice?: UsePomodoroResult['syncNotice'];
}) {
  const summary = syncNotice?.message ?? `今日 ${sessions} 段${minutes > 0 ? ` · ${minutes} 分钟` : ''}`;
  const log = <>
    <span className="ad-log-full truncate">{summary}</span>
    <span className="ad-log-short">{syncNotice?.compact ?? `${sessions} 段`}</span>
  </>;
  return (
    <header className="ad-focus-header ad-focus-fade">
      <div className="ad-focus-log">
        {onOpenDaily ? (
          <button type="button" onClick={onOpenDaily} aria-label={`${summary}，查看今日足迹`}>
            {log}<ChevronRight size={13} aria-hidden />
          </button>
        ) : <span>{log}</span>}
        {media.isAvailable && media.title && (
          <SongLink media={media} active={visible} compact onOpen={onOpenMusic} control={songControl} />
        )}
      </div>
      <button type="button" className="ad-scene-key ad-focus-scene" onClick={onOpenAppearance}
        aria-label={`切换专注场景 · ${sceneDef(scene).title}`} aria-haspopup="dialog">
        <Images size={16} strokeWidth={1.7} aria-hidden />{sceneDef(scene).name}
      </button>
    </header>
  );
}

export function FocusLabel({ timer, state, editing, setEditing }: {
  timer: UsePomodoroResult; state: string; editing: boolean; setEditing: (editing: boolean) => void;
}) {
  const { label, status, kind, todaySessions } = timer;
  const dialog = useRef<HTMLDialogElement>(null);
  const typeFirst = useRef(false);
  const [draft, setDraft] = useState('');
  useLayoutEffect(() => {
    const sheet = dialog.current;
    if (!editing || !sheet) return;
    sheet.showModal();
    if (typeFirst.current) sheet.querySelector('input')?.focus();
    return () => sheet.close();
  }, [editing]);
  const commit = (text: string) => {
    if (!text.trim()) return;
    timer.setLabel(text);
    setEditing(false);
  };
  const trigger = (
    <button type="button" className="ad-focus-label" aria-label="编辑专注标签" aria-haspopup="dialog"
      onClick={e => { typeFirst.current = !e.detail; setDraft(label); setEditing(true); }}>
      <span className="truncate">{label}</span>
      {state && <span className="ad-focus-state">{state}</span>}
    </button>
  );
  if (!editing) return trigger;
  const resting = status !== 'idle' && kind === 'break';
  const presets = resting ? ['休息', '起身', '远眺', '喝水', '伸展', '散步']
    : ['专注', '学习', '编码', '阅读', '写作', status === 'idle' ? '休息' : '复习'];
  const recent = resting ? [] : [...new Set(todaySessions.map(s => s.label).reverse())]
    .filter(item => !presets.includes(item) && item !== '休息').slice(0, 3);
  return (
    <>
      {trigger}
      <dialog ref={dialog} className="ad-label-sheet" aria-label="编辑专注标签"
        onCancel={() => setEditing(false)} onClick={e => { if (e.target === e.currentTarget) setEditing(false); }}>
        <form className="ad-focus-edit" onSubmit={e => { e.preventDefault(); commit(draft); }}>
          <header>
            <span>{resting ? '休息标签' : '专注标签'}</span>
            {resting && <small>休息不计入足迹</small>}
            <button type="button" aria-label="取消修改" onClick={() => setEditing(false)}><X size={18} /></button>
          </header>
          <div className="ad-label-entry">
            <input value={draft} maxLength={16} aria-label="专注标签" placeholder="此刻在做什么" autoComplete="off"
              enterKeyHint="done" onFocus={e => e.currentTarget.select()} onChange={e => setDraft(e.currentTarget.value)} />
            <button type="submit" disabled={!draft.trim()} aria-label="保存专注标签"><Check size={17} />保存</button>
          </div>
          <div className="ad-label-presets">{presets.map(item => (
            <button key={item} type="button" aria-pressed={item === label} onClick={() => commit(item)}>{item}</button>
          ))}</div>
          {!!recent.length && <div className="ad-label-recent" role="group" aria-label="今天用过的标签">
            <History size={16} aria-hidden />
            {recent.map(item => (
              <button key={item} type="button" onClick={() => commit(item)}><span className="truncate">{item}</span></button>
            ))}
          </div>}
        </form>
      </dialog>
    </>
  );
}
export function ReturnToWork({ timer }: { timer: UsePomodoroResult }) {
  const work = workPresetFor(timer);
  const finished = timer.status === 'finished';
  const time = formatWorkTime(work);
  return (
    <button className={finished ? 'ad-focus-next ad-focus-primary' : 'ad-focus-return ad-focus-fade'}
      type="button" onClick={timer.resumeWork}
      aria-label={`${finished ? '' : '结束休息并'}开始${work.label}，${time}`}>
      <span className="truncate">回到{work.label}</span>
      <span className="ad-focus-state">{time}</span>
      <ArrowRight size={16} strokeWidth={1.6} aria-hidden />
    </button>
  );
}

export function FocusMode({ timer }: { timer: UsePomodoroResult }) {
  const countdown = timer.mode === 'countdown';
  return (
    <button type="button" className="ad-focus-mode"
      aria-label={countdown ? '倒计时，切换到正计时' : '正计时，切换到倒计时'}
      onClick={() => timer.setMode(countdown ? 'stopwatch' : 'countdown')}>
      {countdown ? '倒计时' : '正计时'}<ArrowLeftRight size={13} aria-hidden />
    </button>
  );
}

export function FocusActions({ timer, start }: {
  timer: UsePomodoroResult; start: () => void;
}) {
  const { status, kind, elapsedMs, mode } = timer;
  const canFinish = kind === 'break' || elapsedMs >= 60_000;
  const running = status === 'running';
  const [discard, setDiscard] = useState(false);
  useEscape(discard, () => setDiscard(false));
  return (
    <div className="ad-focus-actions ad-focus-fade" data-timing={running || status === 'paused' ? mode : undefined} onBlur={e => {
      if (!e.currentTarget.contains(e.relatedTarget)) setDiscard(false);
    }}>
      {status === 'idle' ? (
        <button type="button" className="ad-focus-primary" onClick={start}><Play size={13} fill="currentColor" />开始</button>
      ) : status === 'finished' ? (
        <>
          <button type="button" onClick={timer.dismiss}><Check size={16} />{kind === 'work' ? '完成' : '暂不开始'}</button>
          {kind === 'break' && <ReturnToWork timer={timer} />}
          {kind === 'work' && (
            <>
              <button type="button" onClick={timer.resumeWork}><RotateCcw size={16} />再来一轮</button>
              <button type="button" className="ad-focus-primary" onClick={() => startBreak(timer)}>
                <Coffee size={16} />休息 {timer.breakMinutes} 分钟
              </button>
            </>
          )}
        </>
      ) : discard ? (
        <>
          <button type="button" className="ad-focus-discard" onClick={timer.reset}>放弃本轮</button>
          <button type="button" autoFocus className="ad-focus-primary" onClick={() => setDiscard(false)}>保留进度</button>
        </>
      ) : (
        <>
          <div className="ad-focus-options">
            {!running && kind === 'work' && canFinish && (
              <button type="button" className="ad-focus-reset" aria-label="重置" title="重置" onClick={() => setDiscard(true)}>
                <RotateCcw size={15} />
              </button>
            )}
            {mode === 'countdown' && (
              <button type="button" className="ad-focus-extend" onClick={timer.extend} disabled={!canExtend(timer)}
                aria-label={canExtend(timer) ? '加时 5 分钟' : '加时已达上限'}>
                <Plus size={14} />5 分
              </button>
            )}
          </div>
          <button type="button" className="ad-focus-primary" onClick={timer.togglePause}>
            {running ? <><Pause size={16} fill="currentColor" />暂停</> : <><Play size={16} fill="currentColor" />继续</>}
          </button>
          <button type="button" className="ad-focus-stop" onClick={timer.finishSession}>
            {canFinish ? <Square size={11} /> : <RotateCcw size={14} />}
            {finishLabel(timer)}
          </button>
        </>
      )}
    </div>
  );
}
