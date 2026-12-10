import { useCallback, useEffect, useRef, useState } from 'react';

export type PomodoroKind = 'work' | 'break';
export type PomodoroMode = 'countdown' | 'stopwatch';
export type PomodoroStatus = 'idle' | 'running' | 'paused' | 'finished';

export interface FocusSessionRecord {
  id: string;
  label: string;
  mode: PomodoroMode;
  durationMs: number;
  endedAt: number;
}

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

export interface UsePomodoroResult extends PomodoroState {
  kind?: PomodoroKind;
  start: (minutes: number, label?: string, kind?: PomodoroKind) => void;
  startStopwatch: (label?: string) => void;
  setLabel: (label: string) => void;
  setPresetMinutes: (minutes: number) => void;
  togglePause: () => void;
  finishSession: () => void;
  reset: () => void;
  dismiss: () => void;
}

const STRATA_STORAGE_KEY = 'airdesk:focus_strata:v1';
const LABEL_STORAGE_KEY = 'airdesk:focus_label:v1';
const DEFAULT_MINUTES = 25;

function localDateKey(d = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function readStoredLabel(): string {
  try {
    const raw = localStorage.getItem(LABEL_STORAGE_KEY)?.trim();
    if (raw) return normalizeLabel(raw, '专注');
  } catch {
    // ignore storage errors
  }
  return '专注';
}

function saveStoredLabel(label: string) {
  try {
    localStorage.setItem(LABEL_STORAGE_KEY, label);
  } catch {
    // ignore storage errors
  }
}

function filterTodaySessions(sessions: FocusSessionRecord[], date = localDateKey()): FocusSessionRecord[] {
  return sessions.filter((s) => s && typeof s.id === 'string' && typeof s.durationMs === 'number'
    && s.durationMs > 0 && typeof s.endedAt === 'number' && localDateKey(new Date(s.endedAt)) === date).slice(-24);
}

function readTodaySessions(): FocusSessionRecord[] {
  try {
    const raw = localStorage.getItem(STRATA_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as { sessions?: FocusSessionRecord[] };
    return Array.isArray(parsed.sessions) ? filterTodaySessions(parsed.sessions) : [];
  } catch {
    return [];
  }
}

function saveTodaySessions(sessions: FocusSessionRecord[]) {
  try {
    const date = localDateKey();
    localStorage.setItem(STRATA_STORAGE_KEY, JSON.stringify({ date, sessions: filterTodaySessions(sessions, date) }));
  } catch {
    // ignore storage errors
  }
}

function normalizeLabel(label: string | undefined, fallback: string): string {
  const trimmed = Array.from((label ?? '').trim()).slice(0, 16).join('');
  return trimmed || fallback || '专注';
}

type ActiveTimer =
  | { mode: 'countdown'; deadlineAt: number; totalMs: number }
  | { mode: 'stopwatch'; originAt: number };

export function usePomodoro(onComplete?: (minutes: number, label: string) => void): UsePomodoroResult {
  const [state, setState] = useState<PomodoroState>(() => ({
    status: 'idle',
    mode: 'countdown',
    label: readStoredLabel(),
    totalMs: DEFAULT_MINUTES * 60 * 1000,
    remainingMs: DEFAULT_MINUTES * 60 * 1000,
    elapsedMs: 0,
    needsAttention: false,
    todaySessions: readTodaySessions(),
  }));

  const [timer, setTimer] = useState<ActiveTimer | null>(null);
  const activeTimer = useRef<ActiveTimer | null>(null);
  const activeKind = useRef<PomodoroKind>('work');
  const latestLabel = useRef(state.label);
  const todaySessions = useRef(state.todaySessions);
  const checkedDate = useRef<string | null>(null);

  const updateSessions = useCallback((sessions: FocusSessionRecord[]) => {
    todaySessions.current = sessions;
    setState((prev) => ({ ...prev, todaySessions: sessions }));
  }, []);

  const checkDate = useCallback(() => {
    const date = localDateKey();
    if (date === checkedDate.current) return;
    checkedDate.current = date;
    const sessions = filterTodaySessions(todaySessions.current, date);
    if (sessions.length !== todaySessions.current.length) updateSessions(sessions);
  }, [updateSessions]);

  useEffect(() => {
    checkDate();
    const id = window.setInterval(checkDate, 1000);
    document.addEventListener('visibilitychange', checkDate);
    return () => {
      window.clearInterval(id);
      document.removeEventListener('visibilitychange', checkDate);
    };
  }, [checkDate]);

  const schedule = useCallback((next: ActiveTimer | null) => {
    activeTimer.current = next;
    setTimer(next);
  }, []);

  const appendSession = useCallback(
    (mode: PomodoroMode, durationMs: number) => {
      const endedAt = Date.now();
      const label = latestLabel.current;
      const record: FocusSessionRecord = {
        id: `${endedAt}-${Math.random().toString(36).slice(2, 6)}`,
        label,
        mode,
        durationMs,
        endedAt,
      };
      const sessions = filterTodaySessions([...todaySessions.current, record]);
      updateSessions(sessions);
      saveTodaySessions(sessions);
      onComplete?.(Math.max(1, Math.round(durationMs / 60_000)), label);
    },
    [onComplete, updateSessions],
  );

  useEffect(() => {
    if (!timer) return;
    const tick = () => {
      if (activeTimer.current !== timer) return;
      checkDate();
      if (timer.mode === 'countdown') {
        const left = timer.deadlineAt - Date.now();
        if (left <= 0) {
          schedule(null);
          setState((prev) => ({
            ...prev,
            status: 'finished',
            remainingMs: 0,
            elapsedMs: prev.totalMs,
            needsAttention: true,
          }));
          if (activeKind.current === 'work') appendSession('countdown', timer.totalMs);
        } else {
          setState((prev) => ({
            ...prev,
            remainingMs: left,
            elapsedMs: Math.max(0, prev.totalMs - left),
          }));
        }
      } else {
        const elapsed = Math.max(0, Date.now() - timer.originAt);
        setState((prev) => ({
          ...prev,
          elapsedMs: elapsed,
        }));
      }
    };
    tick();
    const id = window.setInterval(tick, 250);
    return () => window.clearInterval(id);
  }, [timer, appendSession, checkDate, schedule]);

  const setLabel = useCallback((nextLabel: string) => {
    const clean = normalizeLabel(nextLabel, '专注');
    latestLabel.current = clean;
    saveStoredLabel(clean);
    setState((prev) => ({ ...prev, label: clean }));
  }, []);

  const setPresetMinutes = useCallback((minutes: number) => {
    const clamped = Math.max(1, Math.min(180, Math.round(minutes)));
    const totalMs = clamped * 60 * 1000;
    setState((prev) => {
      if (prev.status !== 'idle') return prev;
      return {
        ...prev,
        mode: 'countdown',
        totalMs,
        remainingMs: totalMs,
        elapsedMs: 0,
      };
    });
  }, []);

  const start = useCallback(
    (minutes: number, label?: string, kind: PomodoroKind = 'work') => {
      const clampedMin = Math.max(1 / 6, Math.min(180, minutes));
      const totalMs = Math.max(10_000, Math.round(clampedMin * 60 * 1000));
      const nextLabel = normalizeLabel(label, latestLabel.current);
      latestLabel.current = nextLabel;
      saveStoredLabel(nextLabel);
      activeKind.current = kind;
      schedule({ mode: 'countdown', deadlineAt: Date.now() + totalMs, totalMs });
      setState((prev) => ({
        ...prev,
        status: 'running',
        mode: 'countdown',
        label: nextLabel,
        totalMs,
        remainingMs: totalMs,
        elapsedMs: 0,
        needsAttention: false,
      }));
    },
    [schedule],
  );

  const startStopwatch = useCallback(
    (label?: string) => {
      const nextLabel = normalizeLabel(label, latestLabel.current);
      latestLabel.current = nextLabel;
      saveStoredLabel(nextLabel);
      activeKind.current = 'work';
      schedule({ mode: 'stopwatch', originAt: Date.now() });
      setState((prev) => ({
        ...prev,
        status: 'running',
        mode: 'stopwatch',
        label: nextLabel,
        remainingMs: 0,
        elapsedMs: 0,
        needsAttention: false,
      }));
    },
    [schedule],
  );

  const togglePause = useCallback(() => {
    const current = activeTimer.current;
    if (state.status === 'running' && current) {
      if (current.mode === 'countdown') {
        const left = current.deadlineAt - Date.now();
        if (left <= 0) return;
        schedule(null);
        setState((prev) => ({
          ...prev,
          status: 'paused',
          remainingMs: left,
          elapsedMs: Math.max(0, prev.totalMs - left),
        }));
      } else {
        const elapsed = Math.max(0, Date.now() - current.originAt);
        schedule(null);
        setState((prev) => ({
          ...prev,
          status: 'paused',
          elapsedMs: elapsed,
        }));
      }
    } else if (state.status === 'paused' && !current) {
      if (state.mode === 'countdown' && state.remainingMs > 0) {
        schedule({ mode: 'countdown', deadlineAt: Date.now() + state.remainingMs, totalMs: state.totalMs });
        setState((prev) => ({ ...prev, status: 'running' }));
      } else if (state.mode === 'stopwatch') {
        schedule({ mode: 'stopwatch', originAt: Date.now() - state.elapsedMs });
        setState((prev) => ({ ...prev, status: 'running' }));
      }
    }
  }, [state.status, state.mode, state.remainingMs, state.totalMs, state.elapsedMs, schedule]);

  const finishSession = useCallback(() => {
    const current = activeTimer.current;
    let finalElapsed = state.elapsedMs;
    if (current) {
      if (current.mode === 'stopwatch') {
        finalElapsed = Math.max(0, Date.now() - current.originAt);
      } else {
        finalElapsed = Math.max(0, current.totalMs - Math.max(0, current.deadlineAt - Date.now()));
      }
    }
    const wasActive = current !== null || state.status === 'paused';
    schedule(null);
    if (wasActive && activeKind.current === 'work' && finalElapsed >= 60_000) {
      appendSession(state.mode, finalElapsed);
    }
    setState((prev) => ({
      ...prev,
      status: 'idle',
      remainingMs: prev.totalMs,
      elapsedMs: 0,
      needsAttention: false,
    }));
  }, [state.status, state.mode, state.elapsedMs, schedule, appendSession]);

  const reset = useCallback(() => {
    schedule(null);
    setState((prev) => ({
      ...prev,
      status: 'idle',
      remainingMs: prev.totalMs,
      elapsedMs: 0,
      needsAttention: false,
    }));
  }, [schedule]);

  return {
    ...state,
    kind: activeKind.current,
    start,
    startStopwatch,
    setLabel,
    setPresetMinutes,
    togglePause,
    finishSession,
    reset,
    dismiss: reset,
  };
}
