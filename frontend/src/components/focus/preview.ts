/**
 * URL-driven preview harness for the Focus page.
 *
 *   ?focusPreview=orbit|sea|eclipse    pick the scene (aliases: a/1 → sea, b/2 → eclipse;
 *                                also deep-links to the Focus page;
 *                                any other value keeps the stored scene)
 *   &focusState=idle|running|paused|finished
 *   &focusProgress=0..1          countdown progress (stopwatch: fraction of an hour)
 *   &focusHours=2.5              stopwatch elapsed hours (overrides focusProgress)
 *   &focusMode=countdown|stopwatch
 *   &focusMin=25                 preset minutes (1–180)
 *   &focusSessions=3             today's completed rounds (0–24)
 *   &focusLabel=编码
 *   &focusUi=0                   hide all overlay UI (clean scene capture)
 *   &focusFreeze=1               preview timer does not advance
 *
 * Without `focusState`, the real pomodoro is used untouched.
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import { labelKind, workPresetFor, type PomodoroKind, type WorkPreset } from '../../hooks/focusJournal';
import type {
  FocusSessionRecord,
  PomodoroMode,
  PomodoroStatus,
  UsePomodoroResult,
} from '../../hooks/usePomodoro';
import type { FocusSceneId } from './types';

export interface FocusPreviewParams {
  scene: FocusSceneId | null;
  state: PomodoroStatus | null;
  progress: number;
  hours: number | null;
  mode: PomodoroMode;
  minutes: number;
  sessions: number;
  label: string | null;
  ui: boolean;
  freeze: boolean;
}

const STATES: PomodoroStatus[] = ['idle', 'running', 'paused', 'finished'];
const SCENE_ALIASES: Record<string, FocusSceneId> = {
  orbit: 'orbit',
  sea: 'sea',
  a: 'sea',
  '1': 'sea',
  eclipse: 'eclipse',
  b: 'eclipse',
  '2': 'eclipse',
  sanctum: 'eclipse',
};

let cached: FocusPreviewParams | null | undefined;

export function readFocusPreview(): FocusPreviewParams | null {
  if (cached !== undefined) return cached;
  if (typeof window === 'undefined') return null;
  const q = new URLSearchParams(window.location.search);
  const sceneRaw = q.get('focusPreview');
  const stateRaw = q.get('focusState');
  if (sceneRaw === null && stateRaw === null) {
    cached = null;
    return cached;
  }
  const state = STATES.includes(stateRaw as PomodoroStatus) ? (stateRaw as PomodoroStatus) : null;
  const num = (k: string, d: number) => {
    const v = Number(q.get(k));
    return Number.isFinite(v) && q.get(k) !== null ? v : d;
  };
  const hoursRaw = q.get('focusHours');
  cached = {
    scene: sceneRaw ? SCENE_ALIASES[sceneRaw.toLowerCase()] ?? null : null,
    state,
    progress: Math.min(1, Math.max(0, num('focusProgress', 0.42))),
    hours: hoursRaw !== null && Number.isFinite(Number(hoursRaw)) ? Math.min(48, Math.max(0, Number(hoursRaw))) : null,
    mode: q.get('focusMode') === 'stopwatch' ? 'stopwatch' : 'countdown',
    minutes: Math.min(180, Math.max(1, Math.round(num('focusMin', 25)))),
    sessions: Math.min(24, Math.max(0, Math.round(num('focusSessions', 3)))),
    label: q.get('focusLabel'),
    ui: q.get('focusUi') !== '0',
    freeze: q.get('focusFreeze') === '1',
  };
  return cached;
}

function fakeSessions(n: number, label: string): FocusSessionRecord[] {
  const now = Date.now();
  return Array.from({ length: n }, (_, i) => ({
    id: `preview-${i}`,
    label,
    mode: 'countdown' as const,
    durationMs: 25 * 60_000,
    endedAt: now - (n - i) * 40 * 60_000,
  }));
}

interface MockState extends WorkPreset {
  status: PomodoroStatus;
  kind: PomodoroKind;
  returnTo?: WorkPreset;
  elapsedMs: number;
  sessions: FocusSessionRecord[];
}

/** Returns the real pomodoro unless the URL asks for a simulated state. */
export function usePreviewPomodoro(real: UsePomodoroResult): UsePomodoroResult {
  const params = useMemo(readFocusPreview, []);
  const active = Boolean(params?.state);
  const [mock, setMock] = useState<MockState>(() => {
    const P = params;
    const label = P?.label || real.label || '专注';
    const totalMs = (P?.minutes ?? 25) * 60_000;
    const status = P?.state ?? 'idle';
    const mode = P?.mode ?? 'countdown';
    const elapsedMs =
      status === 'idle'
        ? 0
        : status === 'finished'
          ? totalMs
          : mode === 'stopwatch'
            ? Math.round((P?.hours ?? P?.progress ?? 0.4) * 3_600_000)
            : Math.round((P?.progress ?? 0.4) * totalMs);
    return { status, mode, label, kind: labelKind(label), totalMs, elapsedMs, sessions: fakeSessions(P?.sessions ?? 3, label) };
  });
  const last = useRef(0);
  const frozen = Boolean(params?.freeze);

  useEffect(() => {
    if (!active || frozen || mock.status !== 'running') return;
    last.current = Date.now();
    const id = window.setInterval(() => {
      const now = Date.now();
      const d = now - last.current;
      last.current = now;
      setMock((m) => {
        if (m.status !== 'running') return m;
        const el = m.elapsedMs + d;
        if (m.mode === 'countdown' && el >= m.totalMs) {
          return { ...m, status: 'finished', elapsedMs: m.totalMs,
            sessions: m.kind === 'work' ? [...m.sessions, ...fakeSessions(1, m.label)] : m.sessions };
        }
        return { ...m, elapsedMs: el };
      });
    }, 250);
    return () => window.clearInterval(id);
  }, [active, frozen, mock.status]);

  if (!active) return real;

  const remainingMs = mock.mode === 'countdown' ? Math.max(0, mock.totalMs - mock.elapsedMs) : 0;
  const idle = (m: MockState): MockState => ({
    ...workPresetFor(m), status: 'idle', kind: 'work', elapsedMs: 0, sessions: m.sessions,
  });
  const toIdle = () => setMock(idle);
  const begin = (mode: PomodoroMode, totalMs: number, label = mock.label, kind = labelKind(label)) =>
    setMock(m => ({ ...m, mode, totalMs, label, kind, status: 'running', elapsedMs: 0,
      returnTo: kind === 'break' ? workPresetFor(m) : undefined }));
  return {
    status: mock.status,
    breakMinutes: real.breakMinutes,
    setBreakMinutes: real.setBreakMinutes,
    mode: mock.mode,
    kind: mock.kind,
    returnTo: mock.returnTo,
    label: mock.label,
    totalMs: mock.totalMs,
    remainingMs,
    elapsedMs: mock.elapsedMs,
    needsAttention: mock.status === 'finished',
    todaySessions: mock.sessions,
    start: (minutes, label, kind) => begin('countdown', Math.round(Math.max(1 / 6, Math.min(180, minutes)) * 60_000), label, kind),
    startStopwatch: (label, kind) => begin('stopwatch', workPresetFor(mock).totalMs, label, kind),
    resumeWork: () => setMock(m => m.kind === 'work' && (m.status === 'running' || m.status === 'paused')
      ? m : { ...idle(m), status: 'running' }),
    setMode: mode => setMock(m => ({ ...m, mode })),
    setLabel: label => setMock(m => {
      const kind = m.status === 'idle' ? labelKind(label) : m.kind;
      return { ...m, kind, label: label.trim().slice(0, 16) || m.label, returnTo: kind === 'break' ? workPresetFor(m) : undefined };
    }),
    setPresetMinutes: (minutes) =>
      setMock((m) => (m.status === 'idle' ? { ...m, mode: 'countdown', totalMs: Math.max(1, Math.min(180, Math.round(minutes))) * 60_000 } : m)),
    extend: () => setMock((m) => ({ ...m, totalMs: Math.min(m.totalMs + 300_000, 180 * 60_000) })),
    togglePause: () =>
      setMock((m) => (m.status === 'running' ? { ...m, status: 'paused' } : m.status === 'paused' ? { ...m, status: 'running' } : m)),
    finishSession: () =>
      setMock((m) => ({
        ...idle(m),
        sessions: m.kind === 'work' && m.elapsedMs >= 60_000 ? [...m.sessions, ...fakeSessions(1, m.label)] : m.sessions,
      })),
    reset: toIdle,
    dismiss: toIdle,
  };
}
