/**
 * Focus page — the corner readout.
 *
 * Two offline glyph systems, picked by scene, so the clock belongs to the
 * painting behind it:
 *
 *   eclipse  a hand-built 5×7 pixel font emitted as inline <rect>s. No font
 *            file, no webfont request, no OS-dependent metrics — it renders
 *            identically on Windows Chromium and the tablet browser.
 *   sea      a hairline-weight system sans with tabular figures and a cool
 *            silver gradient, the way the rest of the quiet page is set.
 *
 * Both answer the timer state with a change you can feel but barely see:
 * colour temperature, a halo, and how the colon breathes.
 */
import { useMemo } from 'react';
import type { PomodoroMode, PomodoroStatus } from '../../hooks/usePomodoro';
import type { FocusSceneId } from './types';

const ROWS = 7;
const DIGIT_ADVANCE = 6;
const COLON_ADVANCE = 3;
/** The colon's dot sits one cell in, so its 3-cell slot reads symmetric. */
const COLON_INSET = 1;

const DIGITS: Record<string, readonly string[]> = {
  '0': ['01110', '10001', '10011', '10101', '11001', '10001', '01110'],
  '1': ['00100', '01100', '00100', '00100', '00100', '00100', '01110'],
  '2': ['01110', '10001', '00001', '00010', '00100', '01000', '11111'],
  '3': ['11111', '00010', '00100', '00010', '00001', '10001', '01110'],
  '4': ['00010', '00110', '01010', '10010', '11111', '00010', '00010'],
  '5': ['11111', '10000', '11110', '00001', '00001', '10001', '01110'],
  '6': ['00110', '01000', '10000', '11110', '10001', '10001', '01110'],
  '7': ['11111', '00001', '00010', '00100', '01000', '01000', '01000'],
  '8': ['01110', '10001', '10001', '01110', '10001', '10001', '01110'],
  '9': ['01110', '10001', '10001', '01111', '00001', '00010', '01100'],
};

/** Two dots on rows 1 and 5 — symmetric about the 7-row centre. */
const COLON = ['0', '1', '0', '0', '0', '1', '0'];

const EDGE_BG =
  'linear-gradient(180deg, rgba(240,164,74,0) 0%, rgba(240,164,74,0.5) 24%, rgba(255,212,154,0.9) 50%, rgba(240,164,74,0.5) 76%, rgba(240,164,74,0) 100%)';

interface EclipseTone {
  color: string;
  glow: string;
  edgeOpacity: number;
  edgeClass: string;
}

/** Eclipse: one amber family, cooler and dimmer as the session settles. */
const ECLIPSE: Record<PomodoroStatus, EclipseTone> = {
  idle: {
    color: 'rgba(240,164,74,0.62)',
    glow: 'drop-shadow(0 0 5px rgba(240,164,74,0.16))',
    edgeOpacity: 0.42,
    edgeClass: '',
  },
  running: {
    color: 'rgba(255,218,170,0.97)',
    glow: 'drop-shadow(0 0 8px rgba(240,164,74,0.34))',
    edgeOpacity: 0.9,
    edgeClass: 'ad-fd-edge',
  },
  paused: {
    color: 'rgba(184,164,144,0.5)',
    glow: 'none',
    edgeOpacity: 0.3,
    edgeClass: '',
  },
  finished: {
    color: 'rgba(255,232,196,1)',
    glow: 'drop-shadow(0 0 11px rgba(240,164,74,0.44))',
    edgeOpacity: 0.78,
    edgeClass: '',
  },
};

interface SeaTone {
  opacity: number;
  glow: string;
}

/** Sea: the digits go from quiet graphite to first light. */
const SEA: Record<PomodoroStatus, SeaTone> = {
  idle: { opacity: 0.74, glow: 'none' },
  running: { opacity: 0.93, glow: 'drop-shadow(0 0 10px rgba(196,216,255,0.16))' },
  paused: { opacity: 0.5, glow: 'none' },
  finished: { opacity: 0.98, glow: 'drop-shadow(0 0 12px rgba(255,228,194,0.24))' },
};

