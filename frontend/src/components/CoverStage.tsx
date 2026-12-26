import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { readyCover, watchCover, type CoverImage } from './coverImage';
import { warmWindBatch, type WindBatch } from './windBatch';
import type { Print, RGB } from './etching';
import { cachedPalette, coverCrop, coverPalette } from './coverPalette';

export interface CoverStageProps {
  trackKey: string;
  src?: string;
  playing: boolean;
  wind: boolean;
  pixelPause: boolean;
  sleeve?: boolean;
  /** Pause artwork loading and stop dispersal while the music view is hidden. */
  visible?: boolean;
  /** Reports the sampled cover tint as an "r,g,b" string (null when unavailable). */
  onTintChange?: (tint: string | null) => void;
}

type Entry = 'emerge' | 'wind' | 'fade' | 'ready';
type Sleeve = { key: string; src?: string; image: CoverImage | null; shadow: RGB; entry: Entry };
interface Dispersal {
  gpu: boolean;
  redraw?: () => void;
  raf: number;
  t: number;
  last: number;
  speed: number;
  end: number;
  release?: () => void;
}

const SNAP = 240;         // integral texels for 12, 15 and 20 cells, including half-size flecks
const STRIDE = 14;        // Float32Array fields per fragment
const INHALE = 180;       // ms the old cover holds & contracts before the wavefront
const WAVE_END = 700;     // last detach time of the jagged BL→TR front
const PAD_TOP = 124;      // shards may drift up to ~120px above the cover…
const PAD_RIGHT = 34;     // …but never more than 34px right of it (lyrics column)
const MOSAIC = 24;
const RADIUS = 30;
const EASE = 'cubic-bezier(0.22,1,0.36,1)';
// A thumbnail has no room for a legible wave. Keep the same release timing
// on larger covers, scaling the number of fragments to the displayed artwork.
const windGrid = (size: number) => size < 96 ? 0 : size < 170 ? 12 : size < 285 ? 15 : 20;
const reducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
const smooth = (q: number) => (q <= 0 ? 0 : q >= 1 ? 1 : q * q * (3 - 2 * q));

/** Only the transient shards use this small crop; the still cover keeps its full resolution. */
function bakeSnapshot(img: CoverImage, size: number, sleeve: boolean): HTMLCanvasElement | null {
  const crop = coverCrop(img);
  if (!crop[2] || size <= 0) return null;
  const c = document.createElement('canvas');
  c.width = c.height = SNAP;
  const ctx = c.getContext('2d');
  if (!ctx) return null;
  // The snapshot and the resting sleeve share a silhouette, even mid-skip.
  if (sleeve) ctx.roundRect(0, 0, SNAP, SNAP, [SNAP * .05, SNAP * .14, SNAP * .05, SNAP * .14]);
  else ctx.roundRect(0, 0, SNAP, SNAP, SNAP * Math.min(.12, RADIUS / size));
  ctx.clip();
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, ...crop, 0, 0, SNAP, SNAP);
  return c;
}

