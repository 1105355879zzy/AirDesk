/**
 * 日蚀巨塔 — shared helpers: seeded RNG, limited palette, tiny canvas utils.
 *
 * Palette philosophy: one monochrome umber/ash fog family carrying ~95 % of
 * the pixels, plus a single amber light family (≤ 5 % of the frame).
 */

/** mulberry32 — deterministic, so the skyline is identical on every device. */
export function rng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export type RGB = readonly [number, number, number];

export const hex = (c: string): RGB => {
  const n = parseInt(c.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
export const css = (c: RGB, a = 1): string => (a >= 1 ? `rgb(${c[0]},${c[1]},${c[2]})` : `rgba(${c[0]},${c[1]},${c[2]},${a.toFixed(3)})`);

/* ── palette ─────────────────────────────────────────────────────────── */
export const PAL = {
  /** Sky ramp, zenith → horizon (dithered between steps). */
  sky: ['#0f0d0c', '#14110e', '#1a1511', '#201913', '#271e16', '#2f2319', '#38291c', '#43301f'].map(hex),
  /** Water ramp, horizon → bottom (warm umber near the shore, ink at the base). */
  water: ['#241a12', '#1d1610', '#17110d', '#120d0a', '#0d0908', '#0a0706'].map(hex),
  pyrL: hex('#30251c'),
  pyrR: hex('#2a2019'),
  pyrLine: hex('#251c16'),
  far: { body: hex('#251c16'), rim: hex('#2e231a'), dark: hex('#211913') },
  mid: { body: hex('#18130f'), rim: hex('#261c15'), dark: hex('#130f0c') },
  near: { body: hex('#0d0b09'), rim: hex('#1b1510'), dark: hex('#090807') },
  fig: hex('#060505'),
  figRim: hex('#2a1f17'),
  /** Amber light family. */
  amber: hex('#f0a44a'),
  amberHi: hex('#ffd49a'),
  amberMid: hex('#c27a36'),
  amberDim: hex('#7d4e25'),
  amberFaint: hex('#4e331d'),
  ringOff: hex('#3b2a1d'),
  haze: hex('#4a3526'),
  glow: [255, 170, 82] as RGB,
};

/** 4×4 Bayer matrix (0..15) — ordered dithering locked to screen pixels. */
export const BAYER4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
export const bayer = (x: number, y: number): number => (BAYER4[(y & 3) * 4 + (x & 3)] + 0.5) / 16;

export function makeCanvas(w: number, h: number): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = Math.max(1, w);
  c.height = Math.max(1, h);
  return c;
}

export function ctx2d(c: HTMLCanvasElement): CanvasRenderingContext2D {
  const g = c.getContext('2d');
  if (!g) throw new Error('2d context unavailable');
  g.imageSmoothingEnabled = false;
  return g;
}

/** Sample a ramp at t∈[0,1] with ordered dithering between neighbouring steps. */
export function ramp(r: readonly RGB[], t: number, x: number, y: number): RGB {
  const f = Math.min(0.9999, Math.max(0, t)) * (r.length - 1);
  const i = Math.floor(f);
  return f - i > bayer(x, y) ? r[Math.min(r.length - 1, i + 1)] : r[i];
}

/** Soft white radial sprite (premultiplied by tint) used for every HD glow. */
export function radialSprite(size: number, tint: RGB): HTMLCanvasElement {
  const c = makeCanvas(size, size);
  const g = c.getContext('2d')!;
  const h = size / 2;
  const gr = g.createRadialGradient(h, h, 0, h, h, h);
  gr.addColorStop(0, css(tint, 1));
  gr.addColorStop(0.18, css(tint, 0.55));
  gr.addColorStop(0.45, css(tint, 0.18));
  gr.addColorStop(0.75, css(tint, 0.05));
  gr.addColorStop(1, css(tint, 0));
  g.fillStyle = gr;
  g.fillRect(0, 0, size, size);
  return c;
}

/** Vertical beam sprite: gaussian across, soft at both ends. */
export function beamSprite(tint: RGB): HTMLCanvasElement {
  const W = 64;
  const H = 256;
  const c = makeCanvas(W, H);
  const g = c.getContext('2d')!;
  const img = g.createImageData(W, H);
  for (let y = 0; y < H; y++) {
    const v = y / (H - 1);
    const fy = Math.min(1, v / 0.12) * Math.min(1, (1 - v) / 0.06);
    for (let x = 0; x < W; x++) {
      const u = (x + 0.5) / W - 0.5;
      const core = Math.exp(-(u * u) / 0.0025);
      const wide = Math.exp(-(u * u) / 0.03) * 0.35;
      const a = Math.min(1, (core + wide) * fy);
      const o = (y * W + x) * 4;
      img.data[o] = tint[0];
      img.data[o + 1] = tint[1];
      img.data[o + 2] = tint[2];
      img.data[o + 3] = Math.round(a * 255);
    }
  }
  g.putImageData(img, 0, 0);
  return c;
}

export const fract = (v: number): number => v - Math.floor(v);
export const TAU = Math.PI * 2;
/** Slow breathing 0..1 with period ≥ 4 s (never flicker). */
export const breathe = (t: number, period: number, phase = 0): number => 0.5 + 0.5 * Math.sin((t / Math.max(4, period)) * TAU + phase);
