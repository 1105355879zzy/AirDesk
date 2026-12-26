/**
 * 日蚀巨塔 — layout + static layer baking.
 *
 * Shared world: x is measured from the screen centre (cx), y from the water
 * line (horizon), both in art pixels. Every structure has a fixed size in
 * art pixels; a wider viewport simply reveals more industrial flank, a taller
 * one reveals more sky (and lifts the eclipse higher). One art pixel is always
 * an integer S×S block of device pixels.
 */
import { GLYPHS, discPixels } from './sprites';
import { PAL, type RGB, bayer, css, ctx2d, hex, makeCanvas, ramp, rng } from './util';

export interface Layout {
  /** Device pixels per art pixel (integer). */
  S: number;
  devW: number;
  devH: number;
  /** Art-pixel canvas size. */
  W: number;
  H: number;
  /** Device offset of the art canvas (≤ 0; centred horizontally, bottom-anchored). */
  ox: number;
  oy: number;
  cx: number;
  horizon: number;
  waterH: number;
  pyrH: number;
  slope: number;
  apexY: number;
  ringY: number;
  R: number;
  impactY: number;
  /** Parallax margin baked on both sides of every layer. */
  M: number;
  /** Rows reserved for the dynamic island — nothing bright above this. */
  safeTop: number;
  /** Narrow / portrait: the header chrome eats the top-left sky. */
  narrow: boolean;
  /** Narrow only: sky session lines start here, clear of the header text. */
  lineTop: number;
}

const WORLD = 520;

/** Where the ronin stands (world x), and the little jetty under his boots. */
const RONIN_X = 64;
const PIER_W = 24;

export function computeLayout(devW: number, devH: number, dpr: number): Layout {
  const S = Math.max(2, Math.min(8, Math.round(Math.min(devW, devH) / 245)));
  const W = Math.ceil(devW / S);
  const H = Math.ceil(devH / S);
  const ox = Math.floor((devW - W * S) / 2);
  const oy = devH - H * S;
  const cx = Math.floor(W / 2);
  const waterH = Math.round(Math.min(130, Math.max(60, H * 0.285)));
  const horizon = H - waterH;
  const R = 12;
  // ~70 CSS px under the dynamic island, expressed in art rows.
  const safeTop = Math.ceil((70 * Math.max(1, dpr)) / S);
  // In portrait the readout sits above the ring; reserve the sky for both.
  const minRing = Math.max(safeTop + R + 8, 40, devW <= devH ? Math.round(H * 0.395) : 0);
  const pyrH = Math.max(64, Math.min(100, horizon - (minRing + 22)));
  const apexY = horizon - pyrH;
  const gap = 24 + Math.round(Math.min(72, Math.max(0, (H - 250) * 0.35)));
  const ringY = Math.max(minRing, apexY - gap);
  // Portrait / phone: the header block sits over the top-left sky, so the
  // session shafts start below it instead of cutting through the text.
  const narrow = W < 340;
  const lineTop = narrow ? safeTop + Math.ceil((100 * Math.max(1, dpr)) / S) : 0;
  return {
    S,
    devW,
    devH,
    W,
    H,
    ox,
    oy,
    cx,
    horizon,
    waterH,
    pyrH,
    slope: 1.5,
    apexY,
    ringY,
    R,
    impactY: horizon + 4,
    M: 10,
    safeTop,
    narrow,
    lineTop,
  };
}

export const sameLayout = (a: Layout | null, b: Layout): boolean =>
  Boolean(a) && a!.S === b.S && a!.W === b.W && a!.H === b.H && a!.devW === b.devW && a!.devH === b.devH;

/* ─────────────────────────── painter ─────────────────────────── */

class Painter {
  constructor(
    readonly g: CanvasRenderingContext2D,
    readonly e: CanvasRenderingContext2D | null,
    readonly ox: number,
  ) {}
  rect(x: number, y: number, w: number, h: number, c: RGB, a = 1): void {
    if (w <= 0 || h <= 0) return;
    this.g.fillStyle = css(c, a);
    this.g.fillRect(Math.round(x) + this.ox, Math.round(y), w, h);
  }
  light(x: number, y: number, c: RGB, a = 1, w = 1, h = 1): void {
    this.rect(x, y, w, h, c, a);
    if (this.e) {
      this.e.fillStyle = css(c, a);
      this.e.fillRect(Math.round(x) + this.ox, Math.round(y), w, h);
    }
  }
}

/* ─────────────────────────── city ─────────────────────────── */

