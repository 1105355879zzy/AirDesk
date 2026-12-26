import { memo, useRef, type PointerEvent } from 'react';
import './standby.css';

const ticks = Array.from({ length: 60 }, (_, index) => (
  <path key={index} transform={`rotate(${index * 6})`}
    d={`M0 -197v${index % 5 ? 7 : 19}`} opacity={index % 5 ? .42 : .9} strokeWidth={index % 5 ? 2 : 4} />
));

/** Only the grooves move. The label always reads the actual local time. */
export default memo(function Turntable({ now, interactive }: { now: Date; interactive: boolean }) {
  const disc = useRef<HTMLSpanElement>(null);
  const drag = useRef<{ id: number; x: number; y: number; angle: number; at: number; speed: number; moved: boolean } | null>(null);
  const rotation = useRef(0);
  const minute = now.getMinutes();
  const hour = now.getHours() % 12;

  const rotate = (degrees: number, duration = 0) => {
    const el = disc.current;
    if (!el) return;
    rotation.current += degrees;
    el.style.transitionDuration = `${duration}ms`;
    el.style.transform = `rotate(${rotation.current}deg)`;
  };
  const grab = (e: PointerEvent) => {
    if (!e.isPrimary || e.button !== 0 || !disc.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = rect.x + rect.width / 2;
    const y = rect.y + rect.height / 2;
    const matrix = new DOMMatrixReadOnly(getComputedStyle(disc.current).transform);
    rotation.current = Math.atan2(matrix.b, matrix.a) * 180 / Math.PI;
    rotate(0);
    drag.current = { id: e.pointerId, x, y, angle: Math.atan2(e.clientY - y, e.clientX - x), at: e.timeStamp, speed: 0, moved: false };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const move = (e: PointerEvent) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x, dy = e.clientY - d.y;
    const angle = Math.atan2(dy, dx);
    const delta = ((angle - d.angle) * 180 / Math.PI + 540) % 360 - 180;
    d.angle = angle;
    if (dx * dx + dy * dy < 400) return;
    d.speed = delta / Math.max(10, e.timeStamp - d.at);
    d.at = e.timeStamp;
    d.moved ||= Math.abs(delta) > .45;
    rotate(delta);
  };
  const coast = (speed: number) => {
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      rotate(380 * Math.max(-1, Math.min(1, speed)), 1150);
    }
  };
  const release = (e: PointerEvent) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    if (!d.moved) coast(.42);
    else if (e.timeStamp - d.at < 90) coast(d.speed);
  };

  return (
    <button type="button" className="ad-vinyl" aria-label="拨动唱片" disabled={!interactive}
      onPointerDown={grab} onPointerMove={move} onPointerUp={release}
      onLostPointerCapture={() => { drag.current = null; }}
      onClick={e => { if (e.detail === 0) coast(.42); }}>
      <span ref={disc} />
      <svg aria-hidden viewBox="-500 -500 1000 1000" fill="none" stroke="currentColor">
        {ticks}
        <path d="M0 -158 6 -147H-6Z" fill="#f5ddb1" stroke="none" />
        <path transform={`rotate(${30 * hour + minute / 2})`} d="M0 24V-106" strokeWidth="10" />
        <path transform={`rotate(${6 * minute})`} d="M0 32V-168" stroke="#bcd8f8" strokeWidth="5" />
        <circle r="11" fill="#f5ddb1" stroke="#101621" strokeWidth="4" />
      </svg>
    </button>
  );
});