const SEA_DAY = 'linear-gradient(180deg, #ffffff 0%, #e9edf4 44%, #c3cad7 80%, #a8b1c0 100%)';
const SEA_NIGHT = 'linear-gradient(180deg, #f5f8ff 0%, #dde5f2 44%, #b4bed1 80%, #98a3b7 100%)';

function PixelText({ text, unit, live }: { text: string; unit: number; live: boolean }) {
  const model = useMemo(() => {
    let x = 0;
    const digits: { x: number; rows: readonly string[] }[] = [];
    const colons: number[] = [];
    for (const ch of text) {
      if (ch === ':') {
        colons.push(x + COLON_INSET);
        x += COLON_ADVANCE;
      } else if (ch === ' ') {
        x += 3;
      } else {
        const rows = DIGITS[ch] as readonly string[] | undefined;
        if (rows) digits.push({ x, rows });
        x += DIGIT_ADVANCE;
      }
    }
    return { digits, colons, width: Math.max(1, x - 1) };
  }, [text]);

  const w = model.width * unit;
  const h = ROWS * unit;

  return (
    <svg
      aria-hidden
      className="block shrink-0"
      width={w}
      height={h}
      viewBox={`0 0 ${w} ${h}`}
      shapeRendering="crispEdges"
    >
      <g fill="currentColor">
        {model.digits.map((g) =>
          g.rows.map((row, y) =>
            [...row].map((bit, x) =>
              bit === '1' ? (
                <rect key={`d${g.x}-${x}-${y}`} x={(g.x + x) * unit} y={y * unit} width={unit} height={unit} />
              ) : null,
            ),
          ),
        )}
      </g>
      <g fill="currentColor" className={live ? 'ad-fd-colon' : undefined} opacity={live ? undefined : 0.82}>
        {model.colons.map((cx) =>
          COLON.map((bit, y) =>
            bit === '1' ? <rect key={`c${cx}-${y}`} x={cx * unit} y={y * unit} width={unit} height={unit} /> : null,
          ),
        )}
      </g>
    </svg>
  );
}

export interface FocusDigitsProps {
  /** Formatted clock, e.g. `25:00` / `1:04:30`. */
  value: string;
  scene: FocusSceneId;
  status: PomodoroStatus;
  mode: PomodoroMode;
  className?: string;
}

export default function FocusDigits({ value, scene, status, mode, className = '' }: FocusDigitsProps) {
  const settle = status === 'finished' ? 'ad-fd-settle' : '';
  const stopwatch = mode === 'stopwatch' && status !== 'idle';

  if (scene === 'eclipse') {
    const tone = ECLIPSE[status];
    return (
      <span
        className={`relative inline-flex h-[30px] items-center ${settle} ${className}`}
        style={{ filter: tone.glow }}
      >
        <span className="sr-only">{value}</span>
        <span
          aria-hidden
          className="pointer-events-none absolute -left-3 top-1/2 h-[22px] w-[2px] -translate-y-1/2"
          style={{ opacity: tone.edgeOpacity }}
        >
          <span
            className={`block h-full w-full ${stopwatch && status === 'running' ? 'ad-fd-travel' : tone.edgeClass}`}
            style={{
              background: EDGE_BG,
              backgroundSize: '100% 260%',
              backgroundPosition: '50% 50%',
            }}
          />
        </span>
        <span style={{ color: tone.color }} className="flex">
          <PixelText text={value} unit={3} live={status === 'running'} />
        </span>
      </span>
    );
  }

  const tone = SEA[status];
  return (
    <span
      className={`inline-block tabular-nums ${settle} ${className}`}
      style={{
        fontSize: 30,
        fontWeight: 200,
        lineHeight: 1,
        letterSpacing: '0.012em',
        backgroundImage: stopwatch ? SEA_NIGHT : SEA_DAY,
        WebkitBackgroundClip: 'text',
        backgroundClip: 'text',
        color: 'transparent',
        opacity: tone.opacity,
        filter: tone.glow,
      }}
    >
      {value}
    </span>
  );
}