type Kind = 'block' | 'slant' | 'stack' | 'spire';
interface Tower {
  x: number;
  w: number;
  h: number;
  kind: Kind;
}
interface LayerPal {
  body: RGB;
  rim: RGB;
  dark: RGB;
}
/** A window that lights up as focus accumulates (th = progress threshold). */
export interface DynWin {
  x: number;
  y: number;
  th: number;
  c: RGB;
}
export interface CityLayer {
  color: HTMLCanvasElement;
  emit: HTMLCanvasElement;
  dyn: DynWin[];
  /** Parallax strength (art px at full pointer deflection). */
  par: number;
}

interface LayerSpec {
  seed: number;
  pal: LayerPal;
  env: (a: number, r: () => number) => number;
  exclude: number;
  w: [number, number];
  gap: [number, number];
  kinds: [Kind, number][];
  detail: 0 | 1 | 2;
  winP: number;
  dynP: number;
  winCols: RGB[];
  par: number;
}

const ri = (r: () => number, lo: number, hi: number): number => lo + Math.floor(r() * (hi - lo + 1));
const pick = <T,>(r: () => number, list: [T, number][]): T => {
  let v = r();
  for (const [k, p] of list) {
    if (v < p) return k;
    v -= p;
  }
  return list[list.length - 1][0];
};

function genTowers(s: LayerSpec): Tower[] {
  const r = rng(s.seed);
  const out: Tower[] = [];
  let x = -WORLD;
  while (x < WORLD) {
    const w = ri(r, s.w[0], s.w[1]);
    const gap = ri(r, s.gap[0], s.gap[1]);
    const kind = pick(r, s.kinds);
    const xc = x + w / 2;
    const h = Math.round(s.env(Math.abs(xc), r));
    if (s.exclude > 0 && x + w > -s.exclude && x < s.exclude) {
      x = s.exclude + gap;
      continue;
    }
    out.push({ x, w, h, kind });
    x += w + gap;
  }
  return out;
}

function drawWindows(
  P: Painter,
  r: () => number,
  x: number,
  w: number,
  top: number,
  bot: number,
  s: LayerSpec,
  dyn: DynWin[],
): void {
  const fs = s.detail >= 1 ? 3 : 4;
  const bays = Math.max(0, Math.floor((w - 1) / 2));
  if (bays <= 0) return;
  for (let fy = top + 2; fy < bot - 1; fy += fs) {
    const run = r() < s.winP;
    const start = ri(r, 0, bays - 1);
    const len = ri(r, 1, 4);
    for (let b = 0; b < bays; b++) {
      const bx = x + 1 + b * 2;
      if (bx >= x + w - 1) break;
      if (run && b >= start && b < start + len) {
        const c = s.winCols[Math.floor(r() * s.winCols.length)];
        const ww = s.detail === 2 && r() < 0.3 ? 2 : 1;
        P.light(bx, fy, c, 1, Math.min(ww, x + w - 1 - bx), 1);
      } else if (r() < s.dynP) {
        dyn.push({ x: bx + P.ox, y: fy, th: 0.04 + r() * 0.92, c: s.winCols[Math.floor(r() * s.winCols.length)] });
      }
    }
  }
}

function drawRoof(P: Painter, r: () => number, x: number, w: number, top: number, s: LayerSpec, spire: boolean): void {
  const pal = s.pal;
  if (spire || r() < 0.5) {
    const ax = x + ri(r, 1, Math.max(1, w - 2));
    const ah = spire ? ri(r, 10, 24) : ri(r, 3, 12);
    P.rect(ax, top - ah, 1, ah, pal.body);
    if (r() < 0.6) P.rect(ax - 1, top - ah + 2 + ri(r, 0, 2), 3, 1, pal.body);
    if (ah > 8 && r() < 0.4) P.rect(ax - 1, top - Math.round(ah / 2), 3, 1, pal.body);
    if (s.detail >= 1 && r() < 0.55) P.light(ax, top - ah - 1, PAL.amberDim, 0.8);
  }
  if (s.detail >= 1 && w >= 7 && r() < 0.35) {
    const tx = x + ri(r, 1, w - 5);
    P.rect(tx, top - 4, 4, 3, pal.body);
    P.rect(tx, top - 4, 4, 1, pal.rim);
    P.rect(tx, top - 1, 1, 1, pal.body);
    P.rect(tx + 3, top - 1, 1, 1, pal.body);
  }
  if (w >= 5 && r() < 0.35) for (let xx = x; xx < x + w; xx += 2) P.rect(xx, top - 1, 1, 1, pal.body);
  if (s.detail >= 1 && w >= 6 && r() < 0.22) {
    const dx = x + ri(r, 0, w - 3);
    P.rect(dx, top - 3, 3, 1, pal.rim);
    P.rect(dx + 1, top - 2, 1, 2, pal.body);
  }
}

