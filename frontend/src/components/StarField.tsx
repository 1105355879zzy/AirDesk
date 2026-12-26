import { memo, useCallback, useEffect, useId, useRef, useState, type CSSProperties } from 'react';
import type { useDuration } from './focus/Duration';
import { dayIndex, parts } from './calendar';
import { useSceneMotion } from '../hooks/useSceneMotion';
import type { GalaxyView } from './clockMotion';
import { GalaxyCanvas } from './GalaxyCanvas';
import { orbitDawn } from './focus/orbitDawn';
import './stars.css';

// A fixed advance keeps the alignment of the stars, colon and numerals stable
// on both the Windows and WebView font stacks.
const GLYPHS: Record<string, string> = {
  0: 'M33 3C14 3 4 19 4 50S14 97 33 97 62 81 62 50 52 3 33 3Z',
  1: 'M12 22 37 4H39V99',
  2: 'M5 31C5 15 16 3 33 3 50 3 60 14 60 28 60 41 53 49 44 58L5 95V96H64',
  3: 'M6 4H59V5L29 43C48 39 62 50 62 69 62 85 50 97 32 97 15 97 4 86 3 71',
  4: 'M48 99V4H46L2 70V71H66',
  5: 'M59 4H13L7 47C12 41 20 37 31 37 50 37 61 49 61 66S50 97 32 97C16 97 5 87 4 74',
  6: 'M57 21C54 10 46 3 33 3 14 3 4 21 4 53 4 83 15 97 33 97 50 97 61 84 61 67S50 38 34 38C17 38 5 51 5 66',
  7: 'M3 4H63V5L21 99',
  8: 'M33 47C18 47 7 38 7 25S18 3 33 3 59 12 59 25 48 47 33 47 4 56 4 72 16 97 33 97 62 88 62 72 48 47 33 47Z',
  9: 'M9 79C12 90 20 97 33 97 52 97 62 79 62 47 62 17 51 3 33 3 16 3 5 16 5 33S16 62 32 62C49 62 61 49 61 34',
  ':': 'M13 25 18 31 13 37 8 31Z M13 63 18 69 13 75 8 69Z',
};

export const StarDigits = memo(function StarDigits({ value }: { value: string }) {
  let width = 0;
  const marks = Array.from(value, (ch, i) => {
    const x = width;
    width += ch === ':' ? 40 : 80;
    return <path key={i} d={GLYPHS[ch]} transform={`translate(${x})`}
      {...(ch === ':' ? { stroke: 'none', fill: 'currentColor' } : {})} />;
  });
  return (
    <>
      <span className="sr-only">{value}</span>
      <svg className="ad-star-type" aria-hidden viewBox={`-2 -2 ${width - 10} 104`} fill="none"
        stroke="currentColor" strokeWidth="5.4" strokeLinejoin="round">
        {marks}
      </svg>
    </>
  );
});

// Tap a sequence of empty points to trace a short-lived constellation.
const Constellation = memo(function Constellation({ view }: { view?: GalaxyView }) {
  const tap = useRef<{ id: number; x: number; y: number; moved?: boolean } | null>(null);
  const release = useCallback(() => {
    tap.current = null;
    if (view && view.offset) {
      view.offset = 0;
      view.refresh?.();
    }
  }, [view]);
  useEffect(() => release, [release]);
  const [points, setPoints] = useState<{ x: number; y: number }[]>([]);
  useEffect(() => {
    if (!points.length) return;
    const clear = window.setTimeout(() => setPoints([]), 4600);
    return () => window.clearTimeout(clear);
  }, [points]);
  return (
    <div className="ad-trace" aria-hidden
      onPointerDown={e => {
        if (!e.isPrimary || e.button !== 0) return;
        if (view && (e.clientX < 24 || e.clientX > innerWidth - 24 || e.clientY >= innerHeight - 56)) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        tap.current = { id: e.pointerId, x: e.clientX, y: e.clientY };
      }}
      onPointerMove={e => {
        const start = tap.current;
        if (start?.id !== e.pointerId) return;
        const dx = e.clientX - start.x, dy = e.clientY - start.y;
        if (!start.moved && Math.hypot(dx, dy) <= 10) return;
        start.moved = true;
        if (view && Math.abs(dy) > Math.abs(dx)) {
          view.offset = Math.max(-.21, Math.min(.42, -dy / (Math.min(innerWidth, innerHeight) * .78)));
          view.refresh?.();
        }
      }}
      onLostPointerCapture={e => { if (tap.current?.id === e.pointerId) release(); }}
      onPointerUp={e => {
        const start = tap.current;
        if (start?.id !== e.pointerId) return;
        release();
        if (start.moved || Math.hypot(e.clientX - start.x, e.clientY - start.y) > 10) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const x = (e.clientX - rect.left) * 100 / rect.width;
        const y = (e.clientY - rect.top) * 100 / rect.height;
        setPoints(previous => [...previous.slice(-7), { x, y }]);
      }}>
      {points.length > 0 && (
        <svg key={points.at(-1)!.x + ':' + points.at(-1)!.y} width="100%" height="100%">
          {points.map(({ x, y }, i) => (
            <g key={i}>
              {i > 0 && <line x1={`${points[i - 1].x}%`} y1={`${points[i - 1].y}%`}
                x2={`${x}%`} y2={`${y}%`} stroke="currentColor" opacity=".68" />}
              <svg x={`${x}%`} y={`${y}%`} overflow="visible" width="1" height="1" fill="currentColor">
                <path d="M0 -10 1.5 -1.5 8 0 1.5 1.5 0 10 -1.5 1.5 -8 0 -1.5 -1.5Z" />
                {i === points.length - 1 && <circle r="12" fill="none" stroke="currentColor" strokeWidth=".7" />}
              </svg>
            </g>
          ))}
        </svg>
      )}
    </div>
  );
});

