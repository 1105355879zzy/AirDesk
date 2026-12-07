import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent, ReactNode } from 'react';
import type { MediaState } from '../types/airdesk';
import type { PomodoroKind, PomodoroMode, UsePomodoroResult } from '../hooks/usePomodoro';
import { SedimentEngine, type FocusLayout } from './focus/sedimentEngine';
import { SCENE_LABELS, mineralFor, rgba } from './focus/minerals';

export interface FocusViewProps {
  pomodoro: UsePomodoroResult;
  media: MediaState;
  visible: boolean;
  ecoMode: boolean;
  pureFocus: boolean;
  onOpenMusic: () => void;
}

const SNAPS = [5, 10, 15, 20, 25, 30, 45, 60, 90, 120, 180];
const EASE = 'cubic-bezier(0.22,1,0.36,1)';

type Gesture = { id: number; x0: number; y0: number; t0: number; kind: 'none' | 'dial'; from: number; snap: number | null };

const clampMin = (m: number) => Math.max(1, Math.min(180, Math.round(m)));
const pad = (n: number) => String(n).padStart(2, '0');
const kindFor = (label: string): PomodoroKind => (label === '休息' ? 'break' : 'work');
const halt = (e: { stopPropagation: () => void }) => e.stopPropagation();

function fmt(ms: number, ceil = false): string {
  const total = Math.max(0, ceil ? Math.ceil(ms / 1000) : Math.floor(ms / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
}

function magnet(raw: number): { m: number; snapped: number | null } {
  const near = SNAPS.find((s) => Math.abs(s - raw) <= (s >= 60 ? 2.5 : 1.2));
  return near !== undefined ? { m: near, snapped: near } : { m: clampMin(raw), snapped: null };
}

function Whisper({ children, onClick, disabled, title }: { children: ReactNode; onClick: () => void; disabled?: boolean; title?: string }) {
  return (
    <button
      type="button"
      title={title}
      disabled={disabled}
      onPointerDown={halt}
      onClick={onClick}
      className="pointer-events-auto min-h-[40px] px-2.5 text-[12.5px] font-light tracking-[0.3em] text-white/45 transition-colors duration-500 hover:text-white/90 disabled:cursor-default disabled:text-white/18 disabled:hover:text-white/18"
    >
      {children}
    </button>
  );
}

export default function FocusView({ pomodoro, media, visible, ecoMode, pureFocus, onOpenMusic }: FocusViewProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const numRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<SedimentEngine | null>(null);
  const live = useRef(pomodoro);
  live.current = pomodoro;

  const [layout, setLayout] = useState<FocusLayout | null>(null);
  const [reduced, setReduced] = useState(() => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [docHidden, setDocHidden] = useState(() => typeof document !== 'undefined' && document.hidden);
  const [idleMode, setIdleMode] = useState<PomodoroMode>(pomodoro.mode);
  const [dial, setDial] = useState<number | null>(null);
  const [flipping, setFlipping] = useState(false);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState('');

  const modeRef = useRef<PomodoroMode>(idleMode);
  const reducedRef = useRef(reduced);
  const pureRef = useRef(pureFocus);
  modeRef.current = idleMode;
  reducedRef.current = reduced;
  pureRef.current = pureFocus;
  const dialRef = useRef<number | null>(null);
  const gesture = useRef<Gesture | null>(null);
  const wheelTimer = useRef<number | undefined>(undefined);

  const presetMin = clampMin(pomodoro.totalMs > 0 ? pomodoro.totalMs / 60000 : 25);
  const presetRef = useRef(presetMin);
  presetRef.current = presetMin;

  const setDialBoth = useCallback((m: number | null) => {
    dialRef.current = m;
    setDial(m);
  }, []);

  /* ── engine lifecycle ─────────────────────────────────── */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const engine = new SedimentEngine(canvas);
    engineRef.current = engine;
    engine.setSessions(live.current.todaySessions);
    return () => {
      engine.dispose();
      engineRef.current = null;
    };
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const apply = () => {
      const engine = engineRef.current;
      const { width, height } = root.getBoundingClientRect();
      if (!engine || width < 1 || height < 1) return;
      const dpr = ecoMode ? 1 : Math.min(window.devicePixelRatio || 1, 2);
      setLayout(engine.resize(width, height, dpr, ecoMode));
    };
    const ro = new ResizeObserver(apply);
    ro.observe(root);
    apply();
    return () => ro.disconnect();
  }, [ecoMode]);

  useEffect(() => {
    engineRef.current?.setSessions(pomodoro.todaySessions);
  }, [pomodoro.todaySessions]);

  // The luminous stream is born just beneath the numerals.
  useLayoutEffect(() => {
    const num = numRef.current;
    const root = rootRef.current;
    if (!num || !root || !layout) return;
    const r = num.getBoundingClientRect();
    const top = root.getBoundingClientRect().top;
    engineRef.current?.setStreamOrigin(r.bottom - top - layout.numSize * 0.04);
  });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMq = () => setReduced(mq.matches);
    const onVis = () => setDocHidden(document.hidden);
    mq.addEventListener('change', onMq);
    document.addEventListener('visibilitychange', onVis);
    return () => {
      mq.removeEventListener('change', onMq);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  /* ── single rAF clock: paused when hidden; ~30fps in eco; elapsed interpolated between 250ms ticks ── */
  useEffect(() => {
    if (!visible || docHidden) return undefined;
    let raf = 0;
    let last = performance.now();
    let seenElapsed = live.current.elapsedMs;
    let seenAt = last;
    const minGap = ecoMode ? 1000 / 30 - 1 : 0;
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (now - last < minGap) return;
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      const engine = engineRef.current;
      if (!engine) return;
      const p = live.current;
      if (p.elapsedMs !== seenElapsed || p.status !== 'running') {
        seenElapsed = p.elapsedMs;
        seenAt = now;
      }
      const running = p.status === 'running';
      const active = running || p.status === 'paused';
      let elapsed = running ? p.elapsedMs + Math.min(320, Math.max(0, now - seenAt)) : p.elapsedMs;
      if (p.mode === 'countdown' && p.totalMs > 0) elapsed = Math.min(elapsed, p.totalMs);
      const mode = p.status === 'idle' ? modeRef.current : p.mode;
      const ghostMinutes =
        mode !== 'countdown' ? null
          : p.status === 'idle' ? dialRef.current ?? presetRef.current
            : active ? p.totalMs / 60000 : null;
      engine.frame({
        dt,
        status: p.status,
        mode,
        elapsedMs: elapsed,
        totalMs: p.totalMs,
        ghostMinutes,
        dialing: dialRef.current !== null,
        label: p.label,
        needsAttention: p.needsAttention,
        reduced: reducedRef.current,
        pureFocus: pureRef.current,
      });
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [visible, docHidden, ecoMode]);

  /* ── actions ──────────────────────────────────────────── */
  const commitDial = useCallback((m: number) => {
    live.current.setPresetMinutes(m);
    setDialBoth(null);
  }, [setDialBoth]);

  const startNow = useCallback(() => {
    const p = live.current;
    const label = p.label || '专注';
    if (modeRef.current === 'stopwatch') p.startStopwatch(label);
    else p.start(dialRef.current ?? presetRef.current, label, kindFor(label));
    setDialBoth(null);
  }, [setDialBoth]);

  const flip = useCallback(() => {
    if (live.current.status !== 'idle') return;
    setFlipping(true);
    window.setTimeout(() => {
      setIdleMode((m) => (m === 'countdown' ? 'stopwatch' : 'countdown'));
      setFlipping(false);
    }, reducedRef.current ? 0 : 260);
  }, []);

  // Desktop wheel pours / drains sand (non-passive so the shell never scrolls).
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const onWheel = (e: WheelEvent) => {
      if (live.current.status !== 'idle' || modeRef.current !== 'countdown') return;
      e.preventDefault();
      const step = (e.deltaY < 0 ? 1 : -1) * (e.shiftKey ? 5 : 1);
      const m = clampMin((dialRef.current ?? presetRef.current) + step);
      setDialBoth(m);
      window.clearTimeout(wheelTimer.current);
      wheelTimer.current = window.setTimeout(() => commitDial(m), 650);
    };
    root.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      root.removeEventListener('wheel', onWheel);
      window.clearTimeout(wheelTimer.current);
    };
  }, [commitDial, setDialBoth]);

  /* ── gesture surface: vertical drag = pour, horizontal swipe = invert, tap = start/pause ── */
  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (editing) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    gesture.current = { id: e.pointerId, x0: e.clientX, y0: e.clientY, t0: performance.now(), kind: 'none', from: dialRef.current ?? presetRef.current, snap: null };
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const g = gesture.current;
    if (!g || g.id !== e.pointerId) return;
    const dx = e.clientX - g.x0;
    const dy = e.clientY - g.y0;
    const canDial = live.current.status === 'idle' && modeRef.current === 'countdown';
    if (canDial && (g.kind === 'dial' || (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)))) {
      g.kind = 'dial';
      const { m, snapped } = magnet(g.from - dy / 3.2);
      if (snapped !== null && snapped !== g.snap) navigator.vibrate?.(8);
      g.snap = snapped;
      if (m !== dialRef.current) setDialBoth(m);
    }
  };

  const onPointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    const g = gesture.current;
    gesture.current = null;
    if (!g || g.id !== e.pointerId) return;
    const dx = e.clientX - g.x0;
    const dy = e.clientY - g.y0;
    const p = live.current;
    if (g.kind === 'dial') {
      commitDial(dialRef.current ?? g.from);
      return;
    }
    if (p.status === 'idle' && Math.abs(dx) > 56 && Math.abs(dx) > 1.5 * Math.abs(dy)) {
      flip();
      return;
    }
    if (Math.hypot(dx, dy) < 10 && performance.now() - g.t0 < 320) {
      if (p.status === 'idle') startNow();
      else if (p.status === 'finished') p.dismiss();
      else p.togglePause();
    }
  };

  const commitLabel = (value: string) => {
    pomodoro.setLabel(value.trim() || '专注');
    setEditing(false);
  };

  /* ── derived view ─────────────────────────────────────── */
  const { status } = pomodoro;
  const mode: PomodoroMode = status === 'idle' ? idleMode : pomodoro.mode;
  const mineral = mineralFor(pomodoro.label, mode);
  const glow = rgba(mineral.glow, 1);
  const running = status === 'running';
  const paused = status === 'paused';
  const active = running || paused;
  const finished = status === 'finished';
  const timeText =
    status === 'idle'
      ? mode === 'stopwatch' ? '00:00' : fmt((dial ?? presetMin) * 60000)
      : mode === 'stopwatch' ? fmt(pomodoro.elapsedMs) : fmt(pomodoro.remainingMs, true);
  const parts = timeText.split(':');
  const numSize = (layout?.numSize ?? 120) * (timeText.length > 5 ? 0.78 : 1);
  const showMusic = !pureFocus && media.isAvailable && Boolean(media.title);
  const gap = layout?.portrait ? 76 : 88;

  return (
    <div
      ref={rootRef}
      data-cover-gesture="true"
      className="relative h-full w-full touch-none select-none overflow-hidden"
      style={{ cursor: status === 'idle' && mode === 'countdown' ? 'ns-resize' : 'default' }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={() => {
        const g = gesture.current;
        gesture.current = null;
        if (g?.kind === 'dial') commitDial(dialRef.current ?? g.from);
      }}
    >
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />

      {layout && (
        <div className="pointer-events-none absolute inset-x-0 flex flex-col items-center" style={{ top: layout.blockTop }}>
          {/* whisper line: scene label · mode */}
          <div className="flex h-10 items-center gap-1 text-[13px] font-light">
            {editing ? (
              <input
                autoFocus
                value={draft}
                maxLength={16}
                aria-label="场景名称"
                onPointerDown={halt}
                onChange={(e) => setDraft(e.target.value)}
                onBlur={() => commitLabel(draft)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') commitLabel(draft);
                  if (e.key === 'Escape') setEditing(false);
                }}
                className="pointer-events-auto w-[9em] bg-transparent text-center tracking-[0.34em] text-white/90 outline-none focus-visible:outline-none"
                style={{ caretColor: glow, textShadow: `0 0 18px ${rgba(mineral.glow, 0.45)}` }}
              />
            ) : (
              <button
                type="button"
                onPointerDown={halt}
                onClick={() => {
                  setDraft(pomodoro.label || '专注');
                  setEditing(true);
                }}
                title="轻触更换场景或自定义"
                className="pointer-events-auto flex min-h-[40px] items-center gap-2.5 px-2 tracking-[0.34em] text-white/72 transition-colors duration-500 hover:text-white"
              >
                <span
                  aria-hidden
                  className={`h-[5px] w-[5px] rounded-full ${running && !reduced ? 'ad-breathe-dot' : ''}`}
                  style={{ background: glow, boxShadow: `0 0 10px 1px ${rgba(mineral.glow, 0.7)}`, transition: `background 1.2s ${EASE}` }}
                />
                {pomodoro.label || '专注'}
              </button>
            )}
            <span aria-hidden className="text-white/20">·</span>
            {finished ? (
              <span className="px-2 tracking-[0.34em]" style={{ color: glow }}>一层沉积已成</span>
            ) : active ? (
              <span className="px-2 tracking-[0.34em] text-white/34">
                {paused ? '悬停' : mode === 'stopwatch' ? '心流' : mineral.zh}
              </span>
            ) : (
              <button
                type="button"
                onPointerDown={halt}
                onClick={flip}
                aria-label="切换倒计时与正向计时"
                className="pointer-events-auto min-h-[40px] px-2 tracking-[0.34em] text-white/38 transition-colors duration-500 hover:text-white/85"
              >
                {mode === 'countdown' ? '倒计时' : '正向计时 ∞'}
                <span className="ml-1.5 text-white/22">⇄</span>
              </button>
            )}
          </div>

          {/* numerals — ClockView's ultra-light silver */}
          <div
            ref={numRef}
            role="timer"
            aria-label={timeText}
            className="flex items-center font-extralight leading-none tabular-nums tracking-[-0.045em]"
            style={{
              height: layout.numSize,
              fontSize: numSize,
              fontFeatureSettings: '"tnum" 1, "ss01" 1',
              opacity: flipping ? 0 : paused ? 0.5 : 1,
              transform: `translate3d(0,${flipping ? 8 : 0}px,0) scale(${dial !== null ? 1.025 : 1})`,
              filter: finished ? `drop-shadow(0 0 30px ${rgba(mineral.glow, 0.42)})` : dial !== null ? `drop-shadow(0 0 22px ${rgba(mineral.glow, 0.28)})` : 'none',
              transition: reduced ? 'none' : `opacity 420ms ${EASE}, transform 520ms ${EASE}, filter 900ms ${EASE}`,
            }}
          >
            {parts.map((part, i) => (
              <span key={i} className="flex items-center">
                {i > 0 && (
                  <span
                    aria-hidden
                    className={`ad-silver mx-[0.02em] -translate-y-[0.06em] ${running && !reduced ? 'ad-colon' : ''}`}
                    style={{ fontSize: '0.82em', opacity: running ? undefined : 0.55 }}
                  >
                    :
                  </span>
                )}
                <span className="ad-silver">{part}</span>
              </span>
            ))}
          </div>

          {/* quiet controls flanking the falling stream */}
          {editing ? (
            <div className="pointer-events-auto mt-1 flex max-w-[92vw] flex-wrap items-center justify-center" onPointerDown={halt}>
              {SCENE_LABELS.map((w) => (
                <button
                  key={w}
                  type="button"
                  onPointerDown={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                  }}
                  onClick={() => commitLabel(w)}
                  className="min-h-[40px] px-2.5 text-[12.5px] font-light tracking-[0.3em] transition-colors duration-500 hover:text-white/95"
                  style={{ color: w === pomodoro.label ? glow : 'rgba(255,255,255,0.42)' }}
                >
                  {w}
                </button>
              ))}
            </div>
          ) : (
            <div className="mt-1 flex h-10 items-center">
              <div className="flex flex-1 justify-end">
                {status === 'idle' && <Whisper onClick={startNow}>开始</Whisper>}
                {active && <Whisper onClick={pomodoro.togglePause}>{running ? '暂停' : '继续'}</Whisper>}
                {finished && (
                  <Whisper onClick={() => { pomodoro.dismiss(); startNow(); }}>再沉积一层</Whisper>
                )}
              </div>
              <div style={{ width: gap }} aria-hidden />
              <div className="flex flex-1 justify-start">
                {status === 'idle' && !pureFocus && (
                  <span className="whitespace-nowrap px-2.5 text-[11.5px] font-light tracking-[0.26em] text-white/24">
                    {mode === 'countdown' ? '拖动灌沙 · 横滑翻转' : '横滑翻转'}
                  </span>
                )}
                {active && (
                  <>
                    <Whisper
                      disabled={pomodoro.elapsedMs < 60_000}
                      title={pomodoro.elapsedMs < 60_000 ? '满一分钟即可收存为地层' : '把这段时间沉积为今日的一层'}
                      onClick={pomodoro.finishSession}
                    >
                      收存
                    </Whisper>
                    <Whisper onClick={pomodoro.reset}>重置</Whisper>
                  </>
                )}
                {finished && <Whisper onClick={pomodoro.dismiss}>好</Whisper>}
              </div>
            </div>
          )}
        </div>
      )}

      {/* now-playing whisper */}
      <div
        inert={!showMusic}
        className="absolute bottom-[76px] left-6 max-w-[44vw]"
        style={{ opacity: showMusic ? 1 : 0, transition: `opacity 900ms ${EASE}`, pointerEvents: showMusic ? 'auto' : 'none' }}
      >
        <button
          type="button"
          onPointerDown={halt}
          onClick={onOpenMusic}
          className="flex min-h-[40px] max-w-full items-center gap-2 truncate text-[11.5px] font-light tracking-[0.16em] text-white/34 transition-colors duration-500 hover:text-white/80"
        >
          <span aria-hidden className={media.isPlaying && !reduced ? 'ad-breathe-dot' : ''}>♪</span>
          <span className="truncate">
            {media.title}
            {media.artist ? <span className="text-white/22"> — {media.artist}</span> : null}
          </span>
        </button>
      </div>
    </div>
  );
}