function drawTower(P: Painter, t: Tower, base: number, s: LayerSpec, r: () => number, dyn: DynWin[]): void {
  const pal = s.pal;
  const rimRight = t.x + t.w / 2 < 0;
  const top = base - t.h;

  if (t.kind === 'slant') {
    const wt = Math.max(3, Math.round(t.w * 0.38));
    const right = t.x + t.w;
    for (let y = top; y < base; y++) {
      const k = (y - top) / Math.max(1, t.h);
      const ww = Math.round(wt + (t.w - wt) * Math.min(1, k * 1.25));
      const lx = rimRight ? t.x : right - ww;
      P.rect(lx, y, ww, 1, pal.body);
      P.rect(rimRight ? lx + ww - 1 : lx, y, 1, 1, pal.rim, 0.85);
      if (s.detail >= 1 && (y - top) % 6 === 4 && ww > 6) {
        const len = Math.max(2, Math.round(ww * (0.25 + r() * 0.35)));
        const sx = rimRight ? lx + 2 : lx + ww - 2 - len;
        P.light(sx, y, r() < 0.4 ? PAL.amberMid : PAL.amberDim, 0.75, len, 1);
      }
    }
    P.rect(rimRight ? t.x : right - wt, top, wt, 1, pal.rim);
    drawRoof(P, r, rimRight ? t.x : right - wt, wt, top, s, false);
    return;
  }

  if (t.kind === 'stack') {
    const sw = Math.max(2, Math.round(t.w * 0.34));
    const sx = t.x + Math.round((t.w - sw) / 2);
    const mh = ri(r, 5, 9);
    P.rect(sx, top + mh, sw, t.h - mh, pal.body);
    P.rect(rimRight ? sx + sw - 1 : sx, top + mh, 1, t.h - mh, pal.rim, 0.5);
    // top module + struts
    P.rect(t.x, top, t.w, mh, pal.body);
    P.rect(t.x, top, t.w, 1, pal.rim);
    P.rect(t.x + 1, top + mh, t.w - 2, 1, pal.dark);
    for (let i = 1; i <= 3; i++) {
      P.rect(sx - i, top + mh + i - 1, 1, 1, pal.body);
      P.rect(sx + sw - 1 + i, top + mh + i - 1, 1, 1, pal.body);
    }
    if (r() < 0.75) {
      const len = ri(r, 2, Math.max(2, t.w - 4));
      const wx = t.x + ri(r, 1, Math.max(1, t.w - len - 1));
      P.light(wx, top + Math.floor(mh / 2), r() < 0.5 ? PAL.amberMid : PAL.amberDim, 0.9, len, 1);
    }
    if (s.detail >= 1 && r() < 0.6) P.rect(sx + sw + 1, top + mh + 4, 1, t.h - mh - 4, pal.dark);
    drawRoof(P, r, t.x, t.w, top, s, false);
    return;
  }

  // block / spire with setbacks
  let x = t.x;
  let w = t.w;
  let bot = base;
  let remaining = t.h;
  const nT = t.kind === 'spire' ? 1 : 1 + (r() < 0.55 ? 1 : 0) + (r() < 0.25 ? 1 : 0);
  for (let i = 0; i < nT && w >= 3 && remaining > 0; i++) {
    const hT = i === nT - 1 ? remaining : Math.max(4, Math.round(remaining * (0.5 + r() * 0.25)));
    const tt = bot - hT;
    P.rect(x, tt, w, hT, pal.body);
    P.rect(x, tt, w, 1, pal.rim);
    P.rect(rimRight ? x + w - 1 : x, tt, 1, hT, pal.rim, 0.5);
    if (s.detail >= 1) {
      for (let yy = tt + ri(r, 4, 7); yy < bot - 2; yy += ri(r, 7, 12)) P.rect(x + 1, yy, w - 2, 1, pal.dark);
      if (w >= 8 && r() < 0.45) P.rect(x + ri(r, 2, w - 3), tt + 2, 1, hT - 2, pal.dark);
    }
    drawWindows(P, r, x, w, tt, bot, s, dyn);
    if (s.detail >= 1) {
      // side greebles: AC boxes / balconies / external pipe
      const n = ri(r, 0, 2);
      for (let k = 0; k < n; k++) {
        const by = tt + ri(r, 3, Math.max(3, hT - 4));
        const left = r() < 0.5;
        P.rect(left ? x - 2 : x + w, by, 2, 2, pal.body);
        P.rect(left ? x - 2 : x + w, by, 2, 1, pal.rim, 0.6);
      }
      if (r() < 0.35) P.rect(rimRight ? x - 1 : x + w, tt + ri(r, 2, Math.max(2, hT - 6)), 1, hT, pal.body);
    }
    remaining -= hT;
    bot = tt;
    if (i < nT - 1) {
      const inset = 1 + Math.floor(r() * Math.max(1, w / 5));
      x += inset;
      w -= inset * 2;
    }
  }
  drawRoof(P, r, x, Math.max(1, w), bot, s, t.kind === 'spire');
}

