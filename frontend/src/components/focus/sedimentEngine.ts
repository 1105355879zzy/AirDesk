import type { FocusSessionRecord, PomodoroMode, PomodoroStatus } from '../../hooks/usePomodoro';
import { bandTone, clamp, glowSprite, mineralFor, mix, rgba, type Mineral, type RGB } from './minerals';
import { buildStrata, renderStrata, type StrataModel } from './strata';

export interface FocusLayout {
  w: number;
  h: number;
  portrait: boolean;
  cx: number;
  blockTop: number;
  numSize: number;
  groundBase: number;
}

export interface FrameInput {
  dt: number;
  status: PomodoroStatus;
  mode: PomodoroMode;
  elapsedMs: number;
  totalMs: number;
  /** Countdown minutes whose final dune is drawn as a faint ghost silhouette (null = none). */
  ghostMinutes: number | null;
  dialing: boolean;
  label: string;
  needsAttention: boolean;
  reduced: boolean;
  pureFocus: boolean;
}

const STEP = 3;
const BAND_MS = 25 * 60_000;
const SETTLE_S = 1.9;
const WHITE: RGB = [255, 255, 255];
const FONT = '"SF Pro Text", -apple-system, "HarmonyOS Sans SC", "PingFang SC", "MiSans", "Microsoft YaHei UI", sans-serif';

interface Grain { x: number; y: number; vx: number; vy: number; r: number; a: number; ph: number; idle: boolean }
interface Spark { x: number; y: number; vx: number; vy: number; t: number; life: number; r: number; a: number }
interface Mote { x: number; y: number; d: number; r: number; a: number; ph: number; sp: number }

const gauss = () => (Math.random() + Math.random() + Math.random() - 1.5) * 1.15;
const smooth = (q: number) => (q <= 0 ? 0 : q >= 1 ? 1 : q * q * (3 - 2 * q));
const approach = (v: number, to: number, rate: number, dt: number) => v + (to - v) * (1 - Math.exp(-rate * dt));
const mixTo = (a: RGB, b: RGB, k: number): RGB => mix(a, b, k);

export class SedimentEngine {
  layout: FocusLayout | null = null;

  private readonly canvas: HTMLCanvasElement;
  private readonly ctx: CanvasRenderingContext2D | null;
  private w = 0;
  private h = 0;
  private dpr = 1;
  private eco = false;
  private cols = 0;
  private hMax = 100;
  private slope = 0.3;
  private drift = 0;
  private t = 0;

  private hf = new Float32Array(0);
  private bump = new Float32Array(0);
  private target = new Float32Array(0);
  private inner = new Float32Array(0);
  private ghost = new Float32Array(0);
  private settleHf: Float32Array | null = null;
  private settleBase: Float32Array | null = null;
  private settleT = 0;

  private model: StrataModel | null = null;
  private cache: HTMLCanvasElement | null = null;
  private prevCache: HTMLCanvasElement | null = null;
  private fade = 1;
  private sessions: readonly FocusSessionRecord[] = [];
  private lastId: string | null = null;

  private grains: Grain[] = [];
  private sparks: Spark[] = [];
  private motes: Mote[] = [];
  private spawnAcc = 0;
  private twinkleAcc = 0;
  private streamY = 0;

