import { memo, useEffect, useId, useRef, useState, type PointerEvent } from 'react';
import maria from '../assets/clock/maria.webp';
import { lunarPhase, sunlit } from './lunarPhase';
import { moonWater } from './clockMotion';
import { useSceneMotion } from '../hooks/useSceneMotion';
import './moon.css';

function dateAt(now: Date, offset: number) {
  const d = new Date(+now);
  d.setDate(now.getDate() + offset);
  return d;
}

export function MoonFace({ fraction, waxing }: { fraction: number; waxing: boolean }) {
  const clip = useId();
  return (
    <svg viewBox="0 0 320 320" aria-hidden="true">
      <defs><clipPath id={clip}><path d={sunlit(fraction, waxing)} /></clipPath></defs>
      <image width="320" height="320" href={maria} opacity=".12" />
      <image width="320" height="320" href={maria} clipPath={`url(#${clip})`} />
      <circle cx="160" cy="160" r="159.55" stroke="#e3f5ff" strokeWidth=".9" opacity=".41" fill="none" />
    </svg>
  );
}

export default memo(function MoonCoast({ now, interactive }: { now: Date; interactive: boolean }) {
  const [reading, setReading] = useState<number | null>(null);
  const [dragging, setDragging] = useState(false);
  const drag = useRef<{ id: number; x: number; width: number; initial: number; moved: boolean } | null>(null);
  const visible = interactive && reading !== null;
  const offset = visible ? reading : 0;
  const when = dateAt(now, offset);
  const { label, fraction, percent, waxing } = lunarPhase(+when);
  const sea = useSceneMotion(moonWater, true, (waxing ? 1 : -1) * Math.round(fraction * 10000) / 10000);
  const date = offset ? `${when.getMonth() + 1} 月 ${when.getDate()} 日` : '今天';

  useEffect(() => {
    if (!interactive) {
      setReading(null);
      setDragging(false);
      drag.current = null;
    }
    if (!visible || dragging) return;
    const id = window.setTimeout(() => setReading(null), 5200);
    return () => window.clearTimeout(id);
  }, [interactive, visible, dragging, reading]);

  function preview(days: number) {
    setReading(Math.max(-30, Math.min(30, days)));
  }

  function scrub(e: PointerEvent<HTMLDivElement>) {
    const start = drag.current;
    if (start?.id !== e.pointerId) return;
    const dx = e.clientX - start.x;
    if (!start.moved && Math.abs(dx) < 7) return;
    start.moved = true;
    preview(start.initial + Math.round(dx * 16 / start.width));
  }

  return (
    <div className="ad-moon-coast">
      <canvas ref={sea} className="ad-moon-sea" aria-hidden />
      <div className="ad-moon-track" data-reading={visible}>
        <div className="ad-moon-glow" style={{ opacity: .23 + Math.sqrt(fraction) * .77 }} />
        <div className="ad-moon-disk" role={interactive ? 'slider' : undefined} tabIndex={interactive ? 0 : undefined}
          aria-hidden={!interactive} aria-label="左右滑动月亮预览月相" aria-valuemin={-30} aria-valuemax={30}
          aria-valuenow={offset} aria-valuetext={`${date}，${label}，亮面约 ${percent}%`}
          onPointerDown={e => {
            if (!interactive || !e.isPrimary || e.button !== 0) return;
            e.currentTarget.setPointerCapture(e.pointerId);
            drag.current = { id: e.pointerId, x: e.clientX, width: e.currentTarget.offsetWidth, initial: offset, moved: false };
            setDragging(true);
          }}
          onPointerMove={scrub}
          onPointerUp={e => {
            if (e.pointerId !== drag.current?.id) return;
            scrub(e);
            if (!drag.current.moved) setReading(visible ? null : 0);
            drag.current = null;
            setDragging(false);
          }}
          onLostPointerCapture={e => {
            if (e.pointerId !== drag.current?.id) return;
            drag.current = null;
            setReading(null);
            setDragging(false);
          }}
          onKeyDown={e => {
            if (e.key === 'ArrowLeft') preview(offset - 1);
            else if (e.key === 'ArrowRight') preview(offset + 1);
            else if (e.key === 'Home') preview(-30);
            else if (e.key === 'End') preview(30);
            else if (e.key === 'Enter' || e.key === ' ') setReading(visible ? null : 0);
            else if (e.key === 'Escape') setReading(null);
            else return;
            e.preventDefault();
          }}>
          <MoonFace fraction={fraction} waxing={waxing} />
        </div>
        {visible && <div className="ad-moon-reading" aria-hidden="true">
          <div>{date}<span>{label}</span>{percent}%</div>
          <small>{offset ? '轻点回到今天' : '左右滑动查看月相'}</small>
        </div>}
      </div>
    </div>
  );
});