function bakeCity(L: Layout, s: LayerSpec, extra?: (P: Painter, r: () => number, towers: Tower[]) => void): CityLayer {
  const lw = L.W + L.M * 2;
  const lh = L.horizon + 1;
  const color = makeCanvas(lw, lh);
  const emit = makeCanvas(lw, lh);
  const P = new Painter(ctx2d(color), ctx2d(emit), L.cx + L.M);
  const towers = genTowers(s);
  const r = rng(s.seed * 7 + 3);
  const dyn: DynWin[] = [];
  const base = L.horizon;
  // Every tower is drawn (off-canvas ones are simply clipped) so the RNG
  // stream — and thus the skyline — is identical on every viewport.
  for (const t of towers) drawTower(P, t, base, s, r, dyn);
  extra?.(P, r, towers);
  return { color, emit, dyn: dyn.filter((d) => d.x >= 0 && d.x < lw), par: s.par };
}

/* ─────────────────────────── signs ─────────────────────────── */

export interface Sign {
  sprite: HTMLCanvasElement;
  /** World x of the sprite's left edge, y above horizon of its top edge. */
  wx: number;
  up: number;
  layer: 'mid' | 'near';
  period: number;
  phase: number;
}

function signSprite(glyphs: number[], vertical: boolean, ticks: boolean, cap: boolean): HTMLCanvasElement {
  const n = glyphs.length;
  const pad = 1;
  const innerW = vertical ? 3 : n * 4 - 1;
  const innerH = vertical ? n * 6 - 1 : 5;
  const bw = innerW + 2 + pad * 2;
  const bh = innerH + 2 + pad * 2;
  const m = ticks ? 3 : 0;
  const capH = cap ? 5 : 0;
  const c = makeCanvas(bw + m * 2, bh + m * 2 + capH);
  const g = ctx2d(c);
  const ox = m;
  const oy = m + capH;
  const put = (x: number, y: number, col: RGB, a = 1) => {
    g.fillStyle = css(col, a);
    g.fillRect(x, y, 1, 1);
  };
  // border (corners knocked out)
  for (let x = 1; x < bw - 1; x++) {
    put(ox + x, oy, PAL.amberMid, 0.9);
    put(ox + x, oy + bh - 1, PAL.amberMid, 0.9);
  }
  for (let y = 1; y < bh - 1; y++) {
    put(ox, oy + y, PAL.amberMid, 0.9);
    put(ox + bw - 1, oy + y, PAL.amberMid, 0.9);
  }
  // faint panel fill
  g.fillStyle = css(PAL.amberFaint, 0.35);
  g.fillRect(ox + 1, oy + 1, bw - 2, bh - 2);
  glyphs.forEach((gi, i) => {
    const gl = GLYPHS[gi % GLYPHS.length];
    const gx = ox + 1 + pad + (vertical ? 0 : i * 4);
    const gy = oy + 1 + pad + (vertical ? i * 6 : 0);
    for (let y = 0; y < 5; y++) for (let x = 0; x < 3; x++) if (gl[y][x] === '1') put(gx + x, gy + y, PAL.amber, 1);
  });
  // stray dust motes clinging to the panel — a worn plaque, never a printed
  // label with a typeface
  put(ox + bw + 1, oy + 2, PAL.amberDim, 0.7);
  put(ox - 2, oy + bh - 3, PAL.amberMid, 0.5);
  if (!cap) put(ox + 2 + (glyphs[0] % Math.max(1, bw - 4)), oy + bh + 1, PAL.amberFaint, 0.6);
  if (ticks) {
    put(ox + bw + 1, oy - 2, PAL.amberMid, 0.9);
    put(ox + bw + 2, oy - 3, PAL.amberMid, 0.9);
    put(ox + bw - 1, oy - 2, PAL.amberMid, 0.9);
    put(ox + bw, oy - 3, PAL.amberMid, 0.9);
    put(ox - 2, oy + bh + 1, PAL.amberMid, 0.9);
    put(ox - 3, oy + bh + 2, PAL.amberMid, 0.9);
    put(ox, oy + bh + 1, PAL.amberMid, 0.9);
    put(ox - 1, oy + bh + 2, PAL.amberMid, 0.9);
  }
  if (cap) {
    const mx = ox + Math.floor(bw / 2);
    put(mx, 0, PAL.amber, 1);
    put(mx, 1, PAL.amberMid, 0.9);
    put(mx, 2, PAL.amberDim, 0.9);
    put(mx - 1, 3, PAL.amberDim, 0.9);
    put(mx + 1, 3, PAL.amberDim, 0.9);
    put(mx, 3, PAL.amberDim, 0.9);
    put(mx, 4, PAL.amberDim, 0.9);
  }
  return c;
}