export default function CoverStage({ trackKey, src, playing, wind, pixelPause, sleeve = false, visible = true, onTintChange }: CoverStageProps) {
  const [art, setArt] = useState<Sleeve | null>(() => {
    // A stamp can hand off both image and ink on first mount. Never
    // decode or read canvas pixels in render, or adopt another song's print.
    const image = visible && readyCover(src, trackKey);
    if (!image || (src && !(image instanceof HTMLImageElement))) return null;
    const palette = cachedPalette(image);
    return palette ? { key: trackKey, src, image, shadow: palette.accent, entry: 'ready' } : null;
  });
  const [slumber, setSlumber] = useState(false);
  const shadow = art?.shadow;

  const boxRef = useRef<HTMLDivElement>(null);
  const boxSize = useRef(0);
  const coreRef = useRef<HTMLDivElement>(null);
  const printRef = useRef<HTMLDivElement>(null);
  const dispRef = useRef<HTMLCanvasElement>(null);
  const looseRef = useRef<HTMLCanvasElement>(null);
  const batch = useRef<WindBatch | null>(undefined);
  const restoring = useRef(false);
  const [surfaceVersion, setSurfaceVersion] = useState(0);
  const mosaicRef = useRef<HTMLCanvasElement>(null);
  const lightRef = useRef<HTMLCanvasElement>(null);
  const paintedLight = useRef<{ canvas: HTMLCanvasElement; image: CoverImage; size: number } | null>(null);
  const prepared = useRef<ReturnType<typeof prepareWind>>(null);
  const disp = useRef<Dispersal | null>(null);
  const lastSwap = useRef(0);
  const resumed = useRef(!visible);
  const previousKey = useRef(trackKey);

  // Move the old sleeve to the canvas in the same paint as the title. A
  // second synchronous React commit here would block the first animation tick.
  function showLayer(phase: 'idle' | 'holding' | 'flight') {
    const cv = dispRef.current;
    const gpu = disp.current?.gpu;
    if (cv) cv.style.visibility = phase !== 'idle' && !gpu ? 'visible' : 'hidden';
    if (looseRef.current) looseRef.current.style.visibility = phase !== 'idle' && gpu ? 'visible' : 'hidden';
    if (boxRef.current) boxRef.current.dataset.wind = phase;
  }

  function stopWind() {
    if (!disp.current) return;
    // A decode already in flight can still finish after rotation or hiding.
    // Commit that image normally, without starting a second wave.
    if (disp.current.release) resumed.current = true;
    cancelAnimationFrame(disp.current.raf);
    disp.current = null;
    showLayer('idle');
    coreRef.current?.getAnimations().forEach(animation => animation.finish());
  }

  useLayoutEffect(() => {
    if (!visible || !boxRef.current) return;
    const observer = new ResizeObserver(([entry]) => {
      const size = Math.round(entry.contentRect.width);
      if (size === boxSize.current) return;
      boxSize.current = size;
      setSurfaceVersion(version => version + 1);
      prepared.current = null;
      // Portrait changes and switches to the small lyric header invalidate
      // the old canvas geometry. Finish the reveal instead of stretching it.
      stopWind();
    });
    observer.observe(boxRef.current);
    return () => observer.disconnect();
  }, [visible]);

  /* ── Wind dispersal along a jagged BL→TR front ── */
  function prepareWind(img: CoverImage, size: number) {
    const grid = windGrid(size);
    if (!grid) return null;
    const snap = bakeSnapshot(img, size, sleeve);
    if (!snap) return null;
    const sheet = document.createElement('canvas');
    sheet.width = sheet.height = SNAP;
    const attached = sheet.getContext('2d');
    if (!attached) return null;
    attached.drawImage(snap, 0, 0);
    const cell = size / grid, sc = SNAP / grid;
    const maxRight = size + PAD_RIGHT - 1;
    // [sx, sy, ss, x, y, ds, delay, dur, driftX, driftY, swayAmp, phase, tilt, sizeVar]
    const buf = new Float32Array(grid * grid * 4 * STRIDE);
    let n = 0, end = 0;
    const push = (sx: number, sy: number, ss: number, x: number, y: number, ds: number, diag: number, fleck: boolean) => {
      const o = n++ * STRIDE;
      const noise = Math.sin(x * 0.071 + y * 0.113) * 0.5 + Math.sin(x * 0.023 - y * 0.041) * 0.3 + (Math.random() - 0.5) * 0.4;
      const delay = INHALE + (WAVE_END - INHALE) * Math.max(0, Math.min(1, diag * 0.84 + noise * 0.12 + 0.04));
      const dur = (fleck ? 760 : 800) + Math.random() * 150;
      const sway = 6 + Math.random() * 6;
      const sizeVar = fleck ? 0.7 + Math.random() * 0.4 : 0.75 + Math.random() * 0.5;
      const reach = ds * sizeVar * 0.75 + sway * 0.71 + 2;
      const driftX = Math.max(0, Math.min(55 + Math.random() * 60, maxRight - x - reach));
      const driftY = Math.max(-(60 + Math.random() * 45), -(y + PAD_TOP - reach - 10));
      buf[o] = sx; buf[o + 1] = sy; buf[o + 2] = ss;
      buf[o + 3] = x; buf[o + 4] = y; buf[o + 5] = ds;
      buf[o + 6] = delay; buf[o + 7] = dur;
      buf[o + 8] = driftX; buf[o + 9] = driftY;
      buf[o + 10] = sway; buf[o + 11] = Math.random() * 6.2832;
      buf[o + 12] = (Math.random() * 2 - 1) * 0.244; // ±14°
      buf[o + 13] = sizeVar;
      end = Math.max(end, delay + dur);
    };
    for (let r = 0; r < grid; r++) for (let c = 0; c < grid; c++) {
      const diag = (c + (grid - 1 - r)) / (2 * (grid - 1)); // 0 bottom-left → 1 top-right
      if (Math.random() < 0.12) {
        // split into 2×2 smaller flecks
        for (let q = 0; q < 4; q++) {
          const fx = q & 1, fy = q >> 1;
          push(c * sc + fx * sc / 2, r * sc + fy * sc / 2, sc / 2,
            c * cell + (fx + 0.5) * cell / 2, r * cell + (fy + 0.5) * cell / 2, cell / 2, diag, true);
        }
      } else {
        push(c * sc, r * sc, sc, (c + 0.5) * cell, (r + 0.5) * cell, cell, diag, false);
      }
    }
    // Draw detached tiles in release order, over the intact part of the print.
    const order = Array.from({ length: n }, (_, i) => i * STRIDE).sort((a, b) => buf[a + 6] - buf[b + 6]);
    const dpr = Math.min(1.5, window.devicePixelRatio || 1);
    const width = Math.round((size + PAD_RIGHT) * dpr), height = Math.round((size + PAD_TOP) * dpr);
    const renderer = batch.current;
    const tiles = renderer?.prepare(snap, width, height, n);
    return { img, size, grid, sleeve, snap, sheet, attached, buf, n, end, order, renderer, tiles, width, height, dpr };
  }

  const startDispersal = (img: CoverImage, waitForCover = false): boolean => {
    const cv = dispRef.current, box = boxRef.current;
    if (!cv || !box) return false;
    const size = boxSize.current || box.clientWidth;
    const grid = windGrid(size);
    if (!grid) return false;
    const ctx = cv.getContext('2d');
    if (!ctx) return false;
    const cached = prepared.current;
    const wind = cached?.img === img && cached.size === size && cached.grid === grid &&
      cached.sleeve === sleeve && cached.renderer === batch.current ? cached : prepareWind(img, size);
    if (!wind) return false;
    // The flight punches holes in its sheet, even if a return interrupts it.
    prepared.current = null;
    // Late art may arrive halfway through the old sleeve's fade. Transfer
    // that opacity once or the intact first frame flashes back to full white.
    const core = coreRef.current;
    cv.style.opacity = core && !waitForCover ? getComputedStyle(core).opacity : '1';
    const { snap, sheet, attached, buf, n, end, order, width, height, dpr, renderer, tiles } = wind;
    if (cv.width !== width) cv.width = width;
    if (cv.height !== height) cv.height = height;
    if (looseRef.current) looseRef.current.style.opacity = cv.style.opacity;
    let released = 0, expired = 0, punched = 0;
    const state: Dispersal = { gpu: !!tiles && batch.current === renderer, raf: 0, t: 0, last: performance.now(), speed: 1, end };
    disp.current = state;
    showLayer(waitForCover ? 'holding' : 'flight');
    const half = size / 2;
    const frame = (now: number) => {
      state.t += Math.max(0, now - state.last) * state.speed;
      state.last = now;
      if (state.release) state.t = Math.min(INHALE, state.t);
      const t = state.t;
      if (t >= state.end || document.hidden) {
        disp.current = null;
        showLayer('idle');
        return;
      }
      const K = 1 - 0.015 * smooth(t / INHALE); // inhale: contract to 0.985 and hold
      const oy = PAD_TOP * dpr;
      if (state.gpu && renderer?.lost()) {
        state.gpu = false;
        showLayer(state.release ? 'holding' : 'flight');
      }
      const data = state.gpu && tiles?.data;
      if (!data) {
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, cv.width, cv.height);
      }
      if (t <= INHALE && data && tiles) {
        data.set([0, 0, -1, 1, half * dpr, oy + half * dpr, size * K * dpr, 0]);
        tiles.draw(1, .09 * Math.sin(Math.PI * t / INHALE));
      } else if (t <= INHALE) {
        ctx.setTransform(dpr * K, 0, 0, dpr * K, half * (1 - K) * dpr, oy + half * (1 - K) * dpr);
        ctx.drawImage(snap, 0, 0, SNAP, SNAP, 0, 0, size, size);
        const sheen = 0.09 * Math.sin(Math.PI * t / INHALE);
        const g = ctx.createLinearGradient(0, size, size, 0);
        g.addColorStop(0, 'rgba(255,255,255,0)');
        g.addColorStop(0.5, `rgba(255,255,255,${sheen.toFixed(3)})`);
        g.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.globalCompositeOperation = 'source-atop';
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, size, size);
        ctx.globalCompositeOperation = 'source-over';
      } else {
        while (released < n && buf[order[released] + 6] <= t) released++;
        let alpha = 1, at = 0;
        if (data) {
          for (let i = released; i < n; i++) {
            const o = order[i];
            data[at++] = buf[o] / SNAP;
            data[at++] = buf[o + 1] / SNAP;
            data[at++] = -buf[o + 2] / SNAP;
            data[at++] = 1;
            data[at++] = (half + (buf[o + 3] - half) * K) * dpr;
            data[at++] = oy + (half + (buf[o + 4] - half) * K) * dpr;
            data[at++] = buf[o + 5] * K * dpr;
            data[at++] = 0;
          }
        } else if (released < n) {
          while (punched < released) {
            const o = order[punched++];
            attached.clearRect(buf[o], buf[o + 1], buf[o + 2], buf[o + 2]);
          }
          ctx.setTransform(dpr * K, 0, 0, dpr * K, half * (1 - K) * dpr, oy + half * (1 - K) * dpr);
          ctx.drawImage(sheet, 0, 0, size, size);
        }
        for (let i = expired; i < released; i++) {
          const o = order[i];
          const p = (t - buf[o + 6]) / buf[o + 7];
          if (p >= 1) {
            if (i === expired) expired++;
            continue;
          }
          const bx = half + (buf[o + 3] - half) * K, by = half + (buf[o + 4] - half) * K;
          const e = p * p; // ease-in-quad: unhurried release
          const env = Math.sin(Math.PI * p) * Math.sin(buf[o + 11] + p * 5.0) * buf[o + 10] * 0.71;
          const x = bx + buf[o + 8] * e + env;
          const y = by + buf[o + 9] * e - 8 * p + env;
          const s = buf[o + 5] * K * (1 + (buf[o + 13] - 1) * smooth(p * 3)) * (1 - 0.3 * e);
          const a = buf[o + 12] * (0.3 + 0.7 * e);
          const cs = Math.cos(a) * dpr, sn = Math.sin(a) * dpr;
          const opacity = p < 0.55 ? 1 : 1 - smooth((p - 0.55) / 0.45);
          if (data) {
            data[at++] = buf[o] / SNAP;
            data[at++] = buf[o + 1] / SNAP;
            data[at++] = buf[o + 2] / SNAP;
            data[at++] = opacity;
            data[at++] = x * dpr;
            data[at++] = oy + y * dpr;
            data[at++] = cs * s;
            data[at++] = sn * s;
          } else {
            ctx.setTransform(cs, sn, -sn, cs, x * dpr, oy + y * dpr);
            if (opacity !== alpha) ctx.globalAlpha = alpha = opacity;
            ctx.drawImage(snap, buf[o], buf[o + 1], buf[o + 2], buf[o + 2], -s / 2, -s / 2, s, s);
          }
        }
        if (alpha !== 1) ctx.globalAlpha = 1;
        if (data && tiles) tiles.draw(at / 8);
      }
      state.raf = state.release && t >= INHALE ? 0 : requestAnimationFrame(frame);
    };
    state.redraw = () => {
      if (!state.raf) frame(state.last);
    };
    if (waitForCover) state.release = () => {
      state.release = undefined;
      if (!state.raf) {
        state.last = performance.now();
        state.raf = requestAnimationFrame(frame);
      }
    };
    frame(state.last);
    return true;
  };

  const commit = (img: CoverImage | null, inks?: Print['palette']) => {
    const now = performance.now();
    const quick = now - lastSwap.current < 300;
    lastSwap.current = now;
    const old = art?.image;
    const shadow = coverPalette(img, inks).accent;
    let entry: Entry;
    if (disp.current?.release) {
      entry = 'wind';
    } else if (!wind || art?.key === trackKey || reducedMotion() || resumed.current || document.hidden || (boxSize.current > 0 && boxSize.current < 96)) {
      entry = 'fade';
    } else if (disp.current) {
      disp.current.speed = 1.8; // mid-flight skip: hurry remaining shards along
      entry = 'fade';
    } else if (old && !quick && visible && startDispersal(old)) {
      entry = 'wind';
    } else {
      entry = old ? 'fade' : 'emerge';
    }
    resumed.current = false;
    prepared.current = null;
    setSlumber(false);
    setArt({ key: trackKey, src: img instanceof HTMLImageElement ? src : undefined, image: img, shadow, entry });
  };

  /* Start the intact cover's inhale alongside decoding. Never detach a tile until
     the replacement has loaded, even on a slow connection or a broken image. */
  useLayoutEffect(() => {
    const changed = previousKey.current !== trackKey;
    previousKey.current = trackKey;
    if (!visible) {
      resumed.current = true;
      return;
    }
    if (art && art.src === src && (src || art.key === trackKey)) {
      resumed.current = false;
      if (art.key !== trackKey) setArt({ ...art, key: trackKey });
      return;
    }
    const cancel = watchCover(src, trackKey, commit);
    if (changed && src && wind && !disp.current && !resumed.current && !document.hidden && !reducedMotion() &&
        art?.image && art.key !== trackKey && prepared.current?.img === art.image) {
      startDispersal(art.image, true);
    }
    return () => {
      cancel();
      if (disp.current?.release) stopWind();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trackKey, src, visible, wind, sleeve]);

  useLayoutEffect(() => {
    prepared.current = null;
    stopWind();
  }, [sleeve]);

  /* ── Reveal under the wave using only opacity and scale. ── */
  useLayoutEffect(() => {
    const el = coreRef.current;
    if (!el || !art) return;
    if (art.image instanceof HTMLCanvasElement) printRef.current?.replaceChildren(art.image);
    // The traveller is already revealing this image. A second scale/fade
    // would change its brightness and crop just after it landed.
    if (art.entry === 'ready' || (art.entry !== 'wind' && el.closest('[data-travelling]'))) return;
    if (art.entry === 'wind' && disp.current?.release) {
      disp.current.release();
      showLayer('flight');
    }
    if (art.entry === 'fade') el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220, easing: 'ease-out' });
    else if (art.entry === 'wind') el.animate([{ transform: 'scale(0.985)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }], { duration: 1000, delay: 320 - (disp.current?.t ?? 0), easing: EASE, fill: 'backwards' });
    else el.animate([{ transform: 'scale(1.025)', opacity: 0.4 }, { transform: 'scale(1)', opacity: 1 }], { duration: 800, easing: EASE });
    return () => el.getAnimations().forEach(animation => animation.cancel());
  }, [art?.image]);

  useEffect(() => {
    const canvas = looseRef.current;
    if (!canvas) return;
    const lost = (event: Event) => {
      event.preventDefault();
      prepared.current = null;
      batch.current = null;
      canvas.style.visibility = 'hidden';
      if (disp.current) {
        disp.current.gpu = false;
        showLayer(disp.current.release ? 'holding' : 'flight');
        disp.current.redraw?.();
      }
    };
    const restore = () => {
      batch.current = undefined;
      restoring.current = true;
      setSurfaceVersion(version => version + 1);
    };
    canvas.addEventListener('webglcontextlost', lost);
    canvas.addEventListener('webglcontextrestored', restore);
    return () => {
      canvas.removeEventListener('webglcontextlost', lost);
      canvas.removeEventListener('webglcontextrestored', restore);
      batch.current?.dispose();
      batch.current = undefined;
    };
  }, []);

  // Context creation, program linking and the cover upload must not all
  // compete for the same frame. A skip during warm-up can use the 2D path.
  useEffect(() => {
    if (!visible || !wind || !art?.image || reducedMotion() || batch.current !== undefined) return;
    let cancel: (() => void) | void;
    let idle = 0;
    const warm = () => {
      if (!looseRef.current || !windGrid(boxSize.current) || document.hidden) return;
      cancel = warmWindBatch(looseRef.current, renderer => {
        restoring.current = false;
        batch.current = renderer;
        const ready = prepared.current;
        if (!ready || !renderer || disp.current) return;
        ready.renderer = renderer;
        ready.tiles = renderer.prepare(ready.snap, ready.width, ready.height, ready.n);
      });
    };
    const timer = window.setTimeout(() => {
      if (!restoring.current && window.requestIdleCallback) idle = window.requestIdleCallback(warm, { timeout: 600 });
      else warm();
    }, restoring.current ? 0 : 1800);
    return () => {
      window.clearTimeout(timer);
      if (idle) window.cancelIdleCallback(idle);
      cancel?.();
    };
  }, [art, visible, wind, sleeve, surfaceVersion]);

  // Prepare just the currently displayed cover after its reveal, off the skip path.
  useEffect(() => {
    // A short visit to another page doesn't change the print or the grid.
    // Resize, layout changes, new art and context loss invalidate it above.
    if (!wind) prepared.current = null;
    if (!visible || !wind || !art?.image || reducedMotion()) return;
    if (prepared.current?.img === art.image && prepared.current.renderer === batch.current) return;
    const prepare = () => {
      const img = art.image;
      const size = boxSize.current;
      if (!img || !windGrid(size) || document.hidden) return;
      if (disp.current) {
        id = window.setTimeout(prepare, 100);
        return;
      }
      prepared.current = prepareWind(img, size);
    };
    let id = window.setTimeout(prepare, 1650);
    return () => window.clearTimeout(id);
  }, [art, visible, wind, sleeve, surfaceVersion]);

  // A 52px halo has no sharp detail. Blur a tiny copy once per sleeve/size,
  // leaving only opacity and transform for the compositor during playback.
  useLayoutEffect(() => {
    const canvas = lightRef.current;
    const image = art?.image;
    if (!canvas || !image) {
      paintedLight.current = null;
      return;
    }
    if (!visible || !boxSize.current) return;
    const last = paintedLight.current;
    if (last?.canvas === canvas && last.image === image && last.size === boxSize.current) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;
    const size = boxSize.current * 1.2;
    const scale = canvas.width / (size + 312);
    const inset = 156 * scale;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.save();
    ctx.beginPath();
    ctx.arc(canvas.width / 2, canvas.height / 2, size * scale / 2, 0, 2 * Math.PI);
    ctx.clip();
    ctx.drawImage(image, ...coverCrop(image), inset, inset, size * scale, size * scale);
    ctx.restore();
    ctx.save();
    const { halo } = coverPalette(image);
    ctx.globalAlpha = halo;
    ctx.filter = `blur(${(30 + 22 * halo) * scale}px) saturate(140%)`;
    ctx.globalCompositeOperation = 'copy';
    ctx.drawImage(canvas, 0, 0);
    ctx.restore();
    paintedLight.current = { canvas, image, size: boxSize.current };
  }, [art?.image, surfaceVersion, sleeve, visible]);

  /* ── Pause pixel slumber: 3s idle → mosaic ── */
  useEffect(() => {
    if (playing || !art || !pixelPause) { setSlumber(false); return; }
    if (!visible) return;
    const id = window.setTimeout(() => {
      const img = art.image;
      const m = mosaicRef.current?.getContext('2d');
      if (!m || !img) return;
      m.imageSmoothingEnabled = false;
      m.clearRect(0, 0, MOSAIC, MOSAIC);
      m.drawImage(img, ...coverCrop(img), 0, 0, MOSAIC, MOSAIC);
      setSlumber(true);
    }, 3000);
    return () => window.clearTimeout(id);
  }, [playing, art, visible, pixelPause]);

  /* ── Share the sampled cover tint (e.g. for the active lyric glow) ── */
  useEffect(() => {
    onTintChange?.(shadow ? `${shadow[0]},${shadow[1]},${shadow[2]}` : null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shadow]);

  useEffect(() => {
    if (!visible || !wind) stopWind();
    const onVisibility = () => {
      if (document.hidden) stopWind();
      else if (visible && wind) setSurfaceVersion(version => version + 1);
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, [visible, wind]);
  useEffect(() => () => { if (disp.current) cancelAnimationFrame(disp.current.raf); }, []);

  const pending = !!art && art.key !== trackKey; // old cover under new key: recede, never sit statically
  const activeArt = art?.src;
  const tint = shadow ? `${shadow[0]},${shadow[1]},${shadow[2]}` : '0,0,0';

  return (
    <div
      ref={boxRef}
      className="group/cover relative aspect-square w-full transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
      style={{ transform: sleeve ? undefined : playing ? 'translate3d(0,-3px,0) scale(1)' : 'translate3d(0,3px,0) scale(0.93)' }}
    >
      {activeArt && !sleeve && (
        <canvas ref={lightRef} width={96} height={96} aria-hidden
          className={`pointer-events-none absolute max-w-none transition-opacity duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${playing ? 'ad-cover-tide' : ''}`}
          style={{ inset: 'calc(-10% - 156px)', width: 'calc(120% + 312px)', height: 'calc(120% + 312px)', opacity: playing ? .39 : .2 }} />
      )}
      <div
        className="ad-cover-print relative h-full w-full overflow-hidden rounded-[min(12%,30px)] transition-shadow duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-data-[wind=flight]/cover:transition-none"
        style={{ boxShadow: playing ? `0 24px 56px -26px rgba(${tint},0.42)` : `0 14px 36px -24px rgba(${tint},0.22)` }}
      >
        {art ? (
          <div ref={coreRef} className="h-full w-full transition-opacity duration-300 group-data-[wind=holding]/cover:invisible"
            style={{ opacity: pending ? .58 : 1, transitionDelay: pending ? '110ms' : '0s' }}>
            {activeArt ? <img src={activeArt} alt="专辑封面" draggable={false} className="h-full w-full object-cover" />
              : art.image ? <div ref={printRef} role="img" aria-label="生成的曲目封套" className="ad-etching" />
              : <div key="still" role="img" aria-label="星轨封套" className="ad-etching ad-etching-still" />}
          </div>
        ) : (
          <div aria-hidden className={`absolute inset-0 ${!src ? 'ad-etching-still' : 'bg-white/[0.03]'}`} />
        )}
        <canvas ref={mosaicRef} width={MOSAIC} height={MOSAIC} aria-hidden
          className="pointer-events-none absolute inset-0 h-full w-full"
          style={{ imageRendering: 'pixelated', filter: 'saturate(0.72) brightness(0.92)',
            opacity: slumber && art && !pending ? 1 : 0,
            transition: `opacity ${slumber ? 1500 : 400}ms ${EASE}` }} />
      </div>
      <canvas ref={dispRef} aria-hidden className="pointer-events-none absolute left-0"
        style={{ top: -PAD_TOP, width: `calc(100% + ${PAD_RIGHT}px)`, height: `calc(100% + ${PAD_TOP}px)`, visibility: 'hidden' }} />
      <canvas ref={looseRef} aria-hidden className="ad-wind-tiles pointer-events-none absolute left-0"
        style={{ top: -PAD_TOP, width: `calc(100% + ${PAD_RIGHT}px)`, height: `calc(100% + ${PAD_TOP}px)`, visibility: 'hidden' }} />
    </div>
  );
}
