import { memo, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import type { DailySummary, MediaState } from '../types/airdesk';
import type { SongControl } from './SongLink';
import { localDateKey } from '../hooks/focusJournal';
import { countdownCaption, formatElapsed, timerProgress, type UsePomodoroResult } from '../hooks/usePomodoro';
import { approach, clamp, type FocusRenderer, type FocusSceneId, type SceneFrame } from './focus/types';
import { sceneDef } from './focus/scenes';
import { readFocusPreview, usePreviewPomodoro } from './focus/preview';
import FocusDigits from './focus/FocusDigits';
import { Orbit } from './StarField';
import { FocusActions, FocusHeader, FocusLabel, FocusMode, ReturnToWork } from './focus/FocusChrome';
import { DurationSheet, EndEstimate, useDuration } from './focus/Duration';
import './focus/focus.css';

export interface FocusViewProps {
  pomodoro: UsePomodoroResult;
  selectedScene: FocusSceneId;
  onOpenAppearance: () => void;
  media: MediaState;
  daily?: DailySummary | null;
  onOpenDaily: () => void;
  visible: boolean;
  blocked: boolean;
  pureFocus: boolean;
  onOpenMusic: () => void;
  songControl?: SongControl;
}

const HOUR_MS = 3_600_000;
const CALM_AFTER_MS = 7000;

interface Box {
  w: number;
  h: number;
}

export default memo(function FocusView({ pomodoro: realPomodoro, selectedScene, onOpenAppearance, media, daily, onOpenDaily, visible, blocked, pureFocus, onOpenMusic, songControl }: FocusViewProps) {
  const pomodoro = usePreviewPomodoro(realPomodoro);
  const preview = useMemo(readFocusPreview, []);
  const showUi = preview?.ui ?? true;

  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rendererRef = useRef<FocusRenderer | null>(null);
  const boxRef = useRef<Box | null>(null);

  const [layers, setLayers] = useState<{ active: FocusSceneId; previous?: FocusSceneId; painted?: boolean }>({ active: selectedScene });
  const activeId = layers.active;
  const scene = sceneDef(activeId);
  const [sceneLive, setSceneLive] = useState(false);
  const [contextLost, setContextLost] = useState(false);
  const [editing, setEditing] = useState(false);
  const [calm, setCalm] = useState(false);

  const status = pomodoro.status;
  const mode = pomodoro.mode;
  const label = pomodoro.label || '专注';
  const idleCountdown = status === 'idle' && mode === 'countdown';
  const tuning = visible && showUi && !blocked && !editing && idleCountdown;
  const duration = useDuration(tuning, pomodoro.totalMs, pomodoro.setPresetMinutes);
  const presetMin = duration.value;
  const today = !preview?.state && daily?.date === localDateKey(Date.now()) ? daily : undefined;
  // The PC may already have sessions from another screen. Never add the
  // local journal to it: the same session may be awaiting its receipt.
  const sessions = Math.max(pomodoro.todaySessions.length, today?.focusSessions ?? 0);
  const localMin = useMemo(
    () => Math.round(pomodoro.todaySessions.reduce((a, s) => a + s.durationMs, 0) / 60000),
    [pomodoro.todaySessions],
  );
  const todayMin = Math.max(localMin, today?.focusMinutes ?? 0);

  const illustrated = !scene.create && !scene.load;

  const live = useRef({ pomodoro, mode, sessions });
  live.current = { pomodoro, mode, sessions };
  const anchor = useRef({ ms: pomodoro.elapsedMs, at: performance.now() });
  useEffect(() => {
    anchor.current = { ms: pomodoro.elapsedMs, at: performance.now() };
  }, [pomodoro.elapsedMs, pomodoro.status]);

  const ptr = useRef({ tx: 0, ty: 0 });
  // A hidden page stops drawing, but it should not restart the wind or sea.
  const sceneTime = useRef(0);
  const requestScene = useRef<(() => void) | null>(null);
  const motion = useMemo(() => window.matchMedia('(prefers-reduced-motion: reduce)'), []);
  const dpr = () => Math.min(window.devicePixelRatio || 1, 3);

  /* ───────── scene lifecycle (fresh canvas per scene, lazy until first visible) ───────── */
  // During a blend the local sea still is already in place. Only allocate
  // ANGLE and upload textures if the user actually settles on this scene.
  const deferSea = activeId === 'sea' && Boolean(layers.previous);
  useEffect(() => {
    const canvas = canvasRef.current;
    const def = sceneDef(activeId);
    if (!canvas || deferSea || (!def.create && !def.load)) return;
    setSceneLive(false);
    setContextLost(false);
    // A background tab can lose its WebGL context while the draw loop is off.
    const onLost = () => { setContextLost(true); setSceneLive(false); };
    const onRestore = () => setContextLost(false);
    canvas.addEventListener('webglcontextlost', onLost);
    canvas.addEventListener('webglcontextrestored', onRestore);
    let cancelled = false;
    let r: FocusRenderer | null = null;
    const initWith = (factory: NonNullable<typeof def.create>) => {
      if (cancelled) return;
      try {
        r = factory(canvas);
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
      requestScene.current?.();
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
      canvas.removeEventListener('webglcontextlost', onLost);
      canvas.removeEventListener('webglcontextrestored', onRestore);
      r?.dispose();
      if (rendererRef.current === r) rendererRef.current = null;
    };
  }, [activeId, deferSea]);

  /* ───────── layout ───────── */
  useEffect(() => {
    const root = rootRef.current;
    if (!root || !visible) return;
    const apply = () => {
      const w = root.clientWidth;
      const h = root.clientHeight;
      if (!w || !h || (boxRef.current?.w === w && boxRef.current.h === h)) return;
      boxRef.current = { w, h };
      rendererRef.current?.resize(w, h, dpr());
      requestScene.current?.();
    };
    apply();
    const ro = new ResizeObserver(apply);
    ro.observe(root);
    return () => ro.disconnect();
  }, [visible]);

  /* ───────── single frame-capped rAF loop, paused when hidden ───────── */
  useEffect(() => {
    if (!visible || illustrated || contextLost) return;
    const S = { p: 0, hours: 0, run: 0, pause: 0, finish: 0, idle: 1, sw: 0, n: 0, px: 0, py: 0, init: false };
    let raf = 0;
    let lastDraw = 0;
    let lastEl = anchor.current.ms;
    let lastAnchorMs = lastEl;
    let shown = false;
    const frame: SceneFrame = {
      time: 0,
      dt: 0,
      status: 'idle',
      mode: 'countdown',
      progress: 0,
      route: 0,
      resting: false,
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
      reduced: false,
    };

    const loop = (now: number) => {
      raf = 0;
      const r = rendererRef.current;
      if (!r) return; // The lazy scene will request its first frame when ready.
      const reduced = motion.matches;
      const { pomodoro: P, mode: M, sessions: n } = live.current;
      const st = P.status;
      const minGap = st === 'paused' ? 49 : 32.5;
      if (!reduced && lastDraw && now - lastDraw < minGap) {
        raf = requestAnimationFrame(loop);
        return;
      }
      const dt = !reduced && lastDraw ? clamp((now - lastDraw) / 1000, 0, 0.1) : 0;
      lastDraw = now;
      const running = st === 'running';
      const a = anchor.current;
      let el = running ? a.ms + clamp(now - a.at, 0, 1000) : a.ms;
      if (M === 'countdown' && P.totalMs > 0) el = Math.min(el, P.totalMs);
      // A new round can start straight from 'finished', with no idle frame.
      if (running && a.ms >= lastAnchorMs) el = Math.max(el, lastEl);
      lastAnchorMs = a.ms;
      lastEl = el;

      const pTarget = st === 'finished' ? 1 : st === 'idle' || M !== 'countdown' ? 0 : P.totalMs > 0 ? clamp(el / P.totalMs, 0, 1) : 0;
      const hTarget = M === 'stopwatch' && st !== 'idle' ? el / HOUR_MS : 0;
      const swTarget = M === 'stopwatch' ? 1 : 0;
      // With reduced motion a timer tick is a single still, not a transition
      // that needs a second frame to reach the correct sky or progress.
      if (!S.init || reduced) {
        S.p = pTarget;
        S.hours = hTarget;
        S.sw = swTarget;
        S.n = n;
        S.run = st === 'running' ? 1 : 0;
        S.pause = st === 'paused' ? 1 : 0;
        S.finish = st === 'finished' ? 1 : 0;
        S.idle = st === 'idle' ? 1 : 0;
        S.px = S.py = 0;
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
      sceneTime.current += dt * (1 - S.pause);
      S.px = approach(S.px, ptr.current.tx, 1.6, dt);
      S.py = approach(S.py, ptr.current.ty, 1.6, dt);

      frame.time = now / 1000;
      frame.dt = dt;
      frame.status = st;
      frame.mode = M;
      frame.progress = S.p;
      const route = M === 'stopwatch' ? .5 - .5 * Math.cos(hTarget * Math.PI * 2) : pTarget;
      frame.resting = P.kind === 'break';
      frame.route = frame.resting ? 1 - route : route;
      frame.hours = S.hours;
      frame.idle = S.idle;
      frame.run = S.run;
      frame.pause = S.pause;
      frame.finish = S.finish;
      frame.stopwatch = S.sw;
      frame.sessions = S.n;
      frame.flow = sceneTime.current;
      frame.px = S.px;
      frame.py = S.py;
      frame.reduced = reduced;
      try {
        r.render(frame);
      } catch (err) {
        console.warn('[focus] scene draw failed', err);
        rendererRef.current = null;
        setSceneLive(false);
        return;
      }
      if (!shown) {
        shown = true;
        setSceneLive(true);
      }
      if (reduced) return;
      // Let the pause mist and parallax settle. The sea keeps its independent ripples.
      if (activeId === 'eclipse' && st === 'paused' && S.pause > 0.998 && Math.abs(S.n - n) < 0.001 &&
          Math.abs(S.p - pTarget) < 0.001 &&
          Math.abs(S.px - ptr.current.tx) < 0.001 && Math.abs(S.py - ptr.current.ty) < 0.001) return;

      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (raf || document.hidden || !rendererRef.current) return;
      lastDraw = 0;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };
    const onVis = () => (document.hidden ? stop() : start());
    requestScene.current = start;
    motion.addEventListener('change', start);
    document.addEventListener('visibilitychange', onVis);
    start();
    return () => {
      stop();
      requestScene.current = null;
      motion.removeEventListener('change', start);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [visible, activeId, illustrated, motion, contextLost]);
  useEffect(() => { requestScene.current?.(); }, [status, mode, sessions, pomodoro.kind, pomodoro.elapsedMs, pomodoro.totalMs]);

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
    if (visible && !blocked && !editing) wake();
    if (status === 'finished' || blocked || !visible) setEditing(false);
    return () => window.clearTimeout(calmTimer.current);
  }, [status, wake, visible, blocked, editing]);
  const calmNow = calm && status === 'running' && !editing;

  /* ───────── actions ───────── */
  const startNow = () => {
    if (mode === 'stopwatch') {
      pomodoro.startStopwatch(label, pomodoro.kind);
      return;
    }
    pomodoro.start(presetMin, label, pomodoro.kind);
  };
  const toggleRun = () => {
    if (status === 'idle') startNow();
    else if (status === 'finished') pomodoro.dismiss();
    else pomodoro.togglePause();
  };
  const toggleRef = useRef(toggleRun);
  toggleRef.current = toggleRun;

  // Retain just the painted surface. The outgoing renderer stops before
  // the new one starts, and both scenes share one live timer and readout.
  const fromDigits = useRef<DOMRect | undefined>(undefined);
  useLayoutEffect(() => {
    if (selectedScene === activeId) return;
    const blend = visible && !motion.matches && !document.hidden;
    fromDigits.current = blend ? rootRef.current?.querySelector('.ad-focus-digits')?.getBoundingClientRect() : undefined;
    setSceneLive(false);
    setLayers({ active: selectedScene, previous: blend ? activeId : undefined, painted: sceneLive });
  }, [selectedScene, activeId, visible, motion, sceneLive]);
  useLayoutEffect(() => {
    if (!layers.previous) return;
    const finish = () => setLayers({ active: activeId });
    if (!visible || motion.matches) return finish();
    const face = rootRef.current?.querySelector<HTMLElement>('.ad-focus-face');
    const a = fromDigits.current;
    const b = face?.querySelector('.ad-focus-digits')?.getBoundingClientRect();
    let move: Animation | undefined;
    if (face && a?.width && b?.width) {
      const dx = a.x - b.x + (a.width - b.width) / 2;
      const dy = a.y - b.y + (a.height - b.height) / 2;
      const origin = `50% ${b.y + b.height / 2 - face.getBoundingClientRect().y}px`;
      move = face.animate([
        { transformOrigin: origin, transform: `translate(${dx}px,${dy}px) scale(${a.width / b.width})` },
        { transformOrigin: origin, transform: 'none' },
      ], { duration: 415, easing: 'cubic-bezier(.38,0,.19,1)', fill: 'backwards' });
    }
    const id = window.setTimeout(finish, 450);
    // A reduced-motion change cancels the CSS blend even in WebViews
    // that do not dispatch a change on the renderer's media query.
    const incoming = rootRef.current?.querySelector<HTMLElement>('.ad-focus-art[data-arriving=true]');
    const cancel = (event: AnimationEvent) => {
      if (event.target === incoming && event.animationName === 'ad-scene-blend') finish();
    };
    incoming?.addEventListener('animationcancel', cancel);
    window.addEventListener('resize', finish);
    motion.addEventListener('change', finish);
    return () => {
      move?.cancel();
      window.clearTimeout(id);
      incoming?.removeEventListener('animationcancel', cancel);
      window.removeEventListener('resize', finish);
      motion.removeEventListener('change', finish);
    };
  }, [layers, activeId, visible, motion]);

  /* Desktop: Space = start / pause / continue. */
  useEffect(() => {
    if (!visible || blocked || editing || duration.fine) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Tab') wake();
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
  }, [visible, blocked, editing, duration.fine, wake]);

  /* Pointer: gentle parallax (mouse hover / touch drag) + wake controls. */
  const onRootMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && calm) wake();
    const b = boxRef.current;
    if (!b || illustrated || motion.matches) return;
    if (e.pointerType === 'mouse' || e.buttons) {
      ptr.current.tx = clamp((e.clientX / b.w) * 2 - 1, -1, 1);
      ptr.current.ty = clamp((e.clientY / b.h) * 2 - 1, -1, 1);
      requestScene.current?.();
    }
  };
  const onRootDown = () => wake();
  const resetPointer = () => {
    ptr.current = { tx: 0, ty: 0 };
    requestScene.current?.();
  };
  const onRootUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') resetPointer();
  };

  /* ───────── readout strings ───────── */
  const readout = formatElapsed(
    status === 'finished'
      ? pomodoro.totalMs
      : mode === 'countdown'
        ? status === 'idle' ? presetMin * 60_000 : Math.ceil(pomodoro.remainingMs / 1000) * 1000
        : pomodoro.elapsedMs,
  );
  const running = status === 'running';
  const progress = timerProgress(pomodoro);
  // A stopwatch's hour hand wraps, but the landscape stays at dawn.
  const daylight = status === 'idle' ? undefined : mode === 'stopwatch'
    ? Math.min(1, pomodoro.elapsedMs / HOUR_MS) : progress;
  const resting = pomodoro.kind === 'break';
  const state = status === 'paused' ? '已暂停' : !running ? '' : mode === 'countdown'
    ? countdownCaption(pomodoro) : resting ? '休息中' : '已专注';
  const setting = duration.sliding || duration.dialing;
  const digits = <FocusDigits value={readout} scene={activeId} finished={status === 'finished'} />;

  const artwork = (id: FocusSceneId, leaving: boolean) => {
    const def = sceneDef(id);
    const painted = leaving ? layers.painted : sceneLive;
    return (
      <div key={id} className="ad-focus-art" data-scene={id} inert={leaving}
        data-arriving={!leaving && Boolean(layers.previous)} data-live={def.create || def.load ? painted : undefined}
        style={{ background: def.backdrop }}>
        {id === 'orbit' ? (
          <Orbit progress={progress} daylight={daylight} running={running && !leaving}
            interactive={visible && !leaving && !pureFocus && showUi && !calmNow && !editing}
            dial={idleCountdown && showUi ? duration : undefined} />
        ) : (
          <canvas
            ref={leaving ? undefined : canvasRef}
            aria-hidden
            className={`pointer-events-none absolute inset-0 h-full w-full transition-opacity duration-700 motion-reduce:transition-none ${painted ? 'opacity-100' : 'opacity-0'}`}
          />
        )}
      </div>
    );
  };

  return (
    <div
      ref={rootRef}
      className="ad-focus relative h-full w-full select-none overflow-hidden"
      data-scene={activeId} data-state={status} data-kind={pomodoro.kind} data-calm={calmNow}
      data-tuning={tuning && duration.fine || undefined}
      data-live={illustrated ? undefined : sceneLive}
      style={{ background: scene.backdrop }}
      onPointerMove={onRootMove}
      onPointerDown={onRootDown}
      onPointerUp={onRootUp}
      onPointerCancel={onRootUp}
      onPointerLeave={resetPointer}
    >
      {layers.previous && artwork(layers.previous, true)}
      {artwork(activeId, false)}
      {showUi && (
        <>
          {!pureFocus && (
            <FocusHeader scene={activeId} onOpenAppearance={onOpenAppearance} sessions={sessions} minutes={todayMin}
              onOpenDaily={today ? onOpenDaily : undefined} syncNotice={pomodoro.syncNotice}
              media={media} visible={visible} onOpenMusic={onOpenMusic} songControl={songControl} />
          )}
          <div data-page-copy className="ad-focus-face" data-long={readout.length > 5}>
            {setting ? (
              <EndEstimate value={presetMin} />
            ) : status === 'finished' ? (
              <div className="ad-focus-label ad-focus-complete" role="status">
                <span className="truncate">{label}</span>
                <span className="ad-focus-state">{resting ? '已结束' : '已完成'}</span>
              </div>
            ) : (
              <div className="ad-focus-title">
                <FocusLabel timer={pomodoro} state={state} editing={editing} setEditing={setEditing} />
                {status === 'idle' && <FocusMode timer={pomodoro} />}
              </div>
            )}
            {idleCountdown ? (
              <button type="button" className="ad-focus-adjust" aria-label={`微调专注时长，当前 ${presetMin} 分钟`}
                aria-haspopup="dialog" aria-expanded={duration.fine} title="上下滑动调时，轻点微调" {...duration.adjust}>
                {digits}
              </button>
            ) : digits}
            {status !== 'idle' && activeId !== 'orbit' && (
              <div className="ad-focus-track" aria-hidden><i style={{ transform: `scaleX(${progress})` }} /></div>
            )}
            {setting ? <span className="ad-focus-setting">{duration.sliding === 'cancel' ? '松手取消' : `${presetMin} 分钟`}</span>
              : status !== 'finished' && <FocusActions key={status} timer={pomodoro} start={startNow} />}
          </div>
          {resting && (running || status === 'paused') && <ReturnToWork timer={pomodoro} />}
          {status === 'finished' && <FocusActions timer={pomodoro} start={startNow} />}
          {tuning && duration.fine && <DurationSheet control={duration} pixel={activeId === 'eclipse'} start={startNow} />}
        </>
      )}
    </div>
  );
});
