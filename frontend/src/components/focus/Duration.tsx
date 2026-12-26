import { memo, useEffect, useLayoutEffect, useRef, useState, type PointerEvent } from 'react';
import { Check, Minus, Play, Plus } from 'lucide-react';
import { formatEndTime } from '../../hooks/usePomodoro';
import { StarDigits } from '../StarField';
import { clamp } from './types';
import { PixelDigits } from './FocusDigits';

const TICKS = [5, 15, 25, 45, 60, 90, 120, 180];
const MAX = TICKS[TICKS.length - 1];
const minutes = (value: number) => clamp(Math.round(value), 1, MAX);
const turn = 2 * Math.PI;

// Give each engraved number the same finger space. The short lead-in
// before 5 still selects 1–4; a small detent holds each marked minute.
const START = .5;
const SPAN = TICKS.length - 1 + START;
function fraction(value: number) {
  if (value <= TICKS[0]) return START * (value - 1) / (TICKS[0] - 1) / SPAN;
  const i = TICKS.findIndex(t => t >= value);
  return (START + i - 1 + (value - TICKS[i - 1]) / (TICKS[i] - TICKS[i - 1])) / SPAN;
}

function railValue(t: number) {
  const p = clamp(t, 0, 1) * SPAN - START;
  // Compress the interval between detents. Snapping only at the ends
  // would otherwise skip 170–179 minutes as the finger nears 180.
  const detent = .14;
  if (p < 0) return minutes(1 + (TICKS[0] - 1) * Math.min(1, (p + START) / (START - detent)));
  if (p >= TICKS.length - 1) return MAX;
  const i = Math.floor(p);
  const along = clamp((p - i - detent) / (1 - detent * 2), 0, 1);
  return minutes(TICKS[i] + (TICKS[i + 1] - TICKS[i]) * along);
}

type Drag = {
  id: number;
  x: number;
  y: number;
  width: number;
  value: number;
  angle?: number;
  origin?: number;
};

