import assert from 'node:assert/strict';
import test from 'node:test';
import { elapsedAt, extendCountdown, idleTimer, JOURNAL_KEY, localDateKey, readJournal, settle, workPresetFor } from '../src/hooks/focusJournal.ts';

const start = new Date(2026, 3, 10, 23, 30).getTime();
function journal(timer = {}) {
  return {
    date: localDateKey(start), sessions: [], pending: [],
    timer: {
      id: 'one', label: '学习', kind: 'work', mode: 'countdown', status: 'running', demo: false,
      startedAt: start, totalMs: 25 * 60_000, elapsedMs: 0, ...timer,
    },
  };
}

test('opening a suspended countdown tomorrow queues it for the actual end date, once', () => {
  const tomorrow = start + 40 * 60_000;
  const result = settle(journal({ elapsedMs: 5 * 60_000 }), tomorrow);
  assert.equal(result.timer.status, 'finished');
  assert.equal(result.sessions.length, 0);
  assert.equal(result.pending[0].endedAt, start + 20 * 60_000);
  assert.equal(result.pending[0].durationMs, 25 * 60_000);
  assert.deepEqual(settle(result, tomorrow).pending, result.pending);
});

test('a paused timer excludes time away, and manual finish counts only full first minutes', () => {
  const now = start + 300_000;
  const paused = journal({ status: 'paused', elapsedMs: 76_432 });
  assert.equal(elapsedAt(paused.timer, now), 76_432);
  assert.equal(settle(paused, now).pending[0].durationMs, 76_432);
  assert.equal(settle(journal(), start + 59_999).sessions.length, 0);
  assert.equal(settle(journal(), start + 60_000).sessions.length, 1);
  assert.equal(settle(journal({ mode: 'stopwatch' }), start + 18_000_000).pending[0].durationMs, 18_000_000);
});

test('renamed breaks and simulated timers never enter real statistics', () => {
  for (const timer of [{ kind: 'break', label: '喝水' }, { demo: true }]) {
    const result = settle(journal(timer), start + 25 * 60_000);
    assert.equal(result.timer.status, 'finished');
    assert.equal(result.sessions.length, 0);
    assert.equal(result.pending.length, 0);
  }
});

test('finishing or dismissing a break restores the previous task without replaying its time or id', () => {
  for (const mode of ['countdown', 'stopwatch']) {
    const work = journal({ mode, label: '阅读', totalMs: 45 * 60_000 });
    const result = settle(work, start + 65_000);
    const rest = journal({ id: 'rest', kind: 'break', label: '喝水', totalMs: 300_000,
      startedAt: start + 65_000, returnTo: workPresetFor(result.timer) });
    rest.pending = result.pending;
    const early = settle(rest, start + 150_000);
    const done = settle(rest, start + 365_000);
    assert.equal(done.timer.status, 'finished');
    assert.equal(early.timer.status, 'idle');
    assert.deepEqual(idleTimer(done.timer), early.timer);
    assert.equal(early.timer.kind, 'work');
    assert.equal(early.timer.label, '阅读');
    assert.equal(early.timer.mode, mode);
    assert.equal(early.timer.totalMs, 45 * 60_000);
    assert.equal(early.timer.elapsedMs, 0);
    assert.equal(early.timer.id, '');
    assert.deepEqual(done.pending, result.pending);
    assert.deepEqual(early.pending, result.pending);
  }
});

test('a legacy break with no previous task goes back to a usable work timer', () => {
  const next = idleTimer(journal({ kind: 'break', label: '短暂休息', totalMs: 300_000 }).timer);
  assert.equal(next.kind, 'work');
  assert.equal(next.totalMs, 25 * 60_000);
  assert.equal(next.label, '专注');
});

test('adding time preserves one running or paused session and cannot reopen a finished round', () => {
  const now = start + 12 * 60_000;
  const extended = extendCountdown(journal(), now);
  assert.equal(extended.timer.totalMs, 30 * 60_000);
  assert.equal(elapsedAt(extended.timer, now), 12 * 60_000);
  const end = start + 30 * 60_000;
  const done = extendCountdown(extended, end + 1);
  assert.equal(done.timer.status, 'finished');
  assert.deepEqual(done.pending, [{ id: 'one', label: '学习', mode: 'countdown', durationMs: 30 * 60_000, endedAt: end }]);
  assert.equal(done.date, localDateKey(end));
  assert.deepEqual(done.sessions, done.pending);
  assert.equal(extendCountdown(done, end + 2), done);
  const paused = extendCountdown(journal({ status: 'paused', elapsedMs: 42_000 }), now);
  assert.equal(paused.timer.status, 'paused');
  assert.equal(elapsedAt(paused.timer, end), 42_000);
  assert.equal(paused.timer.totalMs, 30 * 60_000);
  for (const unchanged of [journal({ mode: 'stopwatch' }), journal({ totalMs: 178 * 60_000 })]) {
    assert.equal(extendCountdown(unchanged, now), unchanged);
  }
});

test('v1 sessions above 24 remain visible but are not replayed; pending survives midnight', () => {
  const sessions = Array.from({ length: 26 }, (_, i) => ({
    id: `old-${i}`, label: '学习', mode: 'stopwatch', durationMs: 60_000, endedAt: Date.now(),
  }));
  const stored = { sessions };
  const previous = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: {
    getItem: key => key === JOURNAL_KEY ? JSON.stringify(stored) : '编码',
  } });
  try {
    const legacy = readJournal();
    assert.equal(legacy.timer.label, '编码');
    assert.equal(legacy.sessions.length, 26);
    assert.deepEqual(legacy.pending, []);
    stored.pending = [{ ...sessions[0], endedAt: Date.now() - 48 * 3600_000 }];
    stored.timer = journal({ status: 'paused', elapsedMs: 63_000 }).timer;
    const restored = readJournal();
    assert.deepEqual(restored.pending, stored.pending);
    assert.deepEqual(restored.timer, stored.timer);
  } finally {
    if (previous) Object.defineProperty(globalThis, 'localStorage', previous);
    else delete globalThis.localStorage;
  }
});
