import assert from 'node:assert/strict';
import test from 'node:test';
import { hasRecentTrace, loadSignals, probeTime, SystemHistory } from '../src/hooks/systemHistory.ts';

const normal = { cpuPercent: 24, ramPercent: 41, gpuAvailable: true, gpuPercent: 28, gpuTempC: 54, vramTotalGb: 20, vramUsedGb: 4 };
function sample(history, from, to, system = normal) {
  for (let t = from; t <= to; t++) history.record(system, t * 1000, false);
}

test('fresh traces need continuous samples, even after a brief reconnect', () => {
  const history = new SystemHistory();
  sample(history, 0, 15);
  assert.equal(hasRecentTrace(history.read(), 'CPU'), true);
  history.disconnect();
  sample(history, 16, 30);
  assert.equal(hasRecentTrace(history.read(), 'CPU'), false);
  sample(history, 31, 31);
  assert.equal(hasRecentTrace(history.read(), 'CPU'), true);
  sample(history, 40, 41);
  assert.equal(hasRecentTrace(history.read(), 'CPU'), false);
});

test('scrubbing snaps to one real frame without inventing readings in blank time', () => {
  const history = new SystemHistory();
  assert.equal(probeTime(history.read(), 0), null);
  sample(history, 4, 6);
  sample(history, 18, 19);
  const frames = history.read();
  const probe = at => frames.find(frame => frame.at === probeTime(frames, at))?.at;
  assert.equal(probe(1000), undefined);
  assert.equal(probe(4590), 5000);
  assert.equal(probe(6200), 6000);
  assert.equal(probe(13000), undefined);
  assert.equal(probe(17800), 18000);
  assert.equal(probe(19000), 19000);
  history.disconnect();
  sample(history, 21, 23);
  assert.equal(probeTime(history.read(), 20000), 20000);
});

test('an unavailable GPU can leave stale values but must not trigger alerts or join traces', () => {
  const history = new SystemHistory();
  const missing = { ...normal, gpuAvailable: false, gpuTempC: 82, vramUsedGb: 19 };
  sample(history, 0, 18);
  sample(history, 19, 19, missing);
  sample(history, 20, 21);
  assert.equal(loadSignals(missing).high, false);
  assert.equal(hasRecentTrace(history.read(), 'RAM'), true);
  assert.equal(hasRecentTrace(history.read(), 'GPU'), false);
  sample(history, 22, 35);
  assert.equal(hasRecentTrace(history.read(), 'GPU'), true);
});

test('high-load display uses real temperature and capacity boundaries', () => {
  const check = metrics => loadSignals({ ...normal, ...metrics }).high;
  assert.equal(check({ cpuPercent: 79, gpuTempC: 71, vramUsedGb: 16.9 }), false);
  assert.equal(check({ cpuPercent: 80 }), true);
  assert.equal(check({ gpuTempC: 72 }), true);
  assert.equal(check({ vramUsedGb: 17 }), true);
  assert.equal(check({ vramTotalGb: 0 }), false);
});

test('history expires after one minute and never mixes demo or clock-reset samples', () => {
  const history = new SystemHistory();
  sample(history, 0, 75);
  assert.equal(history.read()[0].at, 15000);
  history.record(normal, 76000, true);
  assert.equal(history.read().length, 1);
  history.record(normal, 77000, true);
  history.record(normal, 5000, true);
  assert.deepEqual(history.read().map(p => p.at), [5000]);
});
