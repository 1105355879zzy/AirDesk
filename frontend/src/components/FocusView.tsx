import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import type { MediaState } from '../types/airdesk';
import type { PomodoroKind, PomodoroMode, UsePomodoroResult } from '../hooks/usePomodoro';
import { approach, clamp, type FocusRenderer, type FocusSceneId, type SceneFrame } from './focus/types';
import { DEFAULT_SCENE, SCENE_STORAGE_KEY, isSceneId, sceneDef, sceneReady } from './focus/scenes';
import { readFocusPreview, usePreviewPomodoro } from './focus/preview';
import FocusDigits from './focus/FocusDigits';
import { SceneButton, SceneDot, SceneRule, SceneSlash, SceneSwitch, TEXT } from './focus/FocusChrome';

export interface FocusViewProps {
  pomodoro: UsePomodoroResult;
  media: MediaState;
  visible: boolean;
  ecoMode: boolean;
  pureFocus: boolean;
  onOpenMusic: () => void;
}

const RAIL_TICKS = [5, 15, 25, 45, 60, 90, 120, 180];
const LABEL_PRESETS = ['专注', '学习', '编码', '阅读', '写作', '休息'];
const MAX_MIN = 180;
const SQ_MAX = Math.sqrt(MAX_MIN);
const HOUR_MS = 3_600_000;
const CALM_AFTER_MS = 7000;

const minToT = (m: number): number => (Math.sqrt(clamp(m, 1, MAX_MIN)) - 1) / (SQ_MAX - 1);
const tToMin = (t: number): number => {
  const s = 1 + clamp(t, 0, 1) * (SQ_MAX - 1);
  return s * s;
};

function snapMin(raw: number): { m: number; snapped: boolean } {
  let best = RAIL_TICKS[0];
  for (const t of RAIL_TICKS) if (Math.abs(t - raw) < Math.abs(best - raw)) best = t;
  if (Math.abs(best - raw) <= Math.max(1.5, best * 0.06)) return { m: best, snapped: true };
  return { m: clamp(Math.round(raw), 1, MAX_MIN), snapped: false };
}

function fmt(totalSec: number): string {
  const s = Math.max(0, Math.floor(totalSec));
  const h = Math.floor(s / 3600);
  const mm = Math.floor((s % 3600) / 60);
  const ss = String(s % 60).padStart(2, '0');
  return h > 0 ? `${h}:${String(mm).padStart(2, '0')}:${ss}` : `${String(mm).padStart(2, '0')}:${ss}`;
}

function readScene(): FocusSceneId {
  const fromUrl = readFocusPreview()?.scene;
  if (fromUrl) return fromUrl;
  try {
    const v = window.localStorage.getItem(SCENE_STORAGE_KEY);
    if (isSceneId(v)) return v;
  } catch {
    /* storage unavailable */
  }
  return DEFAULT_SCENE;
}

interface Box {
  w: number;
  h: number;
  narrow: boolean;
  rowY: number;
  railY: number;
}

function computeBox(w: number, h: number): Box {
  const rowY = h - 88;
  return { w, h, narrow: w < 480, rowY, railY: rowY - 54 };
}

