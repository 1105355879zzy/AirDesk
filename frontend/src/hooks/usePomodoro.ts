import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  elapsedAt, extendCountdown, idleTimer, JOURNAL_KEY, labelKind, localDateKey, normalizeLabel, readJournal, settle, workPresetFor,
  type FocusJournal, type FocusSessionRecord, type FocusTimer, type PomodoroKind,
  type PomodoroMode, type PomodoroStatus, type WorkPreset,
} from './focusJournal';

export type { FocusSessionRecord, PomodoroKind, PomodoroMode, PomodoroStatus } from './focusJournal';

export interface PomodoroState {
  status: PomodoroStatus;
  mode: PomodoroMode;
  label: string;
  totalMs: number;
  remainingMs: number;
  elapsedMs: number;
  needsAttention: boolean;
  todaySessions: FocusSessionRecord[];
}

export interface FocusSyncNotice {
  message: string;
  caption: string;
  compact: string;
}

export interface UsePomodoroResult extends PomodoroState {
  kind: PomodoroKind;
  deadline?: number;
  breakMinutes: number;
  setBreakMinutes: (minutes: number) => void;
  returnTo?: WorkPreset;
  pending?: FocusSessionRecord;
  syncNotice?: FocusSyncNotice;
  storageFailed?: boolean;
  breakSaveFailed?: boolean;
  start: (minutes: number, label?: string, kind?: PomodoroKind) => void;
  startStopwatch: (label?: string, kind?: PomodoroKind) => void;
  resumeWork: () => void;
  setLabel: (label: string) => void;
  setMode: (mode: PomodoroMode) => void;
  setPresetMinutes: (minutes: number) => void;
  extend: () => void;
  togglePause: () => void;
  finishSession: () => void;
  reset: () => void;
  dismiss: () => void;
}

export function formatElapsed(ms: number): string {
  const total = Math.max(0, Math.floor(ms / 1000));
  const hours = Math.floor(total / 3600);
  const minutes = String(Math.floor(total / 60) % 60).padStart(2, '0');
  const seconds = String(total % 60).padStart(2, '0');
  return `${hours ? `${hours}:` : ''}${minutes}:${seconds}`;
}

export function formatTimer(timer: PomodoroState): string {
  if (timer.status === 'finished') return formatElapsed(timer.totalMs);
  return formatElapsed(timer.mode === 'stopwatch' ? timer.elapsedMs : Math.ceil(timer.remainingMs / 1000) * 1000);
}

export function formatWorkTime(work: WorkPreset): string {
  if (work.mode === 'stopwatch') return '正计时';
  return work.totalMs % 60_000 === 0 ? `${work.totalMs / 60_000} 分钟` : formatElapsed(work.totalMs);
}

export function formatEndTime(end: Date): string {
  return `${String(end.getHours()).padStart(2, '0')}:${String(end.getMinutes()).padStart(2, '0')}`;
}

// Read the absolute deadline, not Date.now() plus a previously rendered
// remaining time. Otherwise the minute can flicker as unrelated data arrives.
export function countdownCaption(timer: UsePomodoroResult): string {
  const end = new Date(timer.deadline ?? Date.now() + timer.remainingMs);
  return `${formatEndTime(end)} 结束`;
}

/** The numeric stopwatch keeps counting; every ring and bar makes an hourly lap. */
export function timerProgress(timer: PomodoroState) {
  if (timer.status === 'finished') return 1;
  if (timer.mode === 'stopwatch') return (timer.elapsedMs % 3_600_000) / 3_600_000;
  return timer.totalMs > 0 ? Math.max(0, Math.min(1, timer.elapsedMs / timer.totalMs)) : 0;
}

export const BREAK_MINUTES = [3, 5, 10, 15];
const BREAK_KEY = 'airdesk:breakMinutes';

export function startBreak(timer: UsePomodoroResult) {
  timer.start(timer.breakMinutes, '休息', 'break');
}

export function canExtend(timer: PomodoroState) {
  return (timer.status === 'running' || timer.status === 'paused') &&
    timer.mode === 'countdown' && timer.totalMs <= 175 * 60_000;
}

export function finishLabel(timer: Pick<UsePomodoroResult, 'kind' | 'elapsedMs'>) {
  if (timer.kind === 'break') return '结束休息';
  return timer.elapsedMs >= 60_000 ? '结束并记录' : '重置';
}

// An offline preview may be served alongside the dashboard on the same origin.
// Its timer never reads, clears or queues sessions for the Windows server.
const STATIC_DEMO = import.meta.env.VITE_STATIC_DEMO === '1';
const TIMER_KEY = STATIC_DEMO ? 'airdesk:demo_focus:v1' : JOURNAL_KEY;
const loadTimer = () => readJournal(TIMER_KEY);