/* ─────────────────────────── world ─────────────────────────── */

/** A short jetty under the ronin, standing a step out over the water. */
export interface Pier {
  /** World x of the deck's left edge. */
  x: number;
  /** Deck width (art px). */
  w: number;
  /** Art y of the lit deck edge; its piles sink from the next row down. */
  deckY: number;
  /** World x of each pile. */
  posts: number[];
}

export interface World {
  L: Layout;
  sky: HTMLCanvasElement;
  pyramid: HTMLCanvasElement;
  /** Pyramid ridge pixels (layer-local x, y) with t = 0 apex → 1 base. */
  ridge: { x: number; y: number; t: number }[];
  bands: { y: number; x0: number; x1: number }[];
  far: CityLayer;
  mid: CityLayer;
  near: CityLayer;
  water: HTMLCanvasElement;
  mask: HTMLCanvasElement;
  signs: Sign[];
  /** Ronin sprite anchor: world x of its left column, art y of its top row. */
  ronin: { x: number; y: number };
  pier: Pier;
}

const lerpRGB = (a: RGB, b: RGB, t: number): RGB => [
  Math.round(a[0] + (b[0] - a[0]) * t),
  Math.round(a[1] + (b[1] - a[1]) * t),
  Math.round(a[2] + (b[2] - a[2]) * t),
];

function bakeSky(L: Layout): HTMLCanvasElement {
  const { W, H, cx, horizon, ringY, R } = L;
  const c = makeCanvas(W, H);
  const g = ctx2d(c);
  const img = g.createImageData(W, H);
  const d = img.data;
  const glowW = Math.max(120, W * 0.42);
  for (let y = 0; y < H; y++) {
    const v = Math.min(1, Math.max(0, y / Math.max(1, horizon)));
    const base = Math.pow(v, 1.35) * 0.82;
    const low = Math.max(0, (y - (horizon - 130)) / 130);
    for (let x = 0; x < W; x++) {
      const dx = (x - cx) / glowW;
      let t = base + Math.exp(-dx * dx) * low * low * 0.2;
      const rd = Math.hypot(x - cx, y - ringY);
      if (rd > R) t += Math.exp(-((rd - R) * (rd - R)) / 120) * 0.09;
      const col = ramp(PAL.sky, t, x, y);
      const o = (y * W + x) * 4;
      d[o] = col[0];
      d[o + 1] = col[1];
      d[o + 2] = col[2];
      d[o + 3] = 255;
    }
  }
  g.putImageData(img, 0, 0);
  // sparse, static, non-twinkling dust stars
  const r = rng(404);
  for (let i = 0; i < 70; i++) {
    const wx = Math.round((r() - 0.5) * 2 * WORLD);
    const up = 40 + Math.round(r() * 560);
    const bright = r() < 0.25;
    const x = cx + wx;
    const y = horizon - up;
    if (x < 0 || x >= W || y < 2 || y >= horizon - 30) continue;
    if (Math.hypot(x - cx, y - ringY) < R + 10) continue;
    g.fillStyle = css(bright ? PAL.sky[7] : PAL.sky[5]);
    g.fillRect(x, y, 1, 1);
  }
  // eclipse body
  g.fillStyle = css(hex('#0a0807'));
  for (const [dx, dy] of discPixels(R - 1)) g.fillRect(cx + dx, ringY + dy, 1, 1);
  return c;
}