// The digits, ring and rail preview locally. Only a completed gesture updates the journal.
export function useDuration(enabled: boolean, totalMs: number, save: (m: number) => void) {
  const preset = minutes(totalMs / 60_000);
  const [preview, setPreview] = useState<number | null>(null);
  const [fine, setFine] = useState(false);
  const [dialing, setDialing] = useState(false);
  const [sliding, setSliding] = useState<'adjust' | 'cancel' | null>(null);
  const drag = useRef<Drag | null>(null);
  const wheel = useRef(0);
  const skipClick = useRef(false);
  const tapTimer = useRef<number>(0);
  const value = preview ?? preset;
  const current = useRef({ value, save });
  current.current = { value, save };

  const cancel = () => {
    window.clearTimeout(wheel.current);
    window.clearTimeout(tapTimer.current);
    if (drag.current?.origin !== undefined) skipClick.current = true;
    drag.current = null;
    setPreview(null);
    setDialing(false);
    setSliding(null);
  };
  useEffect(() => {
    if (!enabled) return;
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || drag.current || !(e.target instanceof Element) ||
          !e.target.closest('.ad-focus-adjust, .ad-minute-steps, .ad-focus-rail, .ad-orbit-touch')) return;
      const d = e.deltaY || e.deltaX;
      if (!d) return;
      e.preventDefault();
      const m = minutes(current.current.value + (e.shiftKey ? 5 : 1) * (d < 0 ? 1 : -1));
      current.current.value = m;
      setPreview(m);
      window.clearTimeout(wheel.current);
      wheel.current = window.setTimeout(() => {
        current.current.save(m);
        setPreview(null);
      }, 500);
    };
    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('resize', cancel);
    document.addEventListener('visibilitychange', cancel);
    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('resize', cancel);
      document.removeEventListener('visibilitychange', cancel);
      cancel();
      setFine(false);
    };
  }, [enabled]);

  const move = (e: PointerEvent) => {
    const d = drag.current;
    if (d?.id !== e.pointerId) return;
    if (d.origin !== undefined) {
      const dy = d.y - e.clientY;
      const dx = Math.abs(e.clientX - d.x);
      if (!skipClick.current && Math.max(dx, Math.abs(dy)) < 9) return;
      skipClick.current = true;
      // A sideways slip returns to the starting time. Don't move the hit
      // target as the readout goes from mm:ss to h:mm:ss under the finger.
      const outside = dx > Math.max(64, d.width / 2);
      const steps = outside ? 0 : Math.sign(dy) * Math.round(Math.abs(dy) / 18);
      const value = minutes(d.origin + steps * 5);
      if (d.value !== value && TICKS.includes(value)) navigator.vibrate?.(8);
      d.value = value;
      setSliding(outside ? 'cancel' : 'adjust');
    } else if (d.angle === undefined) {
      const m = railValue((e.clientX - d.x) / d.width);
      if (m !== d.value && TICKS.includes(m)) navigator.vibrate?.(8);
      d.value = m;
    } else {
      const dx = e.clientX - d.x, dy = e.clientY - d.y;
      const angle = Math.atan2(dy, dx);
      // Follow the shortest arc across the seam. Ignore jumps through the centre.
      const delta = ((angle - d.angle + turn * 1.5) % turn) - Math.PI;
      d.angle = angle;
      if (Math.hypot(dx, dy) < d.width * .19 || Math.abs(delta) > Math.PI / 2) return;
      d.value = clamp(d.value + delta * 60 / turn, 1, MAX);
    }
    setPreview(minutes(d.value));
  };

  const down = (e: PointerEvent, dial: boolean) => {
    if (!enabled || !e.isPrimary || e.button !== 0 || drag.current) return;
    e.stopPropagation();
    window.clearTimeout(wheel.current);
    const rect = e.currentTarget.getBoundingClientRect();
    const x = rect.left + (dial ? rect.width / 2 : 0);
    const y = rect.top + rect.height / 2;
    drag.current = { id: e.pointerId, x, y, width: rect.width, value,
      angle: dial ? Math.atan2(e.clientY - y, e.clientX - x) : undefined };
    e.currentTarget.setPointerCapture(e.pointerId);
    if (dial) {
      setFine(false);
      setDialing(true);
    } else move(e);
  };
  const up = (e: PointerEvent) => {
    const d = drag.current;
    if (d?.id !== e.pointerId) return;
    move(e);
    if (d.origin !== undefined && !skipClick.current) {
      drag.current = null;
      // After a flick WebView may swallow the next tap's click.
      if (e.pointerType === 'touch') {
        const button = e.currentTarget;
        const { clientX, clientY } = e;
        tapTimer.current = window.setTimeout(() => {
          if (button.contains(document.elementFromPoint(clientX, clientY))) setFine(true);
        }, 80);
      }
      return;
    }
    const m = minutes(d.value);
    cancel();
    if (m !== preset) save(m);
  };
  const abandon = (e: PointerEvent) => {
    if (drag.current?.id === e.pointerId) cancel();
  };
  const step = (m: number) => {
    cancel();
    save(minutes(m));
  };
  const finish = () => {
    // A wheel preview normally commits after 500ms. Closing sooner must
    // keep the value that was visible without leaving a delayed write.
    if (preview !== null && !drag.current) step(preview);
    else cancel();
    setFine(false);
  };
  const events = { onPointerMove: move, onPointerUp: up, onPointerCancel: abandon, onLostPointerCapture: abandon };
  return {
    value, fine, finish, step, dialing, sliding,
    dragging: () => drag.current !== null,
    adjust: {
      ...events,
      onPointerDown(e: PointerEvent) {
        if (!enabled || !e.isPrimary || e.button !== 0 || drag.current) return;
        window.clearTimeout(wheel.current);
        window.clearTimeout(tapTimer.current);
        skipClick.current = false;
        drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, value, origin: value, width: e.currentTarget.clientWidth };
        e.currentTarget.setPointerCapture(e.pointerId);
      },
      onClick(e: React.MouseEvent) {
        window.clearTimeout(tapTimer.current);
        if (!e.detail || !skipClick.current) setFine(true);
      },
    },
    ring: { ...events, onPointerDown: (e: PointerEvent) => down(e, true) },
    rail: { ...events, onPointerDown: (e: PointerEvent) => down(e, false) },
  };
}

