export type PomodoroKind = 'work' | 'break';
export type PomodoroMode = 'countdown' | 'stopwatch';
export type PomodoroStatus = 'idle' | 'running' | 'paused' | 'finished';

export interface WorkPreset {
  label: string;
  mode: PomodoroMode;
  totalMs: number;
}

export interface FocusSessionRecord {
  id: string;
  label: string;
  mode: PomodoroMode;
  durationMs: number;
  endedAt: number;
}

export interface FocusTimer extends WorkPreset {
  id: string;
  kind: PomodoroKind;
  status: PomodoroStatus;
  returnTo?: WorkPreset;
  // Only time accumulated before the latest start/resume. No writes on ticks.
  elapsedMs: number;
  startedAt: number;
  demo: boolean;
}

export interface FocusJournal {
  timer: FocusTimer;
  date: string;
  sessions: FocusSessionRecord[];
  pending: FocusSessionRecord[];
}

export const JOURNAL_KEY = 'airdesk:focus_strata:v1';
const LEGACY_LABEL_KEY = 'airdesk:focus_label:v1';

export function localDateKey(now: number): string {
  const d = new Date(now);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function normalizeLabel(label: string | undefined, fallback = '专注'): string {
  return Array.from((label ?? '').trim()).slice(0, 16).join('') || fallback;
}

export function labelKind(label: string): PomodoroKind {
  return label === '休息' || label === '短暂休息' ? 'break' : 'work';
}

// A break borrows the timer, not the identity or elapsed time of the work session.
export function workPresetFor(timer: WorkPreset & { kind: PomodoroKind; returnTo?: WorkPreset }): WorkPreset {
  const prior = timer.kind === 'work' ? timer : timer.returnTo;
  if (!prior || typeof prior.label !== 'string' || !prior.label.trim()
      || (prior.mode !== 'countdown' && prior.mode !== 'stopwatch')
      || !Number.isSafeInteger(prior.totalMs) || prior.totalMs <= 0 || prior.totalMs > 180 * 60_000) {
    return { label: '专注', mode: 'countdown', totalMs: 25 * 60_000 };
  }
  return { label: prior.label, mode: prior.mode, totalMs: prior.totalMs };
}

export function idleTimer(timer: FocusTimer): FocusTimer {
  return {
    ...workPresetFor(timer), kind: 'work', status: 'idle',
    id: '', elapsedMs: 0, startedAt: 0, demo: false,
  };
}

function validRecord(r: FocusSessionRecord): boolean {
  return Boolean(r && typeof r.id === 'string' && r.id.length > 0 && r.id.length <= 96
    && typeof r.label === 'string' && Number.isSafeInteger(r.durationMs) && r.durationMs > 0
    && Number.isSafeInteger(r.endedAt) && r.endedAt > 0);
}

function validTimer(t: FocusTimer): boolean {
  return Boolean(t && typeof t.id === 'string' && typeof t.label === 'string'
    && (t.kind === 'work' || t.kind === 'break') && (t.mode === 'countdown' || t.mode === 'stopwatch')
    && ['idle', 'running', 'paused', 'finished'].includes(t.status)
    && Number.isSafeInteger(t.totalMs) && t.totalMs > 0 && Number.isSafeInteger(t.elapsedMs) && t.elapsedMs >= 0
    && Number.isSafeInteger(t.startedAt) && (t.status === 'idle' || (t.id && t.startedAt > 0)));
}

export function readJournal(storageKey = JOURNAL_KEY): FocusJournal {
  const date = localDateKey(Date.now());
  let saved: Partial<FocusJournal> = {};
  let label = '专注';
  try {
    if (storageKey === JOURNAL_KEY) label = normalizeLabel(localStorage.getItem(LEGACY_LABEL_KEY) ?? '');
    saved = JSON.parse(localStorage.getItem(storageKey) ?? '{}') ?? {};
  } catch { /* Local storage may be unavailable in a private WebView. */ }
  return {
    date,
    timer: saved.timer && validTimer(saved.timer) ? saved.timer : {
      id: '', label, kind: labelKind(label), mode: 'countdown', status: 'idle',
      totalMs: 25 * 60_000, elapsedMs: 0, startedAt: 0, demo: false,
    },
    // Original v1 sessions were already sent. Only explicit pending records can be replayed.
    sessions: Array.isArray(saved.sessions)
      ? saved.sessions.filter(r => validRecord(r) && localDateKey(r.endedAt) === date) : [],
    pending: Array.isArray(saved.pending) ? saved.pending.filter(validRecord) : [],
  };
}

export function elapsedAt(timer: FocusTimer, now: number): number {
  const elapsed = timer.elapsedMs + (timer.status === 'running' ? Math.max(0, now - timer.startedAt) : 0);
  return timer.mode === 'countdown' ? Math.min(elapsed, timer.totalMs) : elapsed;
}

/** Extend the same session, including its original start and any pauses. */
export function extendCountdown(journal: FocusJournal, now: number): FocusJournal {
  const { timer } = journal;
  if (timer.mode !== 'countdown' || (timer.status !== 'running' && timer.status !== 'paused')) return journal;
  if (timer.status === 'running' && elapsedAt(timer, now) >= timer.totalMs) return settle(journal, now);
  if (timer.totalMs > 175 * 60_000) return journal;
  return { ...journal, timer: { ...timer, totalMs: timer.totalMs + 5 * 60_000 } };
}

export function settle(journal: FocusJournal, now: number): FocusJournal {
  const { timer, pending } = journal;
  const date = localDateKey(now);
  const sessions = date === journal.date ? journal.sessions : [];
  const durationMs = elapsedAt(timer, now);
  const expired = timer.status === 'running' && timer.mode === 'countdown' && durationMs >= timer.totalMs;
  const endedAt = expired ? timer.startedAt + timer.totalMs - timer.elapsedMs : now;
  const next: FocusTimer = expired
    ? { ...timer, status: 'finished', elapsedMs: timer.totalMs }
    : idleTimer(timer);
  const record = { id: timer.id, label: timer.label, mode: timer.mode, durationMs, endedAt };
  const count = (timer.status === 'running' || timer.status === 'paused')
    && timer.kind === 'work' && (expired || durationMs >= 60_000);
  return {
    timer: next,
    date,
    sessions: count && !timer.demo && localDateKey(endedAt) === date ? [...sessions, record] : sessions,
    pending: count && !timer.demo ? [...pending, record] : pending,
  };
}
