import type { FocusSessionRecord } from '../../hooks/usePomodoro';
import { bandTone, clamp, hash, mineralFor, rgba, rng, type Mineral } from './minerals';

export interface Stratum {
  id: string;
  mineral: Mineral;
  top: Float32Array;
  bottom: Float32Array;
  label: string;
  minutes: number;
  thick: number;
}

export interface StrataModel {
  cols: number;
  step: number;
  bedrock: Float32Array;
  surface: Float32Array;
  strata: Stratum[];
  totalMinutes: number;
}

/** Smooth organic undulation in [-amp, amp]: three incommensurate sines, seeded per layer. */
export function wave(cols: number, step: number, seed: number, amp: number, w: number): Float32Array {
  const r = rng(seed);
  const T = Math.PI * 2;
  const f1 = ((0.5 + r() * 0.8) * T) / w;
  const f2 = ((1.6 + r() * 1.8) * T) / w;
  const f3 = ((4 + r() * 5) * T) / w;
  const p1 = r() * T, p2 = r() * T, p3 = r() * T;
  const out = new Float32Array(cols);
  for (let i = 0; i < cols; i++) {
    const x = i * step;
    out[i] = amp * (0.55 * Math.sin(x * f1 + p1) + 0.3 * Math.sin(x * f2 + p2) + 0.15 * Math.sin(x * f3 + p3));
  }
  return out;
}

export function buildStrata(
  sessions: readonly FocusSessionRecord[],
  cols: number,
  step: number,
  w: number,
  groundBase: number,
  cap: number,
): StrataModel {
  const bedrock = new Float32Array(cols);
  const bw = wave(cols, step, 7, 5, w);
  for (let i = 0; i < cols; i++) bedrock[i] = groundBase + bw[i];

  const raw = sessions.map((s) => 3 + Math.sqrt(Math.max(1, s.durationMs / 60_000)) * 2.6);
  const sum = raw.reduce((a, b) => a + b, 0);
  const k = sum > cap ? cap / sum : 1;

  let below = bedrock;
  let totalMinutes = 0;
  const strata: Stratum[] = sessions.map((s, idx) => {
    const thick = Math.max(1.6, raw[idx] * k);
    const seed = hash(s.id || String(idx));
    const n = wave(cols, step, seed, 1, w);
    const pinch = wave(cols, step, seed ^ 0x9e3779b9, 1, w);
    const top = new Float32Array(cols);
    for (let i = 0; i < cols; i++) {
      const t = thick * (1 + 0.36 * n[i]) * (0.78 + 0.22 * pinch[i]);
      top[i] = below[i] - Math.max(0.9, t);
    }
    const minutes = Math.max(1, Math.round(s.durationMs / 60_000));
    totalMinutes += minutes;
    const layer: Stratum = { id: s.id, mineral: mineralFor(s.label, s.mode), top, bottom: below, label: s.label || '专注', minutes, thick };
    below = top;
    return layer;
  });

  return { cols, step, bedrock, surface: below, strata, totalMinutes };
}