function bakePyramid(L: Layout): Pick<World, 'pyramid' | 'ridge' | 'bands'> {
  const { W, M, cx, horizon, apexY, pyrH, slope } = L;
  const lw = W + M * 2;
  const c = makeCanvas(lw, horizon + 1);
  const g = ctx2d(c);
  const lc = cx + M;
  const rampL = ['#3b2d22', '#33271d', '#2c2119', '#272018'].map(hex);
  const rampR = ['#2f241b', '#2a2019', '#241b15', '#211913'].map(hex);
  const ridge: World['ridge'] = [];
  const img = g.createImageData(lw, horizon + 1);
  const d = img.data;
  for (let y = apexY; y <= horizon; y++) {
    const k = y - apexY;
    const hw = Math.floor(k * slope);
    const split = lc + Math.round(k * slope * 0.3);
    const t = k / pyrH;
    const tier = k > 3 && k % 7 === 0;
    for (let x = lc - hw; x <= lc + hw; x++) {
      if (x < 0 || x >= lw) continue;
      let col = x <= split ? ramp(rampL, t, x, y) : ramp(rampR, t, x, y);
      if (tier) col = lerpRGB(col, PAL.pyrLine, 0.6);
      if (x === lc - hw || x === lc + hw) col = lerpRGB(col, hex('#45342a'), 0.55);
      if (x === split && k > 1) col = lerpRGB(col, hex('#3e2f24'), 0.5);
      const o = (y * lw + x) * 4;
      d[o] = col[0];
      d[o + 1] = col[1];
      d[o + 2] = col[2];
      d[o + 3] = 255;
    }
    ridge.push({ x: lc - hw, y, t }, { x: lc + hw, y, t });
  }
  g.putImageData(img, 0, 0);
  const bands = [0.34, 0.6].map((f) => {
    const y = apexY + Math.round(pyrH * f);
    const hw = Math.floor((y - apexY) * slope);
    return { y, x0: lc - hw + 1, x1: lc + hw - 1 };
  });
  return { pyramid: c, ridge, bands };
}

function bakeWater(L: Layout): { water: HTMLCanvasElement; mask: HTMLCanvasElement } {
  const { W, waterH, horizon } = L;
  const water = makeCanvas(W, waterH);
  const g = ctx2d(water);
  const img = g.createImageData(W, waterH);
  const d = img.data;
  // Warm shore sheen: a dithered umber breath just under the horizon, gone
  // well before the control row so the slider labels stay crisp.
  const sheenRows = Math.max(4, Math.round(waterH * 0.24));
  const sheenCol = hex('#3f2b1c');
  for (let j = 0; j < waterH; j++) {
    const t = Math.pow(j / Math.max(1, waterH - 1), 0.75);
    const sheenK = j > 0 && j < sheenRows ? (1 - j / sheenRows) * 0.42 : 0;
    for (let x = 0; x < W; x++) {
      let col = j === 0 ? hex('#33241a') : ramp(PAL.water, t, x, j + horizon);
      if (sheenK > 0 && bayer(x, j + horizon) < sheenK) col = lerpRGB(col, sheenCol, 0.4);
      const o = (j * W + x) * 4;
      d[o] = col[0];
      d[o + 1] = col[1];
      d[o + 2] = col[2];
      d[o + 3] = 255;
    }
  }
  g.putImageData(img, 0, 0);
  // a few static pale surface streaks
  const r = rng(77);
  for (let i = 0; i < Math.round(W / 9); i++) {
    const j = 2 + Math.floor(Math.pow(r(), 1.6) * (waterH - 4));
    const len = 3 + Math.floor(r() * 16);
    g.fillStyle = css(PAL.sky[4], 0.55 * (1 - j / waterH));
    g.fillRect(Math.floor(r() * W), j, len, 1);
  }
  // warm glints right below the quay — the far lamps kissing the water
  const wr = rng(78);
  for (let i = 0; i < Math.round(W / 14); i++) {
    const j = 1 + Math.floor(wr() * 6);
    const len = 2 + Math.floor(wr() * 4);
    g.fillStyle = css(PAL.amberFaint, 0.5 * (1 - j / 7));
    g.fillRect(Math.floor(wr() * W), j, len, 1);
  }

  // Broken-reflection mask: horizontal dashes, sparser with depth.
  const mask = makeCanvas(W, waterH);
  const mg = ctx2d(mask);
  const mr = rng(131);
  for (let j = 0; j < waterH; j++) {
    const depth = j / Math.max(1, waterH - 1);
    const cover = 0.9 - depth * 0.45;
    const rowA = (j % 3 === 2 ? 0.45 : 1) * (1 - depth * 0.55);
    let x = -Math.floor(mr() * 8);
    while (x < W) {
      const len = 2 + Math.floor(mr() * (26 - depth * 16));
      if (mr() < cover) {
        mg.fillStyle = `rgba(0,0,0,${(rowA * (0.45 + mr() * 0.55)).toFixed(3)})`;
        mg.fillRect(x, j, len, 1);
      }
      x += len + 1 + Math.floor(mr() * (2 + depth * 6));
    }
  }
  return { water, mask };
}