export default function FocusView({ pomodoro: realPomodoro, media, visible, ecoMode, pureFocus, onOpenMusic }: FocusViewProps) {
  const pomodoro = usePreviewPomodoro(realPomodoro);
  const preview = useMemo(readFocusPreview, []);
  const showUi = preview?.ui ?? true;

  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<FocusRenderer | null>(null);
  const boxRef = useRef<Box | null>(null);

  const [box, setBox] = useState<Box | null>(null);
  const [sceneId, setSceneId] = useState<FocusSceneId>(readScene);
  const activeId: FocusSceneId = sceneReady(sceneId) ? sceneId : DEFAULT_SCENE;
  const scene = sceneDef(activeId);
  const [activated, setActivated] = useState(visible);
  const [sceneLive, setSceneLive] = useState(false);

  useEffect(() => {
    if (visible) setActivated(true);
  }, [visible]);
  const [idleMode, setIdleMode] = useState<PomodoroMode>(pomodoro.mode);
  const [scrubMin, setScrubMin] = useState<number | null>(null);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState('');
  const [calm, setCalm] = useState(false);
  /** 0 = clear, 1 = the field has sunk into the dark during a scene swap. */
  const [veil, setVeil] = useState(0);

  const status = pomodoro.status;
  const mode: PomodoroMode = status === 'idle' ? idleMode : pomodoro.mode;
  const label = pomodoro.label || '专注';
  const presetMin = scrubMin ?? clamp(Math.round(pomodoro.totalMs / 60000), 1, MAX_MIN);
  const idleCountdown = status === 'idle' && mode === 'countdown';
  const sessions = pomodoro.todaySessions.length;
  const todayMin = useMemo(
    () => Math.round(pomodoro.todaySessions.reduce((a, s) => a + s.durationMs, 0) / 60000),
    [pomodoro.todaySessions],
  );

  const pixel = activeId === 'eclipse';
  const tone = TEXT[activeId];

  const live = useRef({ pomodoro, mode, sessions });
  live.current = { pomodoro, mode, sessions };
  const anchor = useRef({ ms: pomodoro.elapsedMs, at: performance.now() });
  useEffect(() => {
    anchor.current = { ms: pomodoro.elapsedMs, at: performance.now() };
  }, [pomodoro.elapsedMs, pomodoro.status]);

  const ptr = useRef({ tx: 0, ty: 0 });
  const scrubbing = useRef(false);
  const scrubVal = useRef<number | null>(null);
  const dpr = () => Math.min(window.devicePixelRatio || 1, 3);

  /* ───────── scene lifecycle (fresh canvas per scene / eco, lazy until first visible) ───────── */
  useEffect(() => {
    const canvas = canvasRef.current;
    const def = sceneDef(activeId);
    setSceneLive(false);
    if (!activated || !canvas || (!def.create && !def.load)) return;
    let cancelled = false;
    let r: FocusRenderer | null = null;
    const initWith = (factory: NonNullable<typeof def.create>) => {
      if (cancelled) return;
      try {
        r = factory(canvas, { eco: ecoMode });
      } catch (err) {
        console.warn('[focus] scene init failed', err);
        r = null;
      }
      if (cancelled) {
        r?.dispose();
        r = null;
        return;
      }
      rendererRef.current = r;
      const b = boxRef.current;
      if (r && b) r.resize(b.w, b.h, dpr());
    };
    if (def.create) {
      initWith(def.create);
    } else if (def.load) {
      def
        .load()
        .then(initWith)
        .catch((err) => {
          if (!cancelled) console.warn('[focus] scene load failed', err);
        });
    }
    return () => {
      cancelled = true;
      r?.dispose();
      if (rendererRef.current === r) rendererRef.current = null;
    };
  }, [activated, activeId, ecoMode]);

  /* ───────── layout ───────── */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const apply = () => {
      const w = root.clientWidth;
      const h = root.clientHeight;
      if (!w || !h) return;
      const b = computeBox(w, h);
      boxRef.current = b;
      setBox(b);
      rendererRef.current?.resize(w, h, dpr());
    };
    apply();
    const ro = new ResizeObserver(apply);
    ro.observe(root);
    return () => ro.disconnect();
  }, []);

  /* ───────── single frame-capped rAF loop, paused when hidden ───────── */
  useEffect(() => {
    if (!visible) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const S = { p: 0, hours: 0, run: 0, pause: 0, finish: 0, idle: 1, sw: 0, n: 0, flow: 0, px: 0, py: 0, init: false };
    let raf = 0;
    let lastDraw = 0;
    let lastEl = anchor.current.ms;
    let shown = false;
    const frame: SceneFrame = {
      time: 0,
      dt: 0,
      status: 'idle',
      mode: 'countdown',
      progress: 0,
      hours: 0,
      idle: 1,
      run: 0,
      pause: 0,
      finish: 0,
      stopwatch: 0,
      sessions: 0,
      flow: 0,
      px: 0,
      py: 0,
      eco: ecoMode,
      reduced: false,
    };

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      const { pomodoro: P, mode: M, sessions: n } = live.current;
      const st = P.status;
      const minGap = ecoMode ? 66 : st === 'paused' ? 49 : 32.5;
      if (now - lastDraw < minGap) return;
      const dt = lastDraw ? clamp((now - lastDraw) / 1000, 0, 0.1) : 0;
      lastDraw = now;
      const r = rendererRef.current;
      if (!r) return;

      const running = st === 'running';
      const a = anchor.current;
      let el = running ? a.ms + clamp(now - a.at, 0, 1000) : a.ms;
      if (M === 'countdown' && P.totalMs > 0) el = Math.min(el, P.totalMs);
      if (running) el = Math.max(el, lastEl);
      lastEl = el;

      const pTarget = st === 'finished' ? 1 : st === 'idle' || M !== 'countdown' ? 0 : P.totalMs > 0 ? clamp(el / P.totalMs, 0, 1) : 0;
      const hTarget = M === 'stopwatch' && st !== 'idle' ? el / HOUR_MS : 0;
      const swTarget = M === 'stopwatch' ? 1 : 0;
      if (!S.init) {
        S.p = pTarget;
        S.hours = hTarget;
        S.sw = swTarget;
        S.n = n;
        S.run = st === 'running' ? 1 : 0;
        S.pause = st === 'paused' ? 1 : 0;
        S.finish = st === 'finished' ? 1 : 0;
        S.idle = st === 'idle' ? 1 : 0;
        S.init = true;
      } else {
        // Live ticking follows tightly; jumps (reset, new session) glide over ~1.5 s.
        const close = Math.abs(pTarget - S.p) < 0.01;
        S.p = approach(S.p, pTarget, running && close ? 12 : 1.6, dt);
        S.hours = approach(S.hours, hTarget, running && Math.abs(hTarget - S.hours) < 0.01 ? 12 : 1.6, dt);
        S.sw = approach(S.sw, swTarget, 1.2, dt);
        S.n = approach(S.n, n, 0.9, dt);
        S.run = approach(S.run, st === 'running' ? 1 : 0, 1.4, dt);
        S.pause = approach(S.pause, st === 'paused' ? 1 : 0, 1.1, dt);
        S.finish = approach(S.finish, st === 'finished' ? 1 : 0, 0.8, dt);
        S.idle = approach(S.idle, st === 'idle' ? 1 : 0, 1.4, dt);
      }
      S.flow += dt * (1 - S.pause);
      S.px = approach(S.px, ptr.current.tx, 1.6, dt);
      S.py = approach(S.py, ptr.current.ty, 1.6, dt);

      frame.time = now / 1000;
      frame.dt = dt;
      frame.status = st;
      frame.mode = M;
      frame.progress = S.p;
      frame.hours = S.hours;
      frame.idle = S.idle;
      frame.run = S.run;
      frame.pause = S.pause;
      frame.finish = S.finish;
      frame.stopwatch = S.sw;
      frame.sessions = S.n;
      frame.flow = S.flow;
      frame.px = S.px;
      frame.py = S.py;
      frame.reduced = mq.matches;
      r.render(frame);
      if (!shown) {
        shown = true;
        setSceneLive(true);
      }
    };
    const start = () => {
      if (raf || document.hidden) return;
      lastDraw = 0;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener('visibilitychange', onVis);
    start();
    return () => {
      stop();
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [visible, ecoMode, activeId]);

  /* ───────── calm: controls recede while a session runs ───────── */
  const calmTimer = useRef(0);
  const wake = useCallback(() => {
    setCalm(false);
    window.clearTimeout(calmTimer.current);
    if (live.current.pomodoro.status === 'running') {
      calmTimer.current = window.setTimeout(() => setCalm(true), CALM_AFTER_MS);
    }
  }, []);
  useEffect(() => {
    wake();
    return () => window.clearTimeout(calmTimer.current);
  }, [status, wake]);
  useEffect(() => {
    if (editing) wake();
  }, [editing, wake]);
  const calmNow = calm && status === 'running' && !editing;

  /* ───────── actions ───────── */
  const startNow = () => {
    if (mode === 'stopwatch') {
      pomodoro.startStopwatch(label);
      return;
    }
    const kind: PomodoroKind | undefined = label === '休息' ? 'break' : undefined;
    pomodoro.start(presetMin, label, kind);
  };
  const toggleRun = () => {
    if (status === 'idle') startNow();
    else if (status === 'finished') pomodoro.dismiss();
    else pomodoro.togglePause();
  };
  const toggleRef = useRef(toggleRun);
  toggleRef.current = toggleRun;

  /**
   * Scene swap: sink the field into the dark (~150 ms), mount the next scene
   * behind the veil, then let it rise. Cold start never touches this path, and
   * reduced motion swaps instantly.
   */
  const veilHold = useRef(false);
  const swapTimer = useRef(0);
  const veilFallback = useRef(0);

  const pickScene = (id: FocusSceneId) => {
    if (!sceneReady(id) || id === sceneId) return;
    const swap = () => {
      setSceneId(id);
      try {
        window.localStorage.setItem(SCENE_STORAGE_KEY, id);
      } catch {
        /* storage unavailable */
      }
    };
    window.clearTimeout(swapTimer.current);
    window.clearTimeout(veilFallback.current);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      swap();
      return;
    }
    veilHold.current = true;
    setVeil(1);
    swapTimer.current = window.setTimeout(swap, 120);
    // if the next scene never paints, never leave the field black
    veilFallback.current = window.setTimeout(() => {
      veilHold.current = false;
      setVeil(0);
    }, 620);
  };

  useEffect(() => {
    if (!veilHold.current || !sceneLive) return;
    veilHold.current = false;
    const id = window.setTimeout(() => setVeil(0), 40);
    return () => window.clearTimeout(id);
  }, [sceneLive]);

  useEffect(
    () => () => {
      window.clearTimeout(swapTimer.current);
      window.clearTimeout(veilFallback.current);
    },
    [],
  );

  /* Desktop: Space = start / pause / continue. */
  useEffect(() => {
    if (!visible) return;
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
      if (e.code === 'Space' && !e.repeat) {
        if (t && t.tagName === 'BUTTON') return;
        e.preventDefault();
        wake();
        toggleRef.current();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [visible, wake]);

  /* Desktop wheel scrub (idle countdown). */
  useEffect(() => {
    if (!visible || status !== 'idle' || mode !== 'countdown') return;
    let timer = 0;
    let cur: number | null = null;
    const onWheel = (e: WheelEvent) => {
      if (e.target instanceof HTMLInputElement) return;
      const d = e.deltaY || e.deltaX;
      if (d === 0) return;
      e.preventDefault();
      const base = cur ?? clamp(Math.round(live.current.pomodoro.totalMs / 60000), 1, MAX_MIN);
      cur = clamp(base + (e.shiftKey ? 5 : 1) * (d < 0 ? 1 : -1), 1, MAX_MIN);
      setScrubMin(cur);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        if (cur !== null) live.current.pomodoro.setPresetMinutes(cur);
        cur = null;
        setScrubMin(null);
      }, 500);
    };
    window.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      window.removeEventListener('wheel', onWheel);
      window.clearTimeout(timer);
    };
  }, [visible, status, mode]);

  /* Pointer: gentle parallax (mouse hover / touch drag) + wake controls. */
  const onRootMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const b = boxRef.current;
    if (!b) return;
    if (e.pointerType === 'mouse' || e.buttons) {
      ptr.current.tx = clamp((e.clientX / b.w) * 2 - 1, -1, 1);
      ptr.current.ty = clamp((e.clientY / b.h) * 2 - 1, -1, 1);
    }
    if (e.pointerType === 'mouse' && calm) wake();
  };
  const onRootDown = () => wake();
  const onRootUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') ptr.current = { tx: 0, ty: 0 };
  };

  /* Duration rail. */
  const scrubFrom = (clientX: number) => {
    const r = railRef.current?.getBoundingClientRect();
    if (!r) return;
    const { m, snapped } = snapMin(tToMin((clientX - r.left) / Math.max(1, r.width)));
    if (m !== scrubVal.current && snapped) navigator.vibrate?.(8);
    scrubVal.current = m;
    setScrubMin(m);
  };
  const onRailDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    scrubbing.current = true;
    scrubFrom(e.clientX);
  };
  const onRailEnd = () => {
    if (!scrubbing.current) return;
    scrubbing.current = false;
    if (scrubVal.current !== null) pomodoro.setPresetMinutes(scrubVal.current);
    scrubVal.current = null;
    setScrubMin(null);
  };

  const commitLabel = (v: string) => {
    const t = v.trim();
    if (t) pomodoro.setLabel(t);
    setEditing(false);
  };

  /* ───────── readout strings ───────── */
  const remainingSec = Math.ceil(Math.max(0, pomodoro.totalMs - pomodoro.elapsedMs) / 1000);
  const readout =
    status === 'finished'
      ? fmt(pomodoro.totalMs / 1000)
      : mode === 'countdown'
        ? fmt(status === 'idle' ? presetMin * 60 : remainingSec)
        : fmt(pomodoro.elapsedMs / 1000);
  const stateWord =
    status === 'finished'
      ? '已完成'
      : status === 'paused'
        ? '已暂停'
        : status === 'idle'
          ? mode === 'stopwatch'
            ? '正计时'
            : '倒计时'
          : mode === 'stopwatch'
            ? '已专注'
            : '剩余';
  const amb = scene.ambient;
  const ambientLine =
    status === 'finished'
      ? amb?.finished ?? '日出 · 这一段完成了'
      : status === 'paused'
        ? amb?.paused ?? '风停了 · 海面静止'
        : status === 'running'
          ? mode === 'stopwatch'
            ? amb?.stopwatch ?? '夜海 · 月在升起'
            : amb?.running ?? '黎明在靠近'
          : '';

  const narrow = box?.narrow ?? false;
  const topY = narrow ? 64 : 14;
  const showSwitcher = !pureFocus && showUi;
  const chipVisible = !pureFocus && media.isAvailable && Boolean(media.title);
  const fade = 'transition-opacity duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)]';
  const extraHour =
    mode === 'stopwatch' && status !== 'idle' && pomodoro.elapsedMs >= HOUR_MS
      ? Math.floor(pomodoro.elapsedMs / HOUR_MS) + 1
      : null;

  return (
    <div
      ref={rootRef}
      className="relative h-full w-full select-none overflow-hidden"
      style={{ background: scene.backdrop }}
      onPointerMove={onRootMove}
      onPointerDown={onRootDown}
      onPointerUp={onRootUp}
      onPointerCancel={onRootUp}
      onPointerLeave={() => (ptr.current = { tx: 0, ty: 0 })}
    >
      <canvas
        key={`${activeId}-${ecoMode ? 'eco' : 'hq'}`}
        ref={canvasRef}
        aria-hidden
        className={`pointer-events-none absolute inset-0 h-full w-full transition-opacity ease-out ${
          veil > 0 ? 'duration-0' : 'duration-[1200ms]'
        } ${sceneLive ? 'opacity-100' : 'opacity-0'}`}
      />
      {/* Legibility scrims — soft, static. */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[34%] bg-gradient-to-t from-black/40 via-black/12 to-transparent" />
      <div aria-hidden className="pointer-events-none absolute left-0 top-0 h-[200px] w-[380px] max-w-[85%] bg-[radial-gradient(ellipse_at_top_left,rgba(0,0,0,0.36),transparent_70%)]" />
      {/* Scene-swap veil: the field sinks into the dark, then the next scene rises. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-10 bg-[#0b0807] transition-opacity duration-[150ms] ease-out"
        style={{ opacity: veil }}
      />

      {showUi && (
        <>
          {/* Readout — the precise time lives in the corner, never in the scene.
              Width is capped so long song titles never cross the obelisk's tip. */}
          <div
            className={`absolute left-5 z-20 flex flex-col ${narrow ? 'max-w-[72%]' : 'max-w-[min(250px,40%)]'} ${fade} ${calmNow ? 'opacity-55' : 'opacity-100'}`}
            style={{ top: topY, textShadow: pixel ? '0 1px 10px rgba(0,0,0,0.5)' : '0 1px 10px rgba(0,0,0,0.38)' }}
          >
            <FocusDigits value={readout} scene={activeId} status={status} mode={mode} />
            {!editing ? (
              <button
                type="button"
                aria-label="编辑专注标签"
                onClick={() => {
                  setDraft(pomodoro.label);
                  setEditing(true);
                }}
                className={`-ml-1 mt-2 flex min-h-[28px] items-center self-start truncate px-1 text-left text-[11px] tracking-[0.24em] transition-colors ${tone.label}`}
              >
                {label}
                <SceneDot scene={activeId} className="mx-2 opacity-80" />
                <span className={status === 'paused' || status === 'finished' ? tone.state : ''}>{stateWord}</span>
              </button>
            ) : (
              <div className="mt-1 flex w-[min(300px,72vw)] flex-col gap-0.5">
                <input
                  autoFocus
                  value={draft}
                  maxLength={16}
                  onChange={(e) => setDraft(e.target.value)}
                  onBlur={() => commitLabel(draft)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') commitLabel(draft);
                    if (e.key === 'Escape') setEditing(false);
                  }}
                  className="w-full border-b border-white/15 bg-transparent pb-1 text-[13px] tracking-[0.25em] text-white/85 caret-white/60 outline-none placeholder:text-white/25"
                  placeholder="此刻在做什么"
                />
                <div className="-ml-2 flex flex-wrap items-center text-[11px] tracking-[0.25em] text-white/45">
                  {LABEL_PRESETS.map((p) => (
                    <button
                      key={p}
                      type="button"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => commitLabel(p)}
                      className="min-h-[36px] px-2 transition-colors hover:text-white/85"
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
            )}
            {!editing && (
              <div className={`mt-1 flex items-center text-[10px] tracking-[0.18em] ${tone.today}`}>
                <span>今日 {sessions} 段</span>
                {todayMin > 0 && (
                  <>
                    <SceneDot scene={activeId} className="mx-1.5 opacity-70" />
                    <span>{todayMin} 分钟</span>
                  </>
                )}
                {extraHour !== null && (
                  <>
                    <SceneDot scene={activeId} className="mx-1.5 opacity-70" />
                    <span>第 {extraHour} 小时</span>
                  </>
                )}
              </div>
            )}
            {!editing && ambientLine && (
              <div className={`mt-2 text-[10px] tracking-[0.3em] ${tone.ambient} ${fade} ${calmNow ? 'opacity-0' : ''}`}>
                {ambientLine}
              </div>
            )}
            {!editing && chipVisible && (
              <button
                type="button"
                onClick={onOpenMusic}
                className={`-ml-1 mt-1 flex min-h-[32px] max-w-full items-center gap-2 self-start truncate px-1 text-[10px] tracking-[0.16em] transition-colors ${tone.music} ${fade} ${calmNow ? 'opacity-0' : ''}`}
              >
                <span className={media.isPlaying ? tone.musicOn : ''}>♪</span>
                <span className="truncate">{media.artist ? `${media.title} · ${media.artist}` : media.title}</span>
              </button>
            )}
          </div>

          {/* Scene switcher — quiet, top-right (drops cleanly below wide DynamicIsland on portrait/narrow screens). */}
          {showSwitcher && (
            <div
              className={`absolute right-3 z-20 ${fade} ${calmNow ? 'pointer-events-none opacity-0' : 'opacity-100'}`}
              style={{ top: (box?.w ?? 930) < 700 ? Math.max(60, topY - 4) : 8 }}
            >
              <SceneSwitch active={activeId} onPick={pickScene} />
            </div>
          )}

          {/* Duration rail (idle countdown). */}
          {box && idleCountdown && (
            <div
              onPointerDown={(e) => e.stopPropagation()}
              className="absolute left-1/2 z-20 w-[min(400px,78vw)] -translate-x-1/2 -translate-y-1/2"
              style={{ top: box.railY }}
            >
              <div
                ref={railRef}
                onPointerDown={onRailDown}
                onPointerMove={(e) => scrubbing.current && scrubFrom(e.clientX)}
                onPointerUp={onRailEnd}
                onPointerCancel={onRailEnd}
                className="relative h-11 w-full cursor-ew-resize touch-none"
                role="slider"
                tabIndex={0}
                aria-label="专注时长（分钟）"
                aria-valuemin={1}
                aria-valuemax={MAX_MIN}
                aria-valuenow={presetMin}
                onKeyDown={(e) => {
                  const step = e.shiftKey ? 5 : 1;
                  if (e.key === 'ArrowRight' || e.key === 'ArrowUp') pomodoro.setPresetMinutes(clamp(presetMin + step, 1, MAX_MIN));
                  else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') pomodoro.setPresetMinutes(clamp(presetMin - step, 1, MAX_MIN));
                  else return;
                  e.preventDefault();
                }}
              >
                <div
                  aria-hidden
                  className={`absolute inset-x-0 top-1/2 h-px -translate-y-1/2 ${pixel ? 'bg-[rgba(240,164,74,0.16)]' : 'bg-white/12'}`}
                />
                <div
                  aria-hidden
                  className={`absolute left-0 top-1/2 -translate-y-1/2 ${pixel ? 'h-[2px] bg-[rgba(255,212,154,0.5)]' : 'h-px bg-white/45'}`}
                  style={{ width: `${minToT(presetMin) * 100}%` }}
                />
                {RAIL_TICKS.map((t) => {
                  const on = t <= presetMin;
                  const hot = t === presetMin;
                  return (
                    <div key={t}>
                      {pixel ? (
                        <div
                          aria-hidden
                          className={`absolute top-1/2 h-[3px] w-[3px] -translate-x-1/2 -translate-y-1/2 ${
                            hot ? 'bg-[#ffd49a]' : on ? 'bg-[rgba(240,164,74,0.46)]' : 'bg-[rgba(240,164,74,0.2)]'
                          }`}
                          style={{ left: `${minToT(t) * 100}%` }}
                        />
                      ) : (
                        <div
                          aria-hidden
                          className={`absolute top-1/2 w-px -translate-x-1/2 -translate-y-1/2 ${
                            hot ? 'h-2.5 bg-white/60' : on ? 'h-2 bg-white/32' : 'h-2 bg-white/18'
                          }`}
                          style={{ left: `${minToT(t) * 100}%` }}
                        />
                      )}
                      <div
                        aria-hidden
                        className={`absolute top-1/2 -translate-x-1/2 translate-y-[7px] whitespace-nowrap text-[9px] ${
                          pixel ? 'font-mono tracking-[0.06em]' : 'tracking-[0.04em]'
                        } ${
                          hot
                            ? pixel
                              ? 'text-[rgba(255,214,164,0.92)]'
                              : 'text-white/72'
                            : pixel
                              ? 'text-[rgba(214,190,164,0.32)]'
                              : 'text-white/26'
                        }`}
                        style={{ left: `${minToT(t) * 100}%` }}
                      >
                        {t}
                      </div>
                    </div>
                  );
                })}
                <div
                  aria-hidden
                  className={`absolute top-1/2 -translate-x-1/2 -translate-y-1/2 transition-transform duration-300 ease-out ${
                    pixel ? 'h-[7px] w-[7px] bg-[#ffd49a]' : 'h-[9px] w-[9px] rounded-full bg-white/85'
                  } ${scrubMin !== null ? 'scale-[1.4]' : ''}`}
                  style={{
                    left: `${minToT(presetMin) * 100}%`,
                    boxShadow: pixel
                      ? '0 0 0 1px rgba(240,164,74,0.4), 0 0 12px rgba(240,164,74,0.35)'
                      : '0 0 14px rgba(255,255,255,0.32)',
                  }}
                />
              </div>
            </div>
          )}

          {/* Control row. */}
          {box && (
            <div
              onPointerDown={(e) => e.stopPropagation()}
              className={`absolute left-1/2 z-20 flex -translate-x-1/2 -translate-y-1/2 items-center whitespace-nowrap ${fade} ${
                calmNow ? 'pointer-events-none opacity-0' : status === 'paused' ? 'opacity-90' : 'opacity-100'
              }`}
              style={{ top: box.rowY }}
            >
              {status === 'idle' && (
                <>
                  <SceneButton
                    scene={activeId}
                    kind={idleMode === 'countdown' ? 'strong' : 'plain'}
                    underline={idleMode === 'countdown' ? 'solid' : 'none'}
                    aria-pressed={idleMode === 'countdown'}
                    onClick={() => setIdleMode('countdown')}
                  >
                    倒计时
                  </SceneButton>
                  <SceneSlash scene={activeId} />
                  <SceneButton
                    scene={activeId}
                    kind={idleMode === 'stopwatch' ? 'strong' : 'plain'}
                    underline={idleMode === 'stopwatch' ? 'solid' : 'none'}
                    aria-pressed={idleMode === 'stopwatch'}
                    onClick={() => setIdleMode('stopwatch')}
                  >
                    正计时
                  </SceneButton>
                  <SceneRule scene={activeId} />
                  <SceneButton scene={activeId} kind="strong" underline="solid" onClick={startNow}>
                    开始
                  </SceneButton>
                </>
              )}
              {(status === 'running' || status === 'paused') && (
                <>
                  <SceneButton
                    scene={activeId}
                    kind="strong"
                    underline={status === 'paused' ? 'dashed' : 'solid'}
                    pulse={status === 'running'}
                    onClick={pomodoro.togglePause}
                  >
                    {status === 'running' ? '暂停' : '继续'}
                  </SceneButton>
                  <SceneDot scene={activeId} className="mx-2.5" />
                  <SceneButton
                    scene={activeId}
                    title="结束并记入今日（满 1 分钟）"
                    disabled={pomodoro.elapsedMs < 60_000}
                    onClick={pomodoro.finishSession}
                  >
                    结束
                  </SceneButton>
                  <SceneDot scene={activeId} className="mx-2.5" />
                  <SceneButton scene={activeId} onClick={pomodoro.reset}>
                    重置
                  </SceneButton>
                </>
              )}
              {status === 'finished' && (
                <>
                  <SceneButton scene={activeId} underline="solid" onClick={startNow}>
                    再来一轮
                  </SceneButton>
                  <SceneDot scene={activeId} className="mx-2.5" />
                  <SceneButton scene={activeId} kind="strong" underline="solid" pulse onClick={pomodoro.dismiss}>
                    好
                  </SceneButton>
                </>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}