/** Paint today's cross-section once into an offscreen canvas: obsidian bedrock + painterly agate bands. */
export function renderStrata(model: StrataModel, w: number, h: number, dpr: number, eco: boolean): HTMLCanvasElement {
  const cv = document.createElement('canvas');
  cv.width = Math.max(1, Math.ceil(w * dpr));
  cv.height = Math.max(1, Math.ceil(h * dpr));
  const g = cv.getContext('2d');
  if (!g) return cv;
  g.scale(dpr, dpr);
  const { cols, step } = model;
  const r = rng(11);

  const trace = (top: Float32Array, bottom: Float32Array | null) => {
    g.beginPath();
    g.moveTo(0, top[0]);
    for (let i = 1; i < cols; i++) g.lineTo(i * step, top[i]);
    if (bottom) {
      for (let i = cols - 1; i >= 0; i--) g.lineTo(i * step, bottom[i]);
    } else {
      g.lineTo((cols - 1) * step, h);
      g.lineTo(0, h);
    }
    g.closePath();
  };
  const line = (ys: Float32Array, off = 0, jitter: Float32Array | null = null) => {
    g.beginPath();
    g.moveTo(0, ys[0] + off + (jitter ? jitter[0] : 0));
    for (let i = 1; i < cols; i++) g.lineTo(i * step, ys[i] + off + (jitter ? jitter[i] : 0));
  };
  const minOf = (a: Float32Array) => a.reduce((m, v) => (v < m ? v : m), Infinity);
  const maxOf = (a: Float32Array) => a.reduce((m, v) => (v > m ? v : m), -Infinity);

  /* Bedrock — deep obsidian with faint silver veins and dust. */
  const bTop = minOf(model.bedrock);
  trace(model.bedrock, null);
  const bg = g.createLinearGradient(0, bTop, 0, h);
  bg.addColorStop(0, 'rgba(46,48,62,0.96)');
  bg.addColorStop(0.07, 'rgba(24,25,33,0.98)');
  bg.addColorStop(0.5, 'rgba(13,14,19,1)');
  bg.addColorStop(1, 'rgba(7,8,11,1)');
  g.fillStyle = bg;
  g.fill();
  g.save();
  g.clip();
  const depth = Math.max(10, h - bTop);
  for (let v = 0; v < 6; v++) {
    line(model.bedrock, 5 + (v * depth) / 6.5, wave(cols, step, 100 + v, 3, w));
    g.strokeStyle = `rgba(176,186,214,${(0.05 - v * 0.006).toFixed(3)})`;
    g.lineWidth = 0.6 + r() * 0.6;
    g.stroke();
  }
  const dust = Math.round((w * depth) / (eco ? 420 : 200));
  for (let i = 0; i < dust; i++) {
    const x = r() * w;
    const y = model.bedrock[Math.min(cols - 1, Math.round(x / step))] + r() * depth;
    g.fillStyle = `rgba(220,226,240,${(0.02 + r() * 0.06).toFixed(3)})`;
    const s = 0.5 + r() * 0.9;
    g.fillRect(x, y, s, s);
  }
  g.restore();

  /* Today's strata — each a backlit agate band. */
  model.strata.forEach((s, idx) => {
    const tone = bandTone(s.mineral, idx % 2);
    const t0 = minOf(s.top);
    const b1 = maxOf(s.bottom);
    trace(s.top, s.bottom);
    const fg = g.createLinearGradient(0, t0, 0, b1);
    fg.addColorStop(0, rgba(tone.top, 0.97));
    fg.addColorStop(0.38, rgba(tone.body, 0.97));
    fg.addColorStop(1, rgba(tone.foot, 0.98));
    g.fillStyle = fg;
    g.fill();
    g.save();
    g.clip();
    const veins = clamp(Math.floor(s.thick / 4), 1, 5);
    for (let v = 0; v < veins; v++) {
      const f = (v + 0.5) / veins;
      const jit = wave(cols, step, hash(s.id) + v * 31, 0.9, w);
      g.beginPath();
      for (let i = 0; i < cols; i++) {
        const y = s.top[i] * (1 - f) + s.bottom[i] * f + jit[i];
        if (i === 0) g.moveTo(0, y);
        else g.lineTo(i * step, y);
      }
      g.strokeStyle = rgba(tone.vein, 0.07 + r() * 0.12);
      g.lineWidth = 0.5 + r() * 0.9;
      g.stroke();
    }
    const grains = Math.round((s.thick * w) / (eco ? 90 : 42));
    for (let i = 0; i < grains; i++) {
      const x = r() * w;
      const c = Math.min(cols - 1, Math.round(x / step));
      const y = s.top[c] + r() * (s.bottom[c] - s.top[c]);
      const bright = r() < 0.55;
      g.fillStyle = bright ? rgba(tone.vein, 0.05 + r() * 0.2) : rgba(tone.foot, 0.25 + r() * 0.3);
      const sz = 0.5 + r() * 1.1;
      g.fillRect(x, y, sz, sz);
    }
    g.restore();
    line(s.top);
    g.strokeStyle = rgba(tone.vein, 0.42);
    g.lineWidth = 0.9;
    g.stroke();
    g.globalCompositeOperation = 'lighter';
    g.strokeStyle = rgba(s.mineral.glow, 0.05);
    g.lineWidth = 5;
    g.stroke();
    g.globalCompositeOperation = 'source-over';
  });

  /* Depth: deeper earth sinks into darkness; edges dissolve into the chamber. */
  g.globalCompositeOperation = 'source-atop';
  const sTop = minOf(model.surface);
  const dg = g.createLinearGradient(0, sTop, 0, h);
  dg.addColorStop(0, 'rgba(7,8,11,0)');
  dg.addColorStop(1, 'rgba(7,8,11,0.6)');
  g.fillStyle = dg;
  g.fillRect(0, sTop - 10, w, h - sTop + 10);
  const sg = g.createLinearGradient(0, 0, w, 0);
  sg.addColorStop(0, 'rgba(7,8,11,0.88)');
  sg.addColorStop(0.16, 'rgba(7,8,11,0)');
  sg.addColorStop(0.84, 'rgba(7,8,11,0)');
  sg.addColorStop(1, 'rgba(7,8,11,0.88)');
  g.fillStyle = sg;
  g.fillRect(0, sTop - 10, w, h - sTop + 10);
  g.globalCompositeOperation = 'source-over';
  return cv;
}