export function buildWorld(L: Layout): World {
  const sky = bakeSky(L);
  const pyr = bakePyramid(L);

  const far = bakeCity(L, {
    seed: 11,
    pal: PAL.far,
    env: (a, r) => (a < 36 ? 20 + r() * 16 : r() < 0.1 ? 70 + r() * 26 : 28 + r() * 36),
    exclude: 0,
    w: [7, 18],
    gap: [0, 3],
    kinds: [
      ['block', 0.8],
      ['spire', 0.12],
      ['stack', 0.08],
    ],
    detail: 0,
    winP: 0.12,
    dynP: 0.03,
    winCols: [PAL.amberDim, PAL.amberFaint, PAL.amberFaint],
    par: 1.5,
  });

  const mid = bakeCity(
    L,
    {
      seed: 23,
      pal: PAL.mid,
      env: (a, r) => {
        if (a < 44) return 16 + r() * 16;
        const k = Math.min(1, (a - 44) / 80);
        const lo = 22 + 30 * k;
        const hi = 38 + 52 * k;
        return lo + r() * (hi - lo);
      },
      exclude: 0,
      w: [8, 20],
      gap: [0, 4],
      kinds: [
        ['block', 0.66],
        ['slant', 0.1],
        ['stack', 0.14],
        ['spire', 0.1],
      ],
      detail: 1,
      winP: 0.2,
      dynP: 0.06,
      winCols: [PAL.amber, PAL.amberMid, PAL.amberMid, PAL.amberDim, PAL.amberDim],
      par: 3,
    },
    (P, r, towers) => {
      const base = L.horizon;
      // hero: slanted monolith left of centre (ref: central slab tower)
      drawTower(P, { x: -36, w: 20, h: 56, kind: 'slant' }, base, midSpec, r, []);
      // walkways between close neighbours
      for (let i = 0; i < towers.length - 1; i++) {
        const a = towers[i];
        const b = towers[i + 1];
        const gx = a.x + a.w;
        const gap = b.x - gx;
        const hMin = Math.min(a.h, b.h);
        if (gap > 0 && gap < 10 && hMin > 18 && r() < 0.35) {
          const y = base - ri(r, 10, hMin - 6);
          P.rect(gx, y, gap, 2, PAL.mid.body);
          P.rect(gx, y, gap, 1, PAL.mid.rim);
        }
      }
      // long sagging dashed cables (ref: the dotted line across the city)
      const cables: [number, number, number][] = [
        [-300, 300, base - 66],
        [-180, 40, base - 47],
      ];
      for (const [x0, x1, y0] of cables) {
        const half = (x1 - x0) / 2;
        const mx = (x0 + x1) / 2;
        for (let x = x0; x <= x1; x++) {
          const u = (x - mx) / half;
          const y = Math.round(y0 + 9 * (1 - u * u));
          if ((x - x0) % 3 !== 2) P.rect(x, y, 1, 1, hex('#1c1611'));
          if ((x - x0) % 47 === 23) P.light(x, y + 1, PAL.amberDim, 0.85);
        }
      }
      // sign pole
      P.rect(-67, base - 37, 1, 37, PAL.mid.body);
      P.rect(-68, base - 37, 3, 1, PAL.mid.rim);
    },
  );

  const nearSpec: LayerSpec = {
    seed: 37,
    pal: PAL.near,
    env: (a, r) => Math.min(150, 84 + Math.min(60, (a - 72) * 0.45) + r() * 34),
    exclude: 72,
    w: [14, 30],
    gap: [2, 10],
    kinds: [
      ['block', 0.7],
      ['stack', 0.2],
      ['slant', 0.1],
    ],
    detail: 2,
    winP: 0.16,
    dynP: 0.05,
    winCols: [PAL.amber, PAL.amberMid, PAL.amberDim, PAL.amberDim],
    par: 5,
  };
  const near = bakeCity(L, nearSpec, (P, r) => {
    const base = L.horizon;
    // hero flank towers
    drawTower(P, { x: -118, w: 28, h: 132, kind: 'block' }, base, nearSpec, r, []);
    drawTower(P, { x: 92, w: 24, h: 104, kind: 'block' }, base, nearSpec, r, []);
    // sign brackets on the hero towers
    P.rect(-90, base - 108, 3, 1, PAL.near.body);
    P.rect(-90, base - 90, 3, 1, PAL.near.body);
    P.rect(90, base - 92, 2, 1, PAL.near.body);
    P.rect(90, base - 80, 2, 1, PAL.near.body);
    // quay along the water
    P.rect(-WORLD, base - 3, WORLD * 2, 3, PAL.near.body);
    P.rect(-WORLD, base - 3, WORLD * 2, 1, PAL.near.rim);
    for (let x = -WORLD + ri(r, 4, 12); x < WORLD; x += ri(r, 14, 30)) {
      // keep the jetty's waterline clear of quay pilings
      if (x > 54 && x < 90) continue;
      P.rect(x, base - 5, 1, 2, PAL.near.body);
    }
    // the ronin and his jetty are painted live (eclipseScene) so the coat can
    // catch the wind and the piles can reach below the waterline
  });

  const water = bakeWater(L);
  const gr = rng(919);
  const gly = (n: number) => Array.from({ length: n }, () => Math.floor(gr() * GLYPHS.length));
  const signs: Sign[] = [
    { sprite: signSprite(gly(4), true, false, true), wx: -88, up: 118, layer: 'near', period: 9, phase: 0 },
    { sprite: signSprite(gly(4), false, true, false), wx: 27, up: 87, layer: 'mid', period: 11, phase: 2.1 },
    { sprite: signSprite(gly(2), true, false, false), wx: -70, up: 52, layer: 'mid', period: 8, phase: 4.2 },
    { sprite: signSprite(gly(3), true, false, false), wx: 84, up: 96, layer: 'near', period: 10, phase: 1.3 },
    { sprite: signSprite(gly(3), false, false, false), wx: -176, up: 70, layer: 'near', period: 12, phase: 3.3 },
    { sprite: signSprite(gly(2), false, true, false), wx: 150, up: 46, layer: 'near', period: 9.5, phase: 5.1 },
  ];

  /*
   * The ronin stands at the seaward end of a 24 px jetty. His feet rest on the
   * quay's middle row (horizon − 2), the deck edge is one row lower, and the
   * piles leave the deck at the waterline — so the whole silhouette plus the
   * deck sit clear of the near flank towers behind and the rail below.
   */
  const pier: Pier = {
    x: RONIN_X - 4,
    w: PIER_W,
    deckY: L.horizon - 2,
    posts: [3, 11, 19].map((d) => RONIN_X - 4 + d),
  };

  return {
    L,
    sky,
    ...pyr,
    far,
    mid,
    near,
    ...water,
    signs,
    ronin: { x: RONIN_X, y: L.horizon - 19 },
    pier,
  };
}