export function usePomodoro(demo = false) {
  const [journal, setJournal] = useState(loadTimer);
  const current = useRef(journal);
  const [now, setNow] = useState(Date.now);
  const [storageFailed, setStorageFailed] = useState(false);
  const [breakSaveFailed, setBreakSaveFailed] = useState(false);
  const pendingCount = demo || STATIC_DEMO ? 0 : journal.pending.length;
  const queued = pendingCount > 0;
  const [waiting, setWaiting] = useState(false);
  useEffect(() => {
    if (!queued) { setWaiting(false); return; }
    // Most receipts arrive before the completion animation finishes.
    const id = window.setTimeout(() => setWaiting(true), 1200);
    return () => window.clearTimeout(id);
  }, [queued]);
  const syncNotice = useMemo<FocusSyncNotice | undefined>(() => {
    if (storageFailed) return { message: '本机未保存，刷新可能丢失', caption: '本机未保存', compact: '未存' };
    if (!pendingCount || !waiting) return;
    const message = `${pendingCount} 段待同步`;
    return { message, caption: message, compact: '待传' };
  }, [storageFailed, pendingCount, waiting]);
  const [breakMinutes, setBreak] = useState(() => {
    try {
      const minutes = Number(localStorage.getItem(BREAK_KEY));
      if (BREAK_MINUTES.includes(minutes)) return minutes;
    } catch { /* The journal also works in memory. */ }
    return 5;
  });
  const setBreakMinutes = useCallback((minutes: number) => {
    if (!BREAK_MINUTES.includes(minutes)) return;
    setBreak(minutes);
    try {
      localStorage.setItem(BREAK_KEY, String(minutes));
      setBreakSaveFailed(false);
    } catch { setBreakSaveFailed(true); }
  }, []);

  const commit = useCallback((next: FocusJournal) => {
    // One write transitions the clock, today's log and the outbox together.
    if (STATIC_DEMO && next.pending.length) next = { ...next, pending: [] };
    current.current = next;
    try {
      localStorage.setItem(TIMER_KEY, JSON.stringify(next));
      setStorageFailed(false);
    } catch {
      setStorageFailed(true);
    }
    setJournal(next);
    setNow(Date.now());
  }, []);

  const changeTimer = useCallback((patch: Partial<FocusTimer>) => {
    const last = current.current;
    commit({ ...last, timer: { ...last.timer, ...patch } });
  }, [commit]);

  const acknowledge = useCallback((id: string) => {
    const last = current.current;
    if (last.pending[0]?.id === id) commit({ ...last, pending: last.pending.slice(1) });
  }, [commit]);

  const { timer } = journal;
  useEffect(() => {
    let timeout = 0;
    const tick = () => {
      window.clearTimeout(timeout);
      const t = Date.now();
      const last = current.current;
      const active = last.timer;
      const running = active.status === 'running';
      const elapsed = elapsedAt(active, t);
      if (running && active.mode === 'countdown' && elapsed >= active.totalMs) {
        commit(settle(last, t));
        return;
      }
      const date = localDateKey(t);
      if (date !== last.date) commit({ ...last, date, sessions: [] });
      else if (running && !document.hidden) setNow(t);

      // A sleeping tab still needs the actual deadline and the local day boundary.
      let delay = new Date(t).setHours(24, 0, 0, 0) - t;
      if (running) {
        if (!document.hidden) delay = Math.min(delay, 1000 - elapsed % 1000);
        if (active.mode === 'countdown') delay = Math.min(delay, active.totalMs - elapsed);
      }
      timeout = window.setTimeout(tick, delay);
    };
    const onStorage = (event: StorageEvent) => {
      if (event.key === BREAK_KEY) {
        const minutes = Number(event.newValue);
        setBreak(BREAK_MINUTES.includes(minutes) ? minutes : 5);
        setBreakSaveFailed(false);
        return;
      }
      if (event.key !== TIMER_KEY) return;
      const next = loadTimer();
      current.current = next;
      setStorageFailed(false);
      setJournal(next);
      setNow(Date.now());
      tick();
    };
    tick();
    document.addEventListener('visibilitychange', tick);
    window.addEventListener('pageshow', tick);
    window.addEventListener('storage', onStorage);
    return () => {
      window.clearTimeout(timeout);
      window.removeEventListener('pageshow', tick);
      window.removeEventListener('storage', onStorage);
      document.removeEventListener('visibilitychange', tick);
    };
  }, [timer, commit]);

  const setLabel = useCallback((text: string) => {
    const label = normalizeLabel(text);
    const active = current.current.timer;
    if (active.status === 'finished') return;
    // Renaming an ongoing break must not turn it into a work session.
    const kind = active.status === 'running' || active.status === 'paused' ? active.kind : labelKind(label);
    changeTimer({ label, kind, returnTo: kind === 'break' ? workPresetFor(active) : undefined });
  }, [changeTimer]);

  // A label in the daily log represents accumulated time, not a duration
  // preset. Never rename an active timer or dismiss a completion from here.
  const prepareWork = useCallback((text: string) => {
    const active = current.current.timer;
    const label = normalizeLabel(text);
    if (active.status !== 'idle' || active.kind !== 'work' || labelKind(label) !== 'work') return;
    if (active.label !== label) changeTimer({ label });
  }, [changeTimer]);

  const setMode = useCallback((mode: PomodoroMode) => {
    if (current.current.timer.status === 'idle') changeTimer({ mode });
  }, [changeTimer]);

  const setPresetMinutes = useCallback((minutes: number) => {
    if (current.current.timer.status !== 'idle') return;
    const totalMs = Math.max(1, Math.min(180, Math.round(minutes))) * 60_000;
    changeTimer({ mode: 'countdown', totalMs, elapsedMs: 0 });
  }, [changeTimer]);

  const begin = useCallback((request: 'resume' | { mode: PomodoroMode; totalMs: number; label?: string; kind?: PomodoroKind }) => {
    const previous = current.current.timer;
    // Only an explicit return from a break may replace a live timer, in one journal write.
    const active = previous.status === 'paused' || previous.status === 'running';
    if (active && !(request === 'resume' && previous.kind === 'break')) return;
    const preset = request === 'resume' ? { ...workPresetFor(previous), kind: 'work' as const } : request;
    const startedAt = Date.now();
    const label = normalizeLabel(preset.label, previous.label);
    const nextKind = preset.kind ?? labelKind(label);
    changeTimer({
      id: `${startedAt}-${Math.random().toString(36).slice(2)}`,
      status: 'running', mode: preset.mode, totalMs: preset.totalMs, label, kind: nextKind,
      returnTo: nextKind === 'break' ? workPresetFor(previous) : undefined,
      startedAt, elapsedMs: 0, demo,
    });
  }, [changeTimer, demo]);

  const start = useCallback((minutes: number, label?: string, kind?: PomodoroKind) => {
    begin({ mode: 'countdown', totalMs: Math.max(10_000, Math.round(Math.min(180, minutes) * 60_000)), label, kind });
  }, [begin]);

  const startStopwatch = useCallback((label?: string, kind?: PomodoroKind) => {
    const work = workPresetFor(current.current.timer);
    begin({ mode: 'stopwatch', totalMs: work.totalMs, label: label ?? work.label, kind });
  }, [begin]);

  const resumeWork = useCallback(() => begin('resume'), [begin]);

  const togglePause = useCallback(() => {
    const last = current.current;
    const active = last.timer;
    const t = Date.now();
    if (active.status === 'running') {
      const elapsedMs = elapsedAt(active, t);
      if (active.mode === 'countdown' && elapsedMs >= active.totalMs) commit(settle(last, t));
      else changeTimer({ status: 'paused', elapsedMs });
    } else if (active.status === 'paused') {
      changeTimer({ status: 'running', startedAt: t });
    }
  }, [changeTimer, commit]);

  const finishSession = useCallback(() => {
    commit(settle(current.current, Date.now()));
  }, [commit]);

  const extend = useCallback(() => {
    const next = extendCountdown(current.current, Date.now());
    if (next !== current.current) commit(next);
  }, [commit]);

  const reset = useCallback(() => {
    const last = current.current;
    commit({ ...last, timer: idleTimer(last.timer) });
  }, [commit]);

  const elapsedMs = elapsedAt(timer, now);
  return useMemo(() => ({
    status: timer.status, mode: timer.mode, kind: timer.kind, label: timer.label, returnTo: timer.returnTo,
    breakMinutes, setBreakMinutes,
    totalMs: timer.totalMs, elapsedMs,
    deadline: timer.mode === 'countdown' && timer.status === 'running'
      ? timer.startedAt + timer.totalMs - timer.elapsedMs : undefined,
    remainingMs: timer.mode === 'countdown' ? timer.totalMs - elapsedMs : 0,
    needsAttention: timer.status === 'finished',
    todaySessions: demo ? [] : journal.sessions,
    pending: journal.pending[0], acknowledge, storageFailed, breakSaveFailed, syncNotice,
    start, startStopwatch, resumeWork, prepareWork, setLabel, setMode, setPresetMinutes, extend, togglePause, finishSession, reset, dismiss: reset,
  }), [timer, elapsedMs, journal, demo, acknowledge, storageFailed, breakSaveFailed, syncNotice, breakMinutes, setBreakMinutes, start, startStopwatch, resumeWork, prepareWork, setLabel, setMode, setPresetMinutes, extend, togglePause, finishSession, reset]);
}