// The outer ring uses the same Jan 1 origin and leap-year scale as the calendar.
const MarkedYear = memo(function MarkedYear({ day }: { day: number }) {
  const { year } = parts(day);
  const first = dayIndex(year, 0);
  const days = dayIndex(year + 1, 0) - first;
  const angle = (d: number) => (d - first) * 360 / days;
  return (
    <svg viewBox="-300 -300 600 600" fill="none" stroke="#ffda9f" className="ad-mark-year">
      <circle r="264" pathLength={days} strokeDasharray=".2 .8" strokeWidth="3" opacity=".43" />
      {Array.from({ length: 12 }, (_, i) => (
        <path key={i} d="M0 -259V-270" opacity=".68" transform={`rotate(${angle(dayIndex(year, i))})`} />
      ))}
      <circle key={day} className="ad-year-arc" r="256" transform="rotate(-90)"
        pathLength={days} strokeDasharray={`${day - first} ${days}`} strokeDashoffset={day - first} opacity=".78" />
      <g transform={`rotate(${angle(day)})`}>
        <path d="M0 -254l6 -10 -6 -10 -6 10Z" fill="#ffebbf" />
      </g>
    </svg>
  );
});

// One unit on the circle is one minute. A double gap leaves the fifth
// minute to the longer engraved mark. Keep the tiny dashes round.
const minuteDots = '.001 .999 .001 .999 .001 .999 .001 1.999';

// Twelve open arcs leave a gap around each five-minute mark. Fade the
// engraving where the projected rings cross the face of the dial.
const StarScale = memo(function StarScale({ minute }: { minute: number }) {
  const id = useId();
  return (
    <svg viewBox="-300 -300 600 600" fill="none">
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="-44" y1="-138" x2="44" y2="138">
          <stop stopColor="#c0d6e5" stopOpacity=".53" />
          <stop offset=".5" stopColor="#b1d5ef" stopOpacity=".05" />
          <stop offset="1" stopColor="#f0d7b1" stopOpacity=".53" />
        </linearGradient>
      </defs>
      <g stroke={`url(#${id})`} transform="rotate(2)">
        <circle r="227" pathLength="360" strokeDasharray="26 4" strokeWidth=".85" />
        <circle r="114" pathLength="360" strokeDasharray="26 4" strokeWidth=".75" opacity=".68" />
      </g>
      <circle r="114" pathLength="60" stroke="currentColor" strokeLinecap="round" strokeWidth="2.8"
        strokeDasharray=".001 4.999" opacity=".65" />
      <circle r="233" pathLength="60" stroke="#cedbea" strokeLinecap="round" strokeWidth="2.2"
        strokeDasharray={minuteDots} strokeDashoffset="-.9995" opacity=".69" />
      {Array.from({ length: 12 }, (_, i) => minute !== i * 5 && (
        <path key={i} transform={`rotate(${i * 30})`} fill="currentColor" fillRule="evenodd" opacity={i % 3 ? .83 : 1}
          d={i % 3 ? 'M0 -235 1.9 -227 0 -224 -1.9 -227Z'
            : 'M0 -244 3.5 -227 0 -221 -3.5 -227Z M0 -238 -1.8 -227 0 -224 1.8 -227Z'} />
      ))}
    </svg>
  );
});

// A short luminous trail travels with each star, ending at its exact bearing.
function StarTrail({ radius }: { radius: number }) {
  const id = useId();
  return <svg viewBox="-300 -300 600 600" fill="none">
    <defs>
      <linearGradient id={id}>
        <stop stopColor="#f0bb7c" stopOpacity="0" />
        <stop offset="1" stopColor="#ffedc5" />
      </linearGradient>
    </defs>
    <path d={`M${-radius * .866} ${-radius / 2} A${radius} ${radius} 0 0 1 0 ${-radius}`}
      stroke={`url(#${id})`} strokeWidth="1.6" />
  </svg>;
}

const orbitAt = (degrees: number) => ({ '--orbit-angle': `${degrees}deg` } as CSSProperties);