/** Haze gradients (unit alpha; scaled by globalAlpha per frame). */
export function hazeGradients(g: CanvasRenderingContext2D, L: Layout) {
  const hz = PAL.haze;
  const high = g.createLinearGradient(0, 0, 0, L.horizon);
  high.addColorStop(0, css(hz, 0.35));
  high.addColorStop(0.7, css(hz, 0.9));
  high.addColorStop(1, css(hz, 0.6));
  const low = g.createLinearGradient(0, L.horizon - 72, 0, L.horizon);
  low.addColorStop(0, css(hex('#5a3d28'), 0));
  low.addColorStop(0.6, css(hex('#5a3d28'), 0.55));
  low.addColorStop(1, css(hex('#5a3d28'), 0.8));
  const glow = g.createLinearGradient(0, L.horizon - 40, 0, L.horizon);
  glow.addColorStop(0, css(hex('#7a4a26'), 0));
  glow.addColorStop(1, css(hex('#7a4a26'), 1));
  return { high, low, glow };
}

/** Mid-layer spec, also used for the hand-placed hero tower. */
const midSpec: LayerSpec = {
  seed: 23,
  pal: PAL.mid,
  env: () => 30,
  exclude: 0,
  w: [8, 20],
  gap: [0, 4],
  kinds: [['block', 1]],
  detail: 1,
  winP: 0.2,
  dynP: 0,
  winCols: [PAL.amberMid, PAL.amberDim],
  par: 3,
};
