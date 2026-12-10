/**
 * 场景 2 · 日蚀巨塔 — cyber-ruin pixel art with an HD-2D light pass.
 *
 * Pipeline (Canvas2D only — instant first frame, no WebGL pitfalls):
 *   1. Art pass @ integer-scaled low res: two canvases, `color` (what you see)
 *      and `emit` (light sources only). Static layers are baked once per
 *      resize (world.ts); per frame we only blit them at integer parallax
 *      offsets and paint the few live pixels (ring, ridge glints, windows
 *      waking up, signs, beam, embers) plus the broken water reflection.
 *   2. Upscale `color` to the device canvas by an exact integer factor with
 *      nearest-neighbour sampling (crisp pixels, never stretched).
 *   3. HD pass at device resolution: drifting soft mist, two-scale bloom of
 *      `emit`, volumetric beam / corona / impact glow sprites, vignette.
 */
import type { FocusRenderer, SceneCreateOptions, SceneFrame } from '../types';
import { clamp, lerp, smoothstep } from '../types';
import { RONIN_BAND, RONIN_DRONE, RONIN_GLOW, RONIN_H, RONIN_INK, RONIN_ROWS, RONIN_WIND, ringPixels } from './sprites';
import { PAL, type RGB, TAU, beamSprite, breathe, css, ctx2d, fract, hex, makeCanvas, radialSprite, rng } from './util';
import { type Layout, type World, buildWorld, computeLayout, hazeGradients, sameLayout } from './world';

export const ECLIPSE_BACKDROP = 'linear-gradient(180deg, #100e0c 0%, #1d1712 45%, #33251a 70%, #0c0a09 100%)';

/** Session marks in the sky: world x offsets (kept clear of the ring). */
const LINE_X = [-52, 64, -88, 100, -31, 37, -112, 121, -70, 82, -140, 150, -165, 176];
const LINE_END = [0.5, 0.36, 0.62, 0.44, 0.3, 0.55, 0.4, 0.66, 0.48, 0.34, 0.58, 0.42, 0.52, 0.38];

interface Ember {
  life: number;
  phase: number;
  vx: number;
  vy: number;
  sway: number;
  hot: boolean;
}

const easeInOut = (t: number): number => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/* ────────────────────── ronin sprite, decoded once ────────────────────── */

interface Ink {
  x: number;
  y: number;
  c: RGB;
}
interface Mote extends Ink {
  a: number;
  e: number;
  core: boolean;
}

const RONIN_BODY: Ink[] = [];
const RONIN_MOTES: Mote[] = [];
/**
 * Tower-side contour of every row (full weight) plus the kasa's lit facets
 * (half weight) — what the falling beam catches on completion.
 */
const RONIN_RIM: { x: number; y: number; w: number }[] = [];
const RONIN_TAIL: Ink[][] = RONIN_WIND.map((frame) => frame.map(([x, y]) => ({ x, y, c: RONIN_BAND })));

RONIN_ROWS.forEach((row, y) => {
  let firstOpaque = true;
  for (let x = 0; x < row.length; x++) {
    const ch = row[x];
    if (ch === '.') continue;
    const g = RONIN_GLOW[ch];
    if (g) {
      RONIN_MOTES.push({ x, y, c: g.c, a: g.a, e: g.e, core: g.core });
      continue;
    }
    const c = RONIN_INK[ch];
    if (!c) continue;
    RONIN_BODY.push({ x, y, c });
    if (firstOpaque) RONIN_RIM.push({ x, y, w: 0.82 });
    else if (ch === 'K') RONIN_RIM.push({ x, y, w: 0.42 });
    firstOpaque = false;
  }
});

/**
 * Far-craft lanes: one lone mote drifting between the far and mid skylines.
 * Lit for `travel` of every `period`, crossing only the middle of the frame,
 * at 10–13 art px/s — slower than any meter in the scene. Integer x, constant
 * alpha: it cannot strobe. `flow` freezes it under pause; `reduced` hides it.
 */
interface Craft {
  up: number;
  from: number;
  to: number;
  period: number;
  travel: number;
  phase: number;
}
const CRAFT: Craft[] = [
  { up: 96, from: 0.9, to: 0.34, period: 34, travel: 15, phase: 0.04 },
  { up: 57, from: 0.1, to: 0.56, period: 46, travel: 19, phase: 0.62 },
];

