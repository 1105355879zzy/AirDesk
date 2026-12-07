import type { PomodoroMode } from '../../hooks/usePomodoro';

export type RGB = [number, number, number];

export interface Mineral {
  id: string;
  zh: string;
  base: RGB;
  glow: RGB;
  deep: RGB;
}

const hex = (s: string): RGB => {
  const n = parseInt(s.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};

const M = (id: string, zh: string, base: string, glow: string, deep: string): Mineral => ({
  id,
  zh,
  base: hex(base),
  glow: hex(glow),
  deep: hex(deep),
});

/** Backlit mineral palette — each scene label pours its own stone. */
export const MINERALS: Readonly<Record<string, Mineral>> = {
  lapis: M('lapis', '青金石', '#4C66BC', '#A8BAF4', '#111830'),
  malachite: M('malachite', '孔雀石', '#3C8E74', '#97E2C6', '#0D2820'),
  fluorite: M('fluorite', '萤石', '#7D6CC6', '#CABEF8', '#1E183C'),
  ochre: M('ochre', '赭石', '#C28B4A', '#F6D29C', '#36220F'),
  quartz: M('quartz', '石英', '#CBC4B4', '#FFF9EC', '#34322C'),
  rhodonite: M('rhodonite', '蔷薇辉石', '#C98A90', '#F8CED2', '#382125'),
  jasper: M('jasper', '碧玉', '#A8573F', '#EEA78E', '#2A120B'),
  serpentine: M('serpentine', '蛇纹石', '#6F8C5B', '#BEDAA6', '#1A2413'),
  moonstone: M('moonstone', '月长石', '#808DAA', '#DCE3F6', '#1A1F2D'),
};

export const SCENE_LABELS = ['专注', '学习', '编码', '阅读', '计时', '休息'] as const;

const LABEL_MAP: Record<string, string> = {
  专注: 'lapis',
  学习: 'malachite',
  编码: 'fluorite',
  阅读: 'ochre',
  计时: 'quartz',
  休息: 'rhodonite',
};
const CUSTOM = ['jasper', 'serpentine', 'moonstone'];

export function hash(s: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

export function rng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function mineralFor(label: string, mode?: PomodoroMode): Mineral {
  const t = (label || '').trim();
  const hit = LABEL_MAP[t];
  if (hit) return MINERALS[hit];
  if (!t) return mode === 'stopwatch' ? MINERALS.quartz : MINERALS.lapis;
  return MINERALS[CUSTOM[hash(t) % CUSTOM.length]];
}

export const clamp = (v: number, a: number, b: number): number => (v < a ? a : v > b ? b : v);

export const mix = (a: RGB, b: RGB, t: number): RGB => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  a[2] + (b[2] - a[2]) * t,
];

export const rgba = (c: RGB, a: number): string =>
  `rgba(${Math.round(c[0])},${Math.round(c[1])},${Math.round(c[2])},${clamp(a, 0, 1).toFixed(3)})`;

/** Agate-like tone for the k-th 25-minute band: alternating light/deep veins with a slow hue drift. */
export function bandTone(m: Mineral, k: number): { top: RGB; body: RGB; foot: RGB; vein: RGB } {
  const rot: RGB = [m.base[1], m.base[2], m.base[0]];
  const drift = mix(m.base, rot, ((k * 0.11) % 0.33));
  const body = k % 2 === 0 ? drift : mix(drift, m.glow, 0.24);
  const sink = Math.min(0.5, k * 0.06);
  return {
    top: mix(mix(body, m.glow, 0.42), m.deep, sink * 0.3),
    body: mix(body, m.deep, sink),
    foot: mix(body, m.deep, 0.62),
    vein: mix(m.glow, [255, 255, 255], 0.2),
  };
}

const spriteCache = new Map<string, HTMLCanvasElement>();
export const SPRITE = 64;

/** Pre-rendered luminous grain: hot white core bleeding into a tinted halo (never per-particle shadowBlur). */
export function glowSprite(c: RGB): HTMLCanvasElement {
  const key = `${Math.round(c[0])},${Math.round(c[1])},${Math.round(c[2])}`;
  const hit = spriteCache.get(key);
  if (hit) return hit;
  const cv = document.createElement('canvas');
  cv.width = cv.height = SPRITE;
  const g = cv.getContext('2d');
  if (g) {
    const r = SPRITE / 2;
    const grad = g.createRadialGradient(r, r, 0, r, r, r);
    const core = mix(c, [255, 255, 255], 0.75);
    grad.addColorStop(0, rgba(core, 1));
    grad.addColorStop(0.1, rgba(mix(c, [255, 255, 255], 0.4), 0.85));
    grad.addColorStop(0.26, rgba(c, 0.34));
    grad.addColorStop(0.55, rgba(c, 0.08));
    grad.addColorStop(1, rgba(c, 0));
    g.fillStyle = grad;
    g.fillRect(0, 0, SPRITE, SPRITE);
  }
  if (spriteCache.size > 48) spriteCache.clear();
  spriteCache.set(key, cv);
  return cv;
}