  private mineral: Mineral = mineralFor('专注');
  private mineralKey = '';
  private tint: { base: RGB; glow: RGB; deep: RGB } = { base: [...this.mineral.base], glow: [...this.mineral.glow], deep: [...this.mineral.deep] };
  private sprite: HTMLCanvasElement | null = null;
  private moteSprite: HTMLCanvasElement | null = null;
  private ghostVol = 0;
  private ghostAlpha = 0;
  private labelAlpha = 1;
  private energy = 0.4;
  private finishPulse = 0;
  private veil: CanvasGradient | null = null;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
  }

  resize(w: number, h: number, dpr: number, eco: boolean): FocusLayout {
    this.w = w;
    this.h = h;
    this.dpr = dpr;
    this.eco = eco;
    this.canvas.width = Math.max(1, Math.round(w * dpr));
    this.canvas.height = Math.max(1, Math.round(h * dpr));
    const portrait = h > w;
    const numSize = portrait ? clamp(w * 0.25, 72, 168) : clamp(h * 0.2, 64, 150);
    const blockTop = portrait ? Math.max(92, h * 0.15) : Math.max(80, h * 0.125);
    const groundBase = portrait ? h * 0.845 : h * 0.87;
    this.hMax = portrait ? Math.min(w * 0.2, h * 0.15) : h * 0.18;
    this.slope = this.hMax / (w * 0.42);
    this.cols = Math.ceil(w / STEP) + 2;
    const n = this.cols;
    this.hf = new Float32Array(n);
    this.bump = new Float32Array(n);
    this.target = new Float32Array(n);
    this.inner = new Float32Array(n);
    this.ghost = new Float32Array(n);
    this.settleHf = null;
    this.grains = [];
    this.sparks = [];
    this.layout = { w, h, portrait, cx: w / 2, blockTop, numSize, groundBase };
    if (!this.streamY) this.streamY = blockTop + numSize + 96;
    if (this.ctx) {
      const v = this.ctx.createLinearGradient(0, 0, 0, h);
      v.addColorStop(0, 'rgba(7,8,11,0.62)');
      v.addColorStop(0.55, 'rgba(7,8,11,0.3)');
      v.addColorStop(1, 'rgba(7,8,11,0.2)');
      this.veil = v;
    }
    this.rebuildStrata(false);
    this.seedMotes();
    return this.layout;
  }

  setStreamOrigin(y: number) {
    this.streamY = y;
  }

  setSessions(sessions: readonly FocusSessionRecord[]) {
    const last = sessions.length ? sessions[sessions.length - 1].id : '';
    const grew = this.lastId !== null && last !== '' && last !== this.lastId;
    this.lastId = last;
    this.sessions = sessions;
    if (grew) this.beginSettle();
    this.rebuildStrata(grew);
  }

  dispose() {
    this.grains = [];
    this.sparks = [];
    this.motes = [];
    this.cache = null;
    this.prevCache = null;
    this.model = null;
  }

  /* ── model ─────────────────────────────────────────────── */

  private rebuildStrata(crossfade: boolean) {
    if (!this.layout) return;
    const cap = this.h * (this.layout.portrait ? 0.1 : 0.11);
    this.model = buildStrata(this.sessions, this.cols, STEP, this.w, this.layout.groundBase, cap);
    this.prevCache = crossfade ? this.cache : null;
    this.cache = renderStrata(this.model, this.w, this.h, this.dpr, this.eco);
    this.fade = crossfade ? 0 : 1;
  }

  private beginSettle() {
    if (!this.model) return;
    let peak = 0;
    const live = new Float32Array(this.cols);
    for (let i = 0; i < this.cols; i++) {
      live[i] = this.hf[i] + this.bump[i];
      if (live[i] > peak) peak = live[i];
    }
    this.finishPulse = 1;
    this.hf.fill(0);
    this.bump.fill(0);
    if (peak < 1) return;
    const base = this.model.surface.slice();
    this.settleHf = live;
    this.settleBase = base;
    this.settleT = 0;
    for (let k = 0; k < (this.eco ? 18 : 42); k++) {
      const i = Math.floor(Math.random() * this.cols);
      if (live[i] < 1) continue;
      this.sparks.push({ x: i * STEP, y: base[i] - live[i], vx: gauss() * 8, vy: -14 - Math.random() * 22, t: 0, life: 1 + Math.random() * 1.4, r: 0.8 + Math.random() * 1.4, a: 0.9 });
    }
  }

  private seedMotes() {
    if (!this.layout) return;
    const area = clamp((this.w * this.h) / (930 * 612), 0.6, 1.6);
    const count = Math.round((this.eco ? 26 : 72) * area);
    const top = 36;
    const bottom = this.layout.groundBase;
    this.motes = [];
    for (let i = 0; i < count; i++) {
      const q = Math.random();
      const d = q < 0.55 ? 0 : q < 0.88 ? 1 : 2;
      this.motes.push({
        x: Math.random() * this.w,
        y: top + Math.random() * (bottom - top),
        d,
        r: d === 0 ? 0.5 + Math.random() * 0.5 : d === 1 ? 1 + Math.random() * 0.7 : 2.6 + Math.random() * 1.6,
        a: d === 0 ? 0.25 + Math.random() * 0.3 : d === 1 ? 0.3 + Math.random() * 0.3 : 0.06 + Math.random() * 0.08,
        ph: Math.random() * Math.PI * 2,
        sp: 0.1 + Math.random() * 0.25,
      });
    }
  }

  /** Asymmetric dune cross-section (gentle windward left, steeper lee right) for volume V. */
  private profile(V: number, out: Float32Array): number {
    const H = Math.sqrt(Math.max(0, V) * this.slope);
    const W = H / this.slope;
    const cx = this.w / 2 + this.drift;
    const L = W * 1.25 + 1e-3;
    const R = W * 0.88 + 1e-3;
    for (let i = 0; i < this.cols; i++) {
      const d = i * STEP - cx;
      const u = d < 0 ? -d / L : d / R;
      if (u >= 1) out[i] = 0;
      else {
        const q = 1 - u;
        out[i] = H * q * q * (3 - 2 * q);
      }
    }
    return H;
  }

  private volumeFor(mode: PomodoroMode, elapsed: number, total: number): number {
    const cap = (this.hMax * this.hMax) / this.slope;
    if (mode === 'countdown') {
      const hf = this.hMax * (0.4 + 0.6 * Math.sqrt(clamp(total / (90 * 60_000), 0, 1)));
      return ((hf * hf) / this.slope) * clamp(total > 0 ? elapsed / total : 0, 0, 1);
    }
    return cap * (1 - Math.exp(-elapsed / (80 * 60_000)));
  }

  /* ── frame ─────────────────────────────────────────────── */

  frame(inp: FrameInput) {
    const ctx = this.ctx;
    const L = this.layout;
    const model = this.model;
    if (!ctx || !L || !model) return;
    const dt = inp.dt;
    this.t += dt;
    const t = this.t;
    const { w, h, cols } = this;
    const surf = model.surface;
    const reduced = inp.reduced;
    const running = inp.status === 'running';
    const paused = inp.status === 'paused';
    const active = running || paused;
    const finished = inp.status === 'finished';

    /* mineral atmosphere */
    const key = `${inp.label}|${inp.mode}`;
    if (key !== this.mineralKey || !this.sprite) {
      this.mineralKey = key;
      this.mineral = mineralFor(inp.label, inp.mode);
      this.sprite = glowSprite(this.mineral.glow);
      this.moteSprite = glowSprite(mix(this.mineral.glow, WHITE, 0.45));
    }
    const m = this.mineral;
    const kt = reduced ? 1 : 1 - Math.exp(-dt * 2.2);
    this.tint = { base: mixTo(this.tint.base, m.base, kt), glow: mixTo(this.tint.glow, m.glow, kt), deep: mixTo(this.tint.deep, m.deep, kt) };
    const tint = this.tint;

    this.energy = approach(this.energy, running ? 1 : paused ? 0.62 : finished ? 0.9 : 0.42, 1.6, dt);
    this.finishPulse *= Math.exp(-dt * 0.55);
    if (finished && inp.needsAttention) this.finishPulse = Math.max(this.finishPulse, 0.32 + (reduced ? 0 : 0.18 * Math.sin(t * 1.6)));
    this.labelAlpha = approach(this.labelAlpha, inp.pureFocus ? 0 : 1, 3, dt);
    if (this.fade < 1) this.fade = reduced ? 1 : Math.min(1, this.fade + dt / 1.6);
    if (this.fade >= 1) this.prevCache = null;

    /* live dune heightfield */
    this.drift = reduced ? 0 : Math.sin(t * 0.045) * w * 0.012;
    const V = active ? this.volumeFor(inp.mode, inp.elapsedMs, inp.totalMs) : 0;
    this.profile(V, this.target);
    const up = 1 - Math.exp(-dt * 3);
    const down = 1 - Math.exp(-dt * 1.1);
    const decay = Math.exp(-dt * 2.4);
    let H = 0;
    for (let i = 0; i < cols; i++) {
      const d = this.target[i] - this.hf[i];
      this.hf[i] = reduced ? this.target[i] : this.hf[i] + d * (d > 0 ? up : down);
      this.bump[i] *= decay;
      if (this.hf[i] > H) H = this.hf[i];
    }

    /* ghost silhouette of the dialed dune */
    const ghostOn = inp.ghostMinutes !== null && inp.mode === 'countdown' && (inp.status === 'idle' || active);
    if (ghostOn && inp.ghostMinutes !== null) {
      const gm = inp.ghostMinutes * 60_000;
      this.ghostVol = reduced ? this.volumeFor('countdown', gm, gm) : approach(this.ghostVol, this.volumeFor('countdown', gm, gm), 6, dt);
    }
    const gTarget = !ghostOn ? 0 : inp.dialing ? 1 : inp.status === 'idle' ? 0.62 : 0.2;
    this.ghostAlpha = approach(this.ghostAlpha, gTarget, inp.dialing ? 8 : 2.4, dt);

    /* particles */
    const cx = w / 2 + this.drift;
    const wind = Math.sin(t * 0.13) * 7 + Math.sin(t * 0.41 + 1) * 3;
    if (!reduced) {
      const rate = running ? (this.eco ? 24 : 56) : inp.status === 'idle' ? (this.eco ? 1.2 : 2.6) : 0;
      this.spawnAcc += rate * dt;
      const cap = this.eco ? 110 : 260;
      while (this.spawnAcc >= 1) {
        this.spawnAcc -= 1;
        if (this.grains.length >= cap) continue;
        const big = Math.random() < 0.08;
        const idle = !running;
        this.grains.push({
          x: cx + gauss() * 1.7,
          y: this.streamY + Math.random() * 6,
          vx: gauss() * 3,
          vy: 8 + Math.random() * 22,
          r: big ? 1.6 + Math.random() * 0.9 : 0.55 + Math.random() * 0.8,
          a: (0.5 + Math.random() * 0.5) * (idle ? 0.5 : 1),
          ph: Math.random() * Math.PI * 2,
          idle,
        });
      }
    } else {
      this.grains.length = 0;
    }

    if (!paused) {
      for (let i = this.grains.length - 1; i >= 0; i--) {
        const g = this.grains[i];
        g.vy = Math.min(g.vy + 560 * dt, 460);
        const fall = clamp((g.y - this.streamY) / 300, 0, 1.5);
        g.vx += (wind * fall - g.vx) * 0.8 * dt + Math.sin(t * 3 + g.ph) * 7 * fall * dt;
        g.x += g.vx * dt;
        g.y += g.vy * dt;
        const c = clamp(Math.round(g.x / STEP), 0, cols - 1);
        const top = surf[c] - this.hf[c] - this.bump[c];
        if (g.y >= top) {
          if (!g.idle) {
            for (let j = -3; j <= 3; j++) {
              const q = c + j;
              if (q >= 0 && q < cols) this.bump[q] += 0.09 * g.r * Math.exp((-j * j) / 4);
            }
          }
          if (Math.random() < (g.idle ? 0.5 : 0.2)) {
            this.sparks.push({ x: g.x, y: top - 1, vx: gauss() * 10, vy: -8 - Math.random() * 14, t: 0, life: 0.35 + Math.random() * 0.5, r: 0.6 + Math.random() * 0.9, a: 0.85 });
          }
          this.grains[i] = this.grains[this.grains.length - 1];
          this.grains.pop();
        }
      }
    }

    if (!reduced) {
      // crest sparkles on the dune + faint glints along the horizon
      this.twinkleAcc += dt * ((this.eco ? 5 : 12) * Math.min(1, H / 18) + (this.eco ? 1.2 : 3));
      while (this.twinkleAcc >= 1 && this.sparks.length < 160) {
        this.twinkleAcc -= 1;
        const c = Math.floor(Math.random() * cols);
        const onDune = this.hf[c] > 2;
        const y = onDune ? surf[c] - this.hf[c] + Math.random() * Math.min(this.hf[c], 10) : surf[c] - Math.random() * 2;
        if (!onDune && Math.random() < 0.5) continue;
        this.sparks.push({ x: c * STEP, y, vx: 0, vy: -2, t: 0, life: 0.6 + Math.random() * 0.9, r: 0.6 + Math.random() * (onDune ? 1.1 : 0.6), a: onDune ? 0.9 : 0.5 });
      }
      this.twinkleAcc = Math.min(this.twinkleAcc, 2);
      for (const mo of this.motes) {
        const f = mo.d === 0 ? 0.35 : mo.d === 1 ? 0.7 : 1.2;
        mo.x += (wind * 0.6 * f + Math.sin(t * mo.sp + mo.ph) * 4 * f) * dt;
        mo.y += (Math.cos(t * mo.sp * 0.8 + mo.ph) * 3 - 1.4 * f) * dt;
        if (mo.x < -24) mo.x = w + 20;
        else if (mo.x > w + 24) mo.x = -20;
        if (mo.y < 30) mo.y = L.groundBase - 8;
      }
    }
    for (let i = this.sparks.length - 1; i >= 0; i--) {
      const s = this.sparks[i];
      s.t += dt;
      s.vy += 26 * dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      if (s.t >= s.life) {
        this.sparks[i] = this.sparks[this.sparks.length - 1];
        this.sparks.pop();
      }
    }

    /* ── draw ───────────────────────────────────────────── */
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    ctx.clearRect(0, 0, w, h);
    if (this.veil) {
      ctx.fillStyle = this.veil;
      ctx.fillRect(0, 0, w, h);
    }

    const sc = clamp(Math.round(w / 2 / STEP), 0, cols - 1);
    const surfY = surf[sc];
    const breath = reduced ? 0.92 : 0.86 + 0.14 * Math.sin(t * 0.7);
    const lum = (0.5 + 0.5 * this.energy) * breath + this.finishPulse * 0.7;

    // Turrell light field rising from behind the horizon
    ctx.save();
    ctx.translate(w / 2, surfY);
    ctx.scale(1, L.portrait ? 0.62 : 0.46);
    const R = Math.max(w, h) * 0.72;
    const rg = ctx.createRadialGradient(0, 0, 0, 0, 0, R);
    rg.addColorStop(0, rgba(tint.glow, 0.2 * lum));
    rg.addColorStop(0.28, rgba(tint.base, 0.1 * lum));
    rg.addColorStop(0.65, rgba(tint.deep, 0.05 * lum));
    rg.addColorStop(1, rgba(tint.deep, 0));
    ctx.fillStyle = rg;
    ctx.fillRect(-R, -R, R * 2, R * 2);
    ctx.restore();

    ctx.globalCompositeOperation = 'lighter';
    this.drawMotes(ctx, t, false);
    const sprite = this.sprite;
    if (sprite) {
      ctx.globalAlpha = clamp(0.42 * lum, 0, 1);
      ctx.drawImage(sprite, w / 2 - w * 0.64, surfY - 18, w * 1.28, 36);
      ctx.globalAlpha = clamp(0.3 * lum, 0, 1);
      ctx.drawImage(sprite, w / 2 - w * 0.3, surfY - 6, w * 0.6, 12);
    }
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;

    // today's strata (cross-fading when a fresh layer is banked)
    if (this.prevCache) ctx.drawImage(this.prevCache, 0, 0, w, h);
    if (this.cache) {
      ctx.globalAlpha = smooth(this.fade);
      ctx.drawImage(this.cache, 0, 0, w, h);
      ctx.globalAlpha = 1;
    }
    const newest = model.strata[model.strata.length - 1];
    if (newest && this.finishPulse > 0.02) {
      ctx.globalCompositeOperation = 'lighter';
      this.tracePath(ctx, newest.top, 0, cols - 1);
      ctx.strokeStyle = rgba(newest.mineral.glow, 0.13 * this.finishPulse);
      ctx.lineWidth = 9;
      ctx.stroke();
      ctx.strokeStyle = rgba(mix(newest.mineral.glow, WHITE, 0.4), 0.55 * this.finishPulse);
      ctx.lineWidth = 1.3;
      ctx.stroke();
      ctx.globalCompositeOperation = 'source-over';
    }

    // ghost silhouette of the dialed dune
    if (this.ghostAlpha > 0.01 && this.ghostVol > 1) {
      this.profile(this.ghostVol, this.ghost);
      const [i0, i1] = this.span(this.ghost);
      if (i1 > i0) {
        const ga = this.ghostAlpha * (reduced || inp.dialing ? 1 : 0.8 + 0.2 * Math.sin(t * 1.1));
        this.duneShape(ctx, this.ghost, surf, i0, i1);
        ctx.fillStyle = rgba(tint.glow, 0.045 * ga);
        ctx.fill();
        ctx.globalCompositeOperation = 'lighter';
        this.topPath(ctx, this.ghost, surf, i0, i1);
        ctx.strokeStyle = rgba(tint.glow, 0.05 * ga);
        ctx.lineWidth = 7;
        ctx.stroke();
        ctx.strokeStyle = rgba(mix(tint.glow, WHITE, 0.3), 0.34 * ga);
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.globalCompositeOperation = 'source-over';
      }
    }

    // a banked dune sinking into its stratum
    if (this.settleHf && this.settleBase) {
      this.settleT += dt;
      const e = smooth(this.settleT / SETTLE_S);
      if (e >= 1 || reduced) this.settleHf = null;
      else {
        const sh = this.inner;
        let sp = 0;
        for (let i = 0; i < cols; i++) {
          sh[i] = this.settleHf[i] * (1 - e * 0.92);
          if (sh[i] > sp) sp = sh[i];
        }
        ctx.globalAlpha = 1 - e;
        this.drawDune(ctx, sh, this.settleBase, bandTone(m, 0), sp, true);
        ctx.globalAlpha = 1;
      }
    }

    // live dune with 25-minute agate banding
    if (H > 0.4) {
      const shown = this.target;
      for (let i = 0; i < cols; i++) shown[i] = this.hf[i] + this.bump[i];
      const K = active ? Math.min(12, Math.floor(inp.elapsedMs / BAND_MS)) : 0;
      this.drawDune(ctx, shown, surf, bandTone(this.tintMineral(), K), H + 2, true);
      for (let j = K - 1; j >= 0; j--) {
        const Hj = this.profile(this.volumeFor(inp.mode, (j + 1) * BAND_MS, inp.totalMs), this.inner);
        for (let i = 0; i < cols; i++) if (this.inner[i] > this.hf[i]) this.inner[i] = this.hf[i];
        this.drawDune(ctx, this.inner, surf, bandTone(this.tintMineral(), j), Math.min(Hj, H), false);
      }
    }

    // falling grains, impact sparks, crest glints
    ctx.globalCompositeOperation = 'lighter';
    if (sprite) {
      for (const g of this.grains) {
        const a = paused ? g.a * (0.4 + 0.42 * Math.sin(t * 2.6 + g.ph)) : g.a;
        const s = g.r * 7;
        const stretch = paused ? 1 : 1 + g.vy / 420;
        ctx.globalAlpha = clamp(a, 0, 1);
        ctx.drawImage(sprite, g.x - s / 2, g.y - (s * stretch) / 2, s, s * stretch);
      }
      for (const sp of this.sparks) {
        const a = sp.a * Math.sin((Math.PI * sp.t) / sp.life);
        const s = sp.r * 8;
        ctx.globalAlpha = clamp(a, 0, 1);
        ctx.drawImage(sprite, sp.x - s / 2, sp.y - s / 2, s, s);
      }
    }
    this.drawMotes(ctx, t, true);
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;

    if (this.labelAlpha > 0.01) this.drawLabels(ctx, model);
  }

  /* ── draw helpers ─────────────────────────────────────── */

  private tintMineral(): Mineral {
    return { id: this.mineral.id, zh: this.mineral.zh, base: this.tint.base, glow: this.tint.glow, deep: this.tint.deep };
  }

  private span(hs: Float32Array): [number, number] {
    let i0 = -1;
    let i1 = -1;
    for (let i = 0; i < hs.length; i++) {
      if (hs[i] > 0.15) {
        if (i0 < 0) i0 = i;
        i1 = i;
      }
    }
    return [Math.max(0, i0 - 1), Math.min(hs.length - 1, i1 + 1)];
  }

  private tracePath(ctx: CanvasRenderingContext2D, ys: Float32Array, i0: number, i1: number) {
    ctx.beginPath();
    ctx.moveTo(i0 * STEP, ys[i0]);
    for (let i = i0 + 1; i <= i1; i++) ctx.lineTo(i * STEP, ys[i]);
  }

  private topPath(ctx: CanvasRenderingContext2D, hs: Float32Array, base: Float32Array, i0: number, i1: number) {
    ctx.beginPath();
    ctx.moveTo(i0 * STEP, base[i0] - hs[i0]);
    for (let i = i0 + 1; i <= i1; i++) ctx.lineTo(i * STEP, base[i] - hs[i]);
  }

  private duneShape(ctx: CanvasRenderingContext2D, hs: Float32Array, base: Float32Array, i0: number, i1: number) {
    this.topPath(ctx, hs, base, i0, i1);
    for (let i = i1; i >= i0; i--) ctx.lineTo(i * STEP, base[i] + 0.5);
    ctx.closePath();
  }

  private drawDune(
    ctx: CanvasRenderingContext2D,
    hs: Float32Array,
    base: Float32Array,
    tone: ReturnType<typeof bandTone>,
    H: number,
    outer: boolean,
  ) {
    const [i0, i1] = this.span(hs);
    if (i1 <= i0) return;
    const sc = clamp(Math.round(this.w / 2 / STEP), 0, this.cols - 1);
    const y1 = base[sc] + 1;
    const y0 = y1 - Math.max(4, H) - 2;
    const prevAlpha = ctx.globalAlpha;
    this.duneShape(ctx, hs, base, i0, i1);
    const g = ctx.createLinearGradient(0, y0, 0, y1);
    g.addColorStop(0, rgba(tone.top, 0.98));
    g.addColorStop(0.42, rgba(tone.body, 0.98));
    g.addColorStop(1, rgba(tone.foot, 0.99));
    ctx.fillStyle = g;
    ctx.fill();
    this.topPath(ctx, hs, base, i0, i1);
    if (outer) {
      ctx.globalCompositeOperation = 'lighter';
      ctx.strokeStyle = rgba(this.tint.glow, 0.075);
      ctx.lineWidth = 8;
      ctx.stroke();
      ctx.strokeStyle = rgba(mix(this.tint.glow, WHITE, 0.35), 0.5);
      ctx.lineWidth = 1.1;
      ctx.stroke();
      ctx.globalCompositeOperation = 'source-over';
    } else {
      ctx.strokeStyle = rgba(tone.vein, 0.22);
      ctx.lineWidth = 0.8;
      ctx.stroke();
    }
    ctx.globalAlpha = prevAlpha;
  }

  private drawMotes(ctx: CanvasRenderingContext2D, t: number, near: boolean) {
    const sprite = this.moteSprite;
    if (!sprite) return;
    const boost = 0.65 + 0.55 * this.energy + this.finishPulse * 0.5;
    for (const mo of this.motes) {
      if ((mo.d === 2) !== near) continue;
      const tw = 0.6 + 0.4 * Math.sin(t * mo.sp * 3 + mo.ph);
      const s = mo.r * (near ? 10 : 7);
      ctx.globalAlpha = clamp(mo.a * tw * boost, 0, 1);
      ctx.drawImage(sprite, mo.x - s / 2, mo.y - s / 2, s, s);
    }
  }

  private drawLabels(ctx: CanvasRenderingContext2D, model: StrataModel) {
    const a = this.labelAlpha;
    const x = this.w - 22;
    const c = clamp(Math.round(x / STEP), 0, this.cols - 1);
    ctx.font = `300 10px ${FONT}`;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    const spaced = ctx as CanvasRenderingContext2D & { letterSpacing?: string };
    if ('letterSpacing' in spaced) spaced.letterSpacing = '2px';
    const n = model.strata.length;
    model.strata.forEach((s, idx) => {
      const th = s.bottom[c] - s.top[c];
      if (th < 7) return;
      const hot = idx === n - 1 ? this.finishPulse : 0;
      ctx.fillStyle = `rgba(232,228,218,${(a * (0.3 + 0.4 * hot)).toFixed(3)})`;
      ctx.fillText(`${s.label}  ${s.minutes}′`, x, (s.top[c] + s.bottom[c]) / 2 + 0.5);
    });
    const sy = model.surface[c] - 16;
    ctx.fillStyle = `rgba(232,228,218,${(a * 0.26).toFixed(3)})`;
    if (n > 0) {
      const tm = model.totalMinutes;
      const dur = tm >= 60 ? `${Math.floor(tm / 60)}h ${tm % 60}′` : `${tm}′`;
      ctx.fillText(`今日 · ${n} 层 · ${dur}`, x, sy);
    } else {
      ctx.fillStyle = `rgba(232,228,218,${(a * 0.17).toFixed(3)})`;
      ctx.fillText('今日地层 · 尚待沉积', x, model.bedrock[c] + 22);
    }
    if ('letterSpacing' in spaced) spaced.letterSpacing = '0px';
  }
}