/** Jetty ink: one step lighter than the quay, so the deck edge reads. */
const PIER_EDGE = hex('#2f241a');
const PIER_BODY = hex('#16110d');
const PIER_POST = hex('#0e0b08');
const PIER_REFL = hex('#261d16');

export function createEclipseScene(canvas: HTMLCanvasElement, opts: SceneCreateOptions): FocusRenderer | null {
  const main = canvas.getContext('2d', { alpha: false });
  if (!main) return null;
  const eco = opts.eco;

  let world: World | null = null;
  let L: Layout | null = null;
  let color = makeCanvas(1, 1);
  let cg = ctx2d(color);
  let emit = makeCanvas(1, 1);
  let eg = ctx2d(emit);
  let refl = makeCanvas(1, 1);
  let rg = ctx2d(refl);
  let reflE = makeCanvas(1, 1);
  let reg = ctx2d(reflE);
  let bloomA = makeCanvas(1, 1);
  let bA = bloomA.getContext('2d')!;
  let bloomB = makeCanvas(1, 1);
  let bB = bloomB.getContext('2d')!;
  let haze: ReturnType<typeof hazeGradients> | null = null;
  let vignette: CanvasGradient | null = null;
  let ring = ringPixels(12);
  const hasFilter = typeof bA.filter === 'string';

  const glow = radialSprite(128, PAL.glow);
  const mist = radialSprite(128, hex('#6a5040'));
  const beam = beamSprite(PAL.glow);

  const er = rng(555);
  const embers: Ember[] = Array.from({ length: eco ? 14 : 28 }, () => ({
    life: 2.4 + er() * 2.6,
    phase: er(),
    vx: (er() - 0.5) * (er() < 0.3 ? 16 : 7),
    vy: 4 + er() * 11,
    sway: 0.6 + er() * 1.4,
    hot: er() < 0.35,
  }));

  let finishT = 0;
  let wasFinished = false;

  const px = (g: CanvasRenderingContext2D, x: number, y: number, c: RGB, a: number, w = 1, h = 1) => {
    if (a <= 0.004) return;
    g.fillStyle = css(c, Math.min(1, a));
    g.fillRect(x, y, w, h);
  };
  const lit = (x: number, y: number, c: RGB, a: number, ea = a, w = 1, h = 1) => {
    px(cg, x, y, c, a, w, h);
    px(eg, x, y, c, ea, w, h);
  };

  function resize(w: number, h: number, dpr: number): void {
    const devW = Math.max(1, Math.round(w * dpr));
    const devH = Math.max(1, Math.round(h * dpr));
    if (canvas.width !== devW) canvas.width = devW;
    if (canvas.height !== devH) canvas.height = devH;
    const next = computeLayout(devW, devH, dpr);
    if (sameLayout(L, next) && world) return;
    L = next;
    world = buildWorld(L);
    ring = ringPixels(L.R);
    color = makeCanvas(L.W, L.H);
    cg = ctx2d(color);
    emit = makeCanvas(L.W, L.H);
    eg = ctx2d(emit);
    refl = makeCanvas(L.W, L.waterH);
    rg = ctx2d(refl);
    reflE = makeCanvas(L.W, L.waterH);
    reg = ctx2d(reflE);
    bloomA = makeCanvas(Math.ceil(L.W / 2), Math.ceil(L.H / 2));
    bA = bloomA.getContext('2d')!;
    bloomB = makeCanvas(Math.ceil(L.W / 4), Math.ceil(L.H / 4));
    bB = bloomB.getContext('2d')!;
    haze = hazeGradients(cg, L);
    const vr = Math.hypot(devW, devH) / 2;
    vignette = main!.createRadialGradient(devW / 2, devH * 0.46, vr * 0.35, devW / 2, devH * 0.46, vr * 1.05);
    vignette.addColorStop(0, 'rgba(6,5,4,0)');
    vignette.addColorStop(1, 'rgba(6,5,4,0.55)');
  }

  function render(f: SceneFrame): void {
    if (!world || !L || !haze) return;
    const W0 = world;
    const { W, H, S, cx, horizon, ringY, R, impactY, M, apexY } = L;

    /* ── state weights ─────────────────────────────────────────── */
    const t = f.reduced ? 0 : f.flow;
    if (f.status === 'finished') {
      if (!wasFinished) finishT = f.reduced ? 6 : 0;
      finishT += f.dt;
      wasFinished = true;
    } else {
      wasFinished = false;
      if (f.finish < 0.01) finishT = 0;
      else finishT += f.dt;
    }
    const act = clamp(f.run + f.pause, 0, 1);
    const sw = clamp(f.stopwatch, 0, 1);
    const cd = 1 - sw;
    const dim = 1 - 0.4 * f.pause;
    const prog = clamp(f.progress, 0, 1);
    const fin = clamp(f.finish, 0, 1);
    const swEnergy = Math.min(1, f.hours / 2);
    const energy = Math.max(cd * prog * act + sw * swEnergy * act, fin);

    // completion timeline
    const beamOn = fin * smoothstep(0, 0.5, finishT);
    const descend = easeInOut(clamp((finishT - 0.15) / 1.5, 0, 1));
    const reach = 1.55;
    const sinceHit = finishT - reach;
    const B = beamOn * (0.9 + 0.1 * breathe(t, 6.5));
    const swell = sinceHit > 0 ? 1 + 0.55 * Math.exp(-sinceHit / 1.4) * smoothstep(0, 0.35, sinceHit) : 1;

    const offOf = (par: number) => Math.round(-f.px * par);
    const oPyr = offOf(1);

    cg.globalCompositeOperation = 'source-over';
    cg.globalAlpha = 1;
    eg.globalCompositeOperation = 'source-over';
    eg.globalAlpha = 1;
    eg.clearRect(0, 0, W, H);

    /* ── 1. sky + today's session lines ────────────────────────── */
    cg.drawImage(W0.sky, 0, 0);
    const nLines = Math.min(LINE_X.length, Math.ceil(f.sessions - 0.001));
    for (let i = 0; i < nLines; i++) {
      const k = clamp(f.sessions - i, 0, 1);
      if (k < 0.01) continue;
      const x = cx + LINE_X[i];
      if (x < 0 || x >= W) continue;
      const end = Math.round(lerp(0, Math.max(L.safeTop + 12, (horizon - 40) * LINE_END[i] + (H - horizon) * 0.05), 1 - Math.pow(1 - k, 3)));
      // narrow screens: start under the header block, never through its text
      const y0 = L.narrow ? L.lineTop + (i % 3) * 5 : 0;
      if (end <= y0 + 8) continue;
      const a = 0.3 * k * dim;
      const fade = Math.max(8, L.safeTop * 0.8);
      const gr = cg.createLinearGradient(0, y0, 0, end);
      gr.addColorStop(0, css(PAL.amberMid, 0));
      gr.addColorStop(Math.min(0.9, fade / (end - y0)), css(PAL.amberMid, a * 0.35));
      gr.addColorStop(1, css(PAL.amberMid, a));
      cg.fillStyle = gr;
      cg.fillRect(x, y0, 1, end - y0);
      px(eg, x, end - 6, PAL.amberMid, a * 0.6, 1, 6);
      lit(x, end, PAL.amber, 0.75 * k * dim, 0.9 * k * dim);
    }

    /* ── 2. pyramid + ridge light that climbs with focus ───────── */
    cg.drawImage(W0.pyramid, oPyr - M, 0);
    {
      const base = 0.05 + 0.04 * (1 - f.idle);
      for (const p of W0.ridge) {
        const climb = clamp((energy - (1 - p.t)) * 9, 0, 1);
        const a = (base + 0.26 * climb * (1 - fin) + 0.5 * fin * clamp(descend * 1.2 - p.t * 0.2, 0, 1)) * dim;
        if (a < 0.02) continue;
        lit(p.x + oPyr - M, p.y, PAL.amber, a * 0.8, a * 0.55);
      }
      for (const b of W0.bands) {
        const a = (0.05 + 0.1 * energy + 0.12 * fin) * dim;
        px(cg, b.x0 + oPyr - M, b.y, PAL.amberDim, a, b.x1 - b.x0 + 1, 1);
        px(eg, b.x0 + oPyr - M, b.y, PAL.amberDim, a * 0.5, b.x1 - b.x0 + 1, 1);
      }
      lit(cx + oPyr, apexY, PAL.amberMid, (0.35 + 0.45 * energy + 0.2 * fin) * dim);
    }

    /* ── 3. high haze (thicker idle / paused, clears with focus) ─ */
    cg.globalAlpha = clamp(0.1 + 0.16 * f.idle + 0.18 * f.pause - 0.05 * energy, 0, 0.5);
    cg.fillStyle = haze.high;
    cg.fillRect(0, 0, W, horizon);
    cg.globalAlpha = 1;

    /* ── 4. the eclipse ring — a pixel dial ────────────────────── */
    {
      const N = ring.length;
      const idleA = (0.42 + 0.12 * breathe(t, 7.5)) * (1 - act) * (1 - fin);
      const baseA = Math.max(idleA, 0.55 * act, fin);
      const swA = 0.34 * sw * act * (1 - fin);
      const L_ = prog * N;
      const head = Math.floor(L_);
      const swHead = fract(f.hours) * N;
      for (let i = 0; i < N; i++) {
        const p = ring[i];
        const x = cx + p.x;
        const y = ringY + p.y;
        px(cg, x, y, PAL.ringOff, baseA);
        if (idleA > 0.01) lit(x, y, PAL.amberDim, idleA * 0.45, idleA * 0.3);
        // countdown: pixels fade in one by one, clockwise from 12
        let a = clamp(L_ - i, 0, 1) * cd * act;
        // stopwatch: whole ring softly present
        a = Math.max(a, swA);
        // stopwatch: a single bead travels one lap per hour, short tail
        if (sw > 0.01 && act > 0.01) {
          let d = swHead - i;
          if (d < -1) d += N;
          const bead = d >= -1 && d < 0 ? d + 1 : d >= 0 && d < 5 ? 1 - d / 5 : 0;
          a = Math.max(a, bead * sw * act);
        }
        a = Math.max(a, fin) * dim;
        if (a < 0.01) continue;
        const hot = (cd * act > 0.5 && i === head - 1 && prog < 0.999) || fin > 0.5;
        lit(x, y, hot ? PAL.amberHi : PAL.amber, a, a);
      }
      // stopwatch: one quiet mark outside the ring per completed hour
      if (sw > 0.01 && act > 0.01) {
        const hrs = Math.min(12, Math.floor(f.hours + 1e-6));
        for (let k = 0; k < hrs; k++) {
          const an = (k / 12) * TAU;
          const hx = cx + Math.round(Math.sin(an) * (R + 4));
          const hy = ringY - Math.round(Math.cos(an) * (R + 4));
          lit(hx, hy, PAL.amberMid, 0.75 * sw * act * dim, 0.5 * sw * act * dim);
        }
      }
      // completion: crosshair core inside the ring
      if (B > 0.01) {
        const hw = R - 3;
        lit(cx - hw, ringY, PAL.amberMid, 0.55 * B, 0.6 * B, hw * 2 + 1, 1);
        lit(cx - 1, ringY - 1, PAL.amberHi, 0.8 * B, 1 * B, 3, 3);
      }
    }

    /* ── 5. city: far → haze → mid → glow → near ───────────────── */
    const layer = (Lr: World['far'], emitA: number) => {
      const o = offOf(Lr.par) - M;
      cg.drawImage(Lr.color, o, 0);
      eg.globalAlpha = emitA;
      eg.drawImage(Lr.emit, o, 0);
      eg.globalAlpha = 1;
      // windows that wake up as focus accumulates
      for (const d of Lr.dyn) {
        const a = clamp((energy * 1.1 - d.th) * 7, 0, 1) * dim;
        if (a < 0.02) continue;
        const x = d.x + o;
        if (x < 0 || x >= W) continue;
        lit(x, d.y, d.c, a, a);
      }
      return o;
    };
    const signLayer = (which: 'mid' | 'near', o: number) => {
      for (const s of W0.signs) {
        if (s.layer !== which) continue;
        const a = (0.7 + 0.22 * breathe(t, s.period, s.phase)) * dim * (0.9 + 0.1 * energy);
        const x = cx + M + s.wx + o;
        const y = horizon - s.up;
        cg.globalAlpha = a;
        cg.drawImage(s.sprite, x, y);
        eg.globalAlpha = a * 0.9;
        eg.drawImage(s.sprite, x, y);
      }
      cg.globalAlpha = 1;
      eg.globalAlpha = 1;
    };

    layer(W0.far, 0.6 * dim);
    cg.globalAlpha = clamp(0.32 + 0.12 * f.pause + 0.08 * f.idle, 0, 0.6);
    cg.fillStyle = haze.low;
    cg.fillRect(0, horizon - 72, W, 72);
    cg.globalAlpha = 1;

    // one lone craft gliding the gap between the far and mid skylines
    if (!f.reduced) {
      for (const c of CRAFT) {
        const visible = c.travel / c.period;
        const cyc = fract(t / c.period + c.phase);
        if (cyc >= visible) continue;
        const u = cyc / visible;
        const x = Math.round(lerp(c.from * W, c.to * W, u));
        const y = horizon - c.up;
        // a long, even fade at both ends — no pop-in, no blink
        const fade = smoothstep(0, 0.16, u) * (1 - smoothstep(0.78, 1, u));
        const a = 0.5 * fade * dim;
        if (a < 0.02) continue;
        const tail = c.to > c.from ? -1 : 1;
        px(cg, x, y, PAL.amberDim, a);
        px(cg, x, y - 1, PAL.amberFaint, a * 0.5);
        px(cg, x + tail, y, PAL.amberFaint, a * 0.4);
        px(cg, x + tail * 2, y, PAL.amberFaint, a * 0.18);
        px(eg, x, y, PAL.amberDim, a * 0.4);
      }
    }

    const oMid = layer(W0.mid, 0.9 * dim);
    signLayer('mid', oMid);
    cg.globalAlpha = (0.12 + 0.06 * energy) * dim;
    cg.fillStyle = haze.glow;
    cg.fillRect(0, horizon - 40, W, 40);
    cg.globalAlpha = 1;

    const oNear = layer(W0.near, 1 * dim);
    signLayer('near', oNear);
    // the ronin on the jetty: tilted kasa, billowing cape tail, curved glowing
    // katana, restrained cyber nodes + hover drone, and tower-side beam rim
    {
      const rx = cx + M + W0.ronin.x + oNear - 3;
      const ry = W0.pier.deckY - RONIN_H;
      for (const p of RONIN_BODY) px(cg, rx + p.x, ry + p.y, p.c, 1);
      const wf = Math.floor(fract(t / 6) * RONIN_TAIL.length) % RONIN_TAIL.length;
      for (const p of RONIN_TAIL[wf]) px(cg, rx + p.x, ry + p.y, p.c, 1);
      const br = 0.86 + 0.14 * breathe(t, 8);
      const coreK = Math.max(0.8 + 0.2 * energy, fin);
      const coreHot = fin > 0.5;
      for (const m of RONIN_MOTES) {
        const k = (m.core ? coreK : 1) * br * dim;
        const c = m.core && coreHot && m.c === PAL.amber ? PAL.amberHi : m.c;
        lit(rx + m.x, ry + m.y, c, m.a * k, m.e * k);
      }
      // drone: 1 px bob on a 9 s sine (integer steps, frozen by pause/reduced)
      const bob = Math.round(Math.sin((t / 9) * TAU) * 0.9);
      const dA = (0.64 + 0.18 * energy) * br * dim;
      for (const [dx, dy] of RONIN_DRONE) lit(rx + dx, ry + dy + bob, PAL.amberMid, dA, dA * 0.65);
      const rimA = (0.12 * energy + 0.52 * B * smoothstep(0, 0.6, sinceHit)) * dim;
      if (rimA > 0.02) for (const p of RONIN_RIM) lit(rx + p.x, ry + p.y, PAL.amberMid, rimA * p.w, rimA * p.w * 0.45);
    }

    /* ── 6. the beam (above water; its reflection comes for free) ─ */
    const beamBot = Math.round(lerp(ringY, impactY, descend));
    if (B > 0.01) {
      const top = ringY + R + 1;
      if (beamBot > top) {
        lit(cx, top, PAL.amberHi, 0.95 * B, 1 * B, 1, beamBot - top);
        lit(cx - 1, top, PAL.amber, 0.4 * B, 0.55 * B, 1, beamBot - top);
        lit(cx + 1, top, PAL.amber, 0.4 * B, 0.55 * B, 1, beamBot - top);
      }
      // faint shaft rising above the ring, fading out well below the island
      const beamCeil = L.safeTop + 10;
      const upTop = Math.max(beamCeil, ringY - R - Math.round((ringY - R - beamCeil) * descend));
      const upBot = ringY - R - 1;
      if (upBot > upTop) {
        const gr = cg.createLinearGradient(0, upTop, 0, upBot);
        gr.addColorStop(0, css(PAL.amber, 0));
        gr.addColorStop(1, css(PAL.amber, 0.7 * B));
        cg.fillStyle = gr;
        cg.fillRect(cx, upTop, 1, upBot - upTop);
        eg.fillStyle = gr;
        eg.fillRect(cx, upTop, 1, upBot - upTop);
      }
    }

    /* ── 7. water + broken reflection ──────────────────────────── */
    {
      const wh = L.waterH;
      rg.globalCompositeOperation = 'source-over';
      reg.globalCompositeOperation = 'source-over';
      rg.clearRect(0, 0, W, wh);
      reg.clearRect(0, 0, W, wh);
      for (let j = 0; j < wh; j++) {
        const sy = horizon - 1 - Math.floor(j * 0.82);
        if (sy < 0) break;
        const amp = Math.min(3, 0.35 + j * 0.04);
        const dx = Math.round(Math.sin(j * 0.73 + t * 1.05) * amp + Math.sin(j * 0.21 - t * 0.55) * amp * 0.6);
        rg.drawImage(color, 0, sy, W, 1, dx, j, W, 1);
        reg.drawImage(emit, 0, sy, W, 1, dx, j, W, 1);
      }
      rg.globalCompositeOperation = 'destination-in';
      rg.drawImage(W0.mask, 0, 0);
      reg.globalCompositeOperation = 'destination-in';
      reg.drawImage(W0.mask, 0, 0);
      rg.globalCompositeOperation = 'source-over';
      reg.globalCompositeOperation = 'source-over';

      cg.drawImage(W0.water, 0, horizon);
      cg.globalAlpha = 0.5;
      cg.drawImage(refl, 0, horizon);
      cg.globalCompositeOperation = 'lighter';
      cg.globalAlpha = 0.55;
      cg.drawImage(reflE, 0, horizon);
      cg.globalCompositeOperation = 'source-over';
      eg.globalAlpha = 0.55;
      eg.drawImage(reflE, 0, horizon);
      cg.globalAlpha = 1;
      eg.globalAlpha = 1;
    }

    /* ── 7b. jetty: deck lip, piles into the water, broken reflection ──── */
    {
      const pi = W0.pier;
      const jx = cx + M + pi.x + oNear;
      px(cg, jx, pi.deckY, PIER_EDGE, dim, pi.w, 1);
      px(cg, jx, pi.deckY + 1, PIER_BODY, dim, pi.w, 1);
      // shade beneath the deck, so the jetty separates from the quay line
      px(cg, jx + 1, pi.deckY + 2, PAL.fig, 0.78 * dim, pi.w - 2, 1);
      for (let i = 0; i < pi.posts.length; i++) {
        const sx = cx + M + pi.posts[i] + oNear;
        px(cg, sx, horizon + 1, PIER_POST, dim, 1, 3);
        px(cg, sx, horizon + 4, PIER_POST, 0.55 * dim);
        // each pile trails a short, offset reflection — never a mirror line
        const sk = i % 2 === 0 ? 1 : -1;
        px(cg, sx + sk, horizon + 6, PIER_REFL, 0.34 * dim);
        px(cg, sx - sk, horizon + 9, PIER_REFL, 0.2 * dim);
      }
      // the curved blade leaves a broken warm shimmer at the waterline beneath it
      const mx = cx + M + W0.ronin.x + oNear + 1;
      const sk = Math.round(Math.sin(t * 0.7) * 0.6);
      px(cg, mx - 1 + sk, horizon + 2, PAL.amberMid, 0.3 * dim, 2, 1);
      px(cg, mx + 1 - sk, horizon + 5, PAL.amberFaint, 0.22 * dim);
      px(cg, mx - 2 + sk, horizon + 8, PAL.amberFaint, 0.14 * dim);
      px(eg, mx - 1 + sk, horizon + 2, PAL.amberMid, 0.18 * dim, 2, 1);
    }

    /* ── 8. impact: core, splash, ripples, rising embers ───────── */
    if (B > 0.01 && descend > 0.98) {
      const hitA = B * smoothstep(0, 0.4, sinceHit) * Math.min(1.4, swell);
      // beam core continues into the water surface
      lit(cx, horizon, PAL.amberHi, 0.9 * hitA, 1 * hitA, 1, impactY - horizon + 1);
      // splash: a low crown of pixel flames, slowly breathing
      for (let k = -4; k <= 4; k++) {
        const hk = Math.round((3.2 - Math.abs(k) * 0.7 + Math.sin(t * 1.7 + k * 1.9) * 0.8) * hitA);
        if (hk <= 0) continue;
        const a = (1 - Math.abs(k) / 5.5) * hitA;
        lit(cx + k, impactY - hk + 1, Math.abs(k) < 2 ? PAL.amberHi : PAL.amber, a * 0.85, a, 1, hk);
      }
      lit(cx - 6, impactY, PAL.amberMid, 0.6 * hitA, 0.7 * hitA, 13, 1);
      // ripples
      if (!f.reduced) {
        const P = 4.6;
        for (let k = 0; k < 3; k++) {
          const age = sinceHit - k * (P / 3);
          if (age < 0) continue;
          const u = fract(age / P);
          const rx = 4 + u * 36;
          const ry = rx * 0.2;
          const a = (1 - u) * (1 - u) * 0.45 * hitA;
          const steps = Math.round(rx * 2.4);
          for (let s = 0; s < steps; s++) {
            if (s % 3 === 2) continue;
            const an = (s / steps) * TAU;
            const x = cx + Math.round(Math.cos(an) * rx);
            const y = impactY + Math.round(Math.sin(an) * ry);
            if (y < horizon + 1) continue;
            lit(x, y, PAL.amberMid, a, a * 0.8);
          }
        }
      }
      // embers: a slow, continuous trickle — never a burst
      if (sinceHit > 0) {
        for (let i = 0; i < embers.length; i++) {
          const e = embers[i];
          const local = sinceHit - e.phase * e.life * 0.7;
          if (local < 0) continue;
          const tau = local % e.life;
          const u = tau / e.life;
          const x = Math.round(cx + e.vx * tau + Math.sin(tau * 1.3 + i) * e.sway);
          const y = Math.round(impactY - 1 - e.vy * tau + 0.6 * tau * tau);
          if (y > impactY + 1) continue;
          const a = Math.pow(1 - u, 1.4) * smoothstep(0, 0.12, u) * hitA;
          lit(x, y, e.hot && u < 0.45 ? PAL.amberHi : PAL.amber, a * 0.9, a);
        }
      }
    }

    /* ── 9. upscale to device (exact integer factor) ───────────── */
    const ox = L.ox;
    const oy = L.oy;
    main!.globalCompositeOperation = 'source-over';
    main!.globalAlpha = 1;
    main!.imageSmoothingEnabled = false;
    main!.drawImage(color, 0, 0, W, H, ox, oy, W * S, H * S);

    /* ── 10. HD pass ───────────────────────────────────────────── */
    const D = (y: number) => oy + y * S;
    const DX = (x: number) => ox + x * S;
    main!.imageSmoothingEnabled = true;

    // drifting mist banks (frozen while paused, thicker in idle / pause)
    {
      const mistA = (0.07 + 0.05 * f.idle + 0.07 * f.pause) * (eco ? 0.8 : 1);
      const bands: [number, number, number, number][] = [
        [horizon - 58, 30, 1.2, 0.9],
        [horizon - 26, 20, -0.8, 1.1],
        [horizon - 6, 12, 0.5, 0.8],
      ];
      const span = W + 240;
      for (let b = 0; b < (eco ? 2 : 3); b++) {
        const [y, hh, speed, k] = bands[b];
        for (let i = 0; i < 6; i++) {
          const base = ((i * 97 + b * 53 + t * speed * 1.6) % span + span) % span - 120;
          const ww = 150 + ((i * 37) % 60);
          main!.globalAlpha = mistA * k * (0.75 + 0.25 * Math.sin(i * 2.3 + b));
          main!.drawImage(mist, Math.round(DX(base - ww / 2)), Math.round(D(y - hh / 2)), Math.round(ww * S), Math.round(hh * S));
        }
      }
      main!.globalAlpha = 1;
    }

    // bloom of the emissive buffer — two radii
    main!.globalCompositeOperation = 'lighter';
    {
      const bw = bloomA.width;
      const bh = bloomA.height;
      bA.globalCompositeOperation = 'copy';
      if (hasFilter) bA.filter = 'blur(1.5px)';
      bA.imageSmoothingEnabled = true;
      bA.drawImage(emit, 0, 0, W / 2, H / 2);
      if (hasFilter) bA.filter = 'none';
      main!.globalAlpha = 0.85;
      main!.drawImage(bloomA, 0, 0, bw, bh, ox, oy, bw * 2 * S, bh * 2 * S);
      if (!eco) {
        const qw = bloomB.width;
        const qh = bloomB.height;
        bB.globalCompositeOperation = 'copy';
        if (hasFilter) bB.filter = 'blur(3px)';
        bB.imageSmoothingEnabled = true;
        bB.drawImage(emit, 0, 0, W / 4, H / 4);
        if (hasFilter) bB.filter = 'none';
        main!.globalAlpha = 0.6;
        main!.drawImage(bloomB, 0, 0, qw, qh, ox, oy, qw * 4 * S, qh * 4 * S);
      }
    }

    // eclipse corona — grows with focus, settles when paused
    {
      const a = (0.06 + 0.12 * energy + 0.2 * fin) * dim;
      const s = R * 7 * S;
      main!.globalAlpha = a;
      main!.drawImage(glow, DX(cx + 0.5) - s / 2, D(ringY + 0.5) - s / 2, s, s);
    }

    // volumetric beam + impact bloom + pyramid wash
    if (B > 0.01) {
      const yT = D(ringY - R - Math.round((ringY - R - L.safeTop - 10) * descend * 0.7));
      const yB = D(beamBot + 3);
      const xC = DX(cx + 0.5);
      main!.globalAlpha = 0.5 * B;
      main!.drawImage(beam, xC - 12 * S, yT, 24 * S, yB - yT);
      main!.globalAlpha = 0.18 * B;
      main!.drawImage(beam, xC - 48 * S, yT, 96 * S, yB - yT);
      if (descend > 0.98) {
        const hitA = B * smoothstep(0, 0.5, sinceHit) * swell;
        main!.globalAlpha = Math.min(1, 0.55 * hitA);
        main!.drawImage(glow, xC - 46 * S, D(impactY) - 9 * S, 92 * S, 18 * S);
        main!.globalAlpha = Math.min(1, 0.22 * hitA);
        main!.drawImage(glow, xC - 30 * S, D(impactY) - 26 * S, 60 * S, 40 * S);
      }
      main!.globalAlpha = 0.08 * B;
      main!.drawImage(glow, xC - 110 * S, D(apexY + 20) - 70 * S, 220 * S, 140 * S);
    }
    main!.globalCompositeOperation = 'source-over';
    main!.globalAlpha = 1;

    // vignette + pause hush
    if (vignette) {
      main!.fillStyle = vignette;
      main!.fillRect(0, 0, canvas.width, canvas.height);
    }
    if (f.pause > 0.01) {
      main!.fillStyle = `rgba(8,6,5,${(0.16 * f.pause).toFixed(3)})`;
      main!.fillRect(0, 0, canvas.width, canvas.height);
    }
  }

  return {
    resize,
    render,
    dispose() {
      world = null;
      L = null;
      for (const c of [color, emit, refl, reflE, bloomA, bloomB]) {
        c.width = 1;
        c.height = 1;
      }
    },
  };
}