// The dial and the calendar share a north-up view of the star field.
export const Galaxy = memo(function Galaxy({ hour, minute, interactive, markedDay }: {
  hour: number; minute: number; interactive: boolean; markedDay?: number;
}) {
  const [view] = useState<GalaxyView>(() => ({ offset: 0 }));
  return (
    <div className="ad-space ad-galaxy" aria-hidden>
      <div className="ad-disc">
        <GalaxyCanvas destination="clock" view={view} />
        <div className="ad-orbital-plane">
          <StarScale minute={minute} />
          {markedDay !== undefined && <MarkedYear day={markedDay} />}
          <div className="ad-orbit-min" style={orbitAt(minute * 6)}><StarTrail radius={227} /><i /></div>
          <div className="ad-orbit-hour" style={orbitAt(hour * 30 + minute / 2)}><StarTrail radius={114} /><i /></div>
        </div>
      </div>
      {interactive && <Constellation view={view} />}
    </div>
  );
});

const OrbitDial = memo(function OrbitDial({ turn }: { turn?: number }) {
  return (
    <svg viewBox="-250 -250 500 500" fill="none" stroke="currentColor" strokeWidth=".85" className="ad-dial">
      <circle r="212" opacity=".42" />
      <circle r="219" opacity=".6" pathLength="120" strokeDasharray=".11 .89" strokeDashoffset=".055" />
      <circle r="174" opacity=".5" />
      <circle r="169" opacity=".3" />
      {turn !== undefined && (
        <circle r="192" stroke="#07101c" strokeWidth="36" opacity=".68" />
      )}
      <circle r="209" pathLength="60" strokeDasharray=".039 .961 .039 .961 .039 .961 .039 1.961"
        strokeDashoffset="-.9805" strokeWidth="6" opacity=".7" />
      {Array.from({ length: 12 }, (_, i) => (
        <g key={i} transform={`rotate(${30 * i})`}>
          {turn === undefined ? <>
            <path d="M0 -211V-195M0 -188V-174" />
            <path d="M0 -194 3 -191 0 -188 -3 -191Z" fill={i % 3 ? 'none' : 'currentColor'} />
          </> : (
            <text transform={`translate(0 -198) rotate(${-30 * i})`} textAnchor="middle"
              y="5.4" fill="currentColor" stroke="none" fontSize="16" fontWeight="450">
              {turn * 60 + (i || 12) * 5}
            </text>
          )}
          {turn !== undefined ? <path d="M0 -212V-223" /> :
            i % 3 === 0 && <path d="M-7 -216 0 -227 7 -216 0 -205Z M0 -209V-242" />}
        </g>
      ))}
    </svg>
  );
});

function Valley({ daylight, running }: { daylight: number; running: boolean }) {
  const sky = useSceneMotion(orbitDawn, running, daylight);
  return <canvas ref={sky} />;
}

export function Orbit({ progress, daylight, running, interactive, dial }: {
  progress: number; daylight?: number; running: boolean;
  interactive: boolean; dial?: ReturnType<typeof useDuration>;
}) {
  const laps = dial ? Math.floor((dial.value - 1) / 60) : 0;
  const arc = dial ? dial.value / 60 - laps : progress;
  return (
    <div className="ad-space ad-orbit" aria-hidden data-dialing={dial?.dialing}>
      <div className="ad-ridge">
        {daylight !== undefined && <Valley daylight={daylight} running={running} />}
      </div>
      <div className="ad-instrument">
        <OrbitDial turn={dial?.dialing ? laps : undefined} />
        <svg className="ad-orbit-filigree" viewBox="-250 -250 500 500" fill="none" stroke="currentColor" strokeWidth=".74">
          <path d="M0 -213 184.46 -106.5V106.5L0 213 -184.46 106.5V-106.5Z" />
          <path d="M213 0 106.5 -184.46H-106.5L-213 0 -106.5 184.46H106.5Z" />
        </svg>
        <svg className="ad-orbit-fill" viewBox="-250 -250 500 500" fill="none" stroke="currentColor">
          <circle r="181" strokeWidth="1" opacity=".28" />
          {laps > 0 && <circle r="185" strokeWidth="1" opacity=".65" />}
          {laps > 1 && <circle r="189" strokeWidth="1" opacity=".65" />}
          <circle r="181" strokeWidth="2" transform="rotate(-90)" pathLength="1" strokeDasharray={`${arc} 1`} />
          {dial?.dialing && (
            <g transform={`rotate(${arc * 360})`} stroke="#ffdcaa">
              <path d="M0 -214V-225" strokeWidth="3" strokeLinecap="round" />
              <path d="M0 -187 4 -179H-4Z" fill="#ffdcaa" stroke="none" />
            </g>
          )}
        </svg>
        <div className="ad-orbit-pivot" style={{ transform: `rotate(${arc * 360}deg)` }}>
          <div className="ad-axis" />
          {dial && <i className="ad-orbit-grip" />}
        </div>
      </div>
      {interactive && <Constellation />}
      {dial && (
        <svg className="ad-orbit-touch" viewBox="-250 -250 500 500" fill="none">
          <circle r="191" stroke="transparent" strokeWidth="52" vectorEffect="non-scaling-stroke" {...dial.ring} />
        </svg>
      )}
    </div>
  );
}
