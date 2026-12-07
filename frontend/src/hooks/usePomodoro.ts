import { useCallback, useEffect, useState } from 'react';

export type PomodoroStatus = 'idle' | 'running' | 'paused' | 'finished';

export interface PomodoroState {
  status: PomodoroStatus;
  label: string;
  totalMs: number;
  remainingMs: number;
  needsAttention: boolean;
}

export interface UsePomodoroResult extends PomodoroState {
  start: (minutes: number, label?: string) => void;
  togglePause: () => void;
  reset: () => void;
  dismiss: () => void;
}

const INITIAL: PomodoroState = {
  status: 'idle',
  label: '专注',
  totalMs: 25 * 60 * 1000,
  remainingMs: 25 * 60 * 1000,
  needsAttention: false,
};

export function usePomodoro(): UsePomodoroResult {
  const [state, setState] = useState<PomodoroState>(INITIAL);
  const [endAt, setEndAt] = useState<number | null>(null);

  useEffect(() => {
    if (state.status !== 'running' || endAt === null) return;
    const tick = () => {
      const left = endAt - Date.now();
      if (left <= 0) {
        setEndAt(null);
        setState((prev) => ({
          ...prev,
          status: 'finished',
          remainingMs: 0,
          needsAttention: true,
        }));
      } else {
        setState((prev) => ({ ...prev, remainingMs: left }));
      }
    };
    tick();
    const id = window.setInterval(tick, 250);
    return () => window.clearInterval(id);
  }, [state.status, endAt]);

  const start = useCallback((minutes: number, label = '专注') => {
    const totalMs = Math.max(10_000, Math.round(minutes * 60 * 1000));
    setEndAt(Date.now() + totalMs);
    setState({
      status: 'running',
      label,
      totalMs,
      remainingMs: totalMs,
      needsAttention: false,
    });
  }, []);

  const togglePause = useCallback(() => {
    setState((prev) => {
      if (prev.status === 'running') {
        const left = endAt !== null ? Math.max(0, endAt - Date.now()) : prev.remainingMs;
        setEndAt(null);
        return { ...prev, status: 'paused', remainingMs: left };
      }
      if (prev.status === 'paused' && prev.remainingMs > 0) {
        setEndAt(Date.now() + prev.remainingMs);
        return { ...prev, status: 'running' };
      }
      return prev;
    });
  }, [endAt]);

  const reset = useCallback(() => {
    setEndAt(null);
    setState(INITIAL);
  }, []);

  const dismiss = useCallback(() => {
    setEndAt(null);
    setState(INITIAL);
  }, []);

  return {
    ...state,
    start,
    togglePause,
    reset,
    dismiss,
  };
}