type DurationControl = ReturnType<typeof useDuration>;

export function EndEstimate({ value }: { value: number }) {
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    const refresh = () => setNow(Date.now());
    const id = window.setTimeout(refresh, 60_000 - now % 60_000);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      window.clearTimeout(id);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, [now]);
  const end = new Date(now + value * 60_000);
  const tomorrow = end.getDate() !== new Date(now).getDate();
  return <div className="ad-duration-end">预计{tomorrow && '明天'} <time>{formatEndTime(end)}</time> 结束</div>;
}

export function DurationSheet({ control, pixel, start }: { control: DurationControl; pixel: boolean; start: () => void }) {
  const { value, finish, step } = control;
  const Digits = pixel ? PixelDigits : StarDigits;
  const dialog = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const el = dialog.current!;
    el.showModal();
    return () => el.close();
  }, []);
  return (
    <dialog ref={dialog} aria-label="调整专注时长" className="ad-duration-sheet"
      onCancel={finish} onClickCapture={e => { if (control.dragging()) e.stopPropagation(); }}
      onClick={e => { if (e.target === e.currentTarget) finish(); }}>
      <div className="ad-duration-face">
        <EndEstimate value={value} />
        <div className="ad-minute-steps" role="group" aria-label="微调时长">
          <button type="button" aria-label="减少一分钟" disabled={value <= 1} onClick={() => step(value - 1)}><Minus size={18} /></button>
          <span aria-live="polite" aria-atomic="true"><Digits value={String(value)} /><small>分钟</small></span>
          <button type="button" aria-label="增加一分钟" disabled={value >= MAX} onClick={() => step(value + 1)}><Plus size={18} /></button>
        </div>
        <DurationRail control={control} />
        <div className="ad-duration-actions">
          <button type="button" aria-label="完成微调" onClick={finish}><Check size={16} />完成</button>
          <button type="button" aria-label={`开始计时，${value} 分钟`} onClick={start}><Play size={13} fill="currentColor" />开始</button>
        </div>
      </div>
    </dialog>
  );
}

const Graduations = memo(function Graduations() {
  return <svg aria-hidden viewBox="0 0 300 24" preserveAspectRatio="none">
    {Array.from({ length: 31 }, (_, i) => (
      <path key={i} d={`M${i * 10} 21V${i % 4 === 2 ? 6 : i % 2 ? 16 : 12}`} vectorEffect="non-scaling-stroke" />
    ))}
  </svg>;
});

function DurationRail({ control }: { control: DurationControl }) {
  const { value, step, rail } = control;
  return (
    <div className="ad-focus-rail" {...rail} role="slider" tabIndex={0} aria-label="专注时长（分钟）"
      aria-valuemin={1} aria-valuemax={MAX} aria-valuenow={value} aria-valuetext={`${value} 分钟`}
      onKeyDown={e => {
        const amount = e.shiftKey ? 5 : 1;
        if (e.key === 'ArrowRight' || e.key === 'ArrowUp') step(value + amount);
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') step(value - amount);
        else if (e.key === 'Home') step(1);
        else if (e.key === 'End') step(MAX);
        else return;
        e.preventDefault();
      }}>
      <Graduations />
      <i aria-hidden style={{ left: `${fraction(value) * 100}%` }} />
      {TICKS.map(t => (
        <span key={t} aria-hidden data-selected={t === value} style={{ left: `${fraction(t) * 100}%` }}>{t}</span>
      ))}
    </div>
  );
}
