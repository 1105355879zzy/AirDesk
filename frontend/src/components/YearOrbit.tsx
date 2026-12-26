import { memo, useLayoutEffect, useRef, useState, type PointerEvent } from 'react';
import { Moon, Orbit } from 'lucide-react';
import { GalaxyCanvas } from './GalaxyCanvas';
import { clampDay, dayIndex, firstDay, lastDay, parts, shiftMonth } from './calendar';
import type { GalaxyView } from './clockMotion';
import { lunarPhase } from './lunarPhase';
import { MoonFace } from './MoonCoast';

const turn = Math.PI * 2;
const angleAt = (x: number, y: number) => (Math.atan2(x, -y) + turn) % turn;
const yearLength = (year: number) => dayIndex(year + 1, 0) - dayIndex(year, 0);

function YearSky({ angle }: { angle: number }) {
  const [view] = useState<GalaxyView>(() => ({ offset: .16 * Math.cos(angle) }));
  useLayoutEffect(() => {
    view.offset = .16 * Math.cos(angle);
    view.refresh?.();
  }, [view, angle]);
  return <GalaxyCanvas destination="calendar" view={view} />;
}

type Sweep = {
  pointer: number; x: number; y: number; radius: number;
  start: number; year: number; angle: number;
};

export default memo(function YearOrbit({ day, lunar, select }: {
  day: number; lunar: boolean; select: (day: number) => void;
}) {
  const [showMoon, setShowMoon] = useState(lunar);
  const sweep = useRef<Sweep | null>(null);
  const { year, month, date, text } = parts(day);
  const phase = showMoon ? lunarPhase(+new Date(year, month, date, 21)) : null;
  const first = dayIndex(year, 0);
  const days = yearLength(year);
  const elapsed = day - first;
  const angle = turn * elapsed / days;

  function seek(e: PointerEvent<HTMLButtonElement>) {
    const s = sweep.current;
    if (!s || e.pointerId !== s.pointer) return;
    const dx = e.clientX - s.x, dy = e.clientY - s.y;
    if (Math.hypot(dx, dy) < s.radius * .5) return;
    const next = angleAt(dx, dy);
    // Passing twelve o'clock changes year, with each leap day on its own tick.
    if (next - s.angle < -Math.PI) s.year++;
    if (next - s.angle > Math.PI) s.year--;
    s.angle = next;
    const value = dayIndex(s.year, 0) + Math.round(next * yearLength(s.year) / turn);
    select(clampDay(value));
  }
  function cancel(e: PointerEvent<HTMLButtonElement>) {
    const s = sweep.current;
    if (!s || s.pointer !== e.pointerId) return;
    select(s.start);
    sweep.current = null;
  }

  return (
    <div className="ad-year-orbit">
      {!showMoon && <YearSky angle={angle} />}
      <button type="button" role="slider" className="ad-year-track" aria-label="沿年轮拨动日期"
        aria-valuemin={firstDay} aria-valuemax={lastDay} aria-valuenow={day} aria-valuetext={text}
        onKeyDown={e => {
          const delta = ({ ArrowLeft: -1, ArrowRight: 1, ArrowDown: -1, ArrowUp: 1 })[e.key];
          const page = e.key === 'PageUp' ? 1 : e.key === 'PageDown' ? -1 : 0;
          if (!page && !delta && e.key !== 'Home' && e.key !== 'End') return;
          e.preventDefault();
          select(page ? shiftMonth(day, page) : delta ? clampDay(day + delta) : e.key === 'Home' ? first : first + days - 1);
        }}
        onPointerDown={e => {
          if (!e.isPrimary || e.button !== 0) return;
          const r = e.currentTarget.getBoundingClientRect();
          const radius = r.width / 2, x = r.left + radius, y = r.top + radius;
          if (Math.hypot(e.clientX - x, e.clientY - y) > radius * 1.08) return;
          sweep.current = { pointer: e.pointerId, start: day, year, x, y, radius, angle: angleAt(e.clientX - x, e.clientY - y) };
          e.currentTarget.setPointerCapture(e.pointerId);
          seek(e);
        }}
        onPointerMove={seek}
        onPointerUp={e => {
          if (sweep.current?.pointer !== e.pointerId) return;
          seek(e);
          sweep.current = null;
        }}
        onPointerCancel={cancel} onLostPointerCapture={cancel}>
        <svg aria-hidden viewBox="0 0 240 240" fill="none" stroke="currentColor">
          <circle cx="120" cy="120" r="98" strokeWidth=".6" opacity=".26" />
          <circle cx="120" cy="120" r="105" pathLength={days} strokeDasharray=".28 .72" strokeWidth="2" opacity=".44" />
          {Array.from({ length: 12 }, (_, i) => (
            <path key={i} transform={`rotate(${360 * (dayIndex(year, i) - first) / days} 120 120)`}
              d="M120 18V10" opacity=".85" />
          ))}
          <circle key={year} className="ad-year-gold" transform="rotate(-90 120 120)" stroke="#f4ce9d"
            cx="120" cy="120" r="98" pathLength={days} strokeDasharray={`${elapsed} ${days}`} />
          <g className="ad-year-hand" style={{ transform: `matrix(${Math.cos(angle)},${Math.sin(angle)},${-Math.sin(angle)},${Math.cos(angle)},0,0)` }}>
            <circle cx="120" cy="22" r="7" fill="#ffd6a0" opacity=".19" stroke="none" />
            <circle cx="120" cy="22" r="3.5" fill="#ffedcc" stroke="#ffcc8c" />
          </g>
        </svg>
      </button>
      <button type="button" className="ad-year-face" aria-pressed={showMoon}
        aria-label={phase ? `21 时，${phase.label}，亮面约 ${phase.percent}%，切换到年轮` : '查看所选日期的月相'}
        onClick={() => setShowMoon(!showMoon)}>
        {phase && <>
          <span className="ad-calendar-luna"><MoonFace fraction={phase.fraction} waxing={phase.waxing} /></span>
          <span className="ad-calendar-phase" role="status">
            <time>21:00</time>{phase.label} {phase.percent}%
          </span>
        </>}
        <span className="ad-calendar-switch" aria-hidden>
          {showMoon ? <><Orbit size={15} />年轮</> : <><Moon size={15} />月相</>}
        </span>
      </button>
    </div>
  );
});
