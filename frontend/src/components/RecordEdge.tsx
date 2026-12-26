import { useLayoutEffect, useRef, useState, type PointerEvent } from 'react';
import { findActiveIndex, LOOP, positionAt, syncPlaybackAnimations, type Playback } from '../hooks/usePlaybackCue';
import type { LyricLine } from '../types/airdesk';
import './record.css';

interface RecordProps {
  rhythm: boolean;
  lines?: LyricLine[];
  offset: number;
  playback: Playback;
  seek?: (ms: number) => void;
  format: (ms: number) => string;
}

// Coordinates shared with the dust mask (stream.webp), centred on a 360 × 360 sleeve.
// Dip just below the print, then gather at the seek handle on the rising edge.
const starT = .63;
function streamY(t: number, offset = 0) {
  const left = Math.min(0, t);
  const right = Math.max(0, t);
  const tail = Math.max(0, t - starT);
  const centre = 190 + 12 * t - 62 * left ** 2 - 529 * right ** 4 + 1310 * Math.max(0, t - .58) ** 2
    - 13 * Math.cos(6.35 * t) - 57 * Math.exp(-(((t + .5) / .3) ** 2));
  const spread = .7 + 18 * (t - starT) ** 2 + 45 * Math.exp(-(((t + .64) / .28) ** 2)) + 460 * tail ** 2;
  return centre + offset * spread;
}
const starAnchor = {
  left: `${50 + 370 * starT / 3.6}%`,
  top: `${50 + streamY(starT) / 3.6}%`,
};

function filament(offset: number) {
  return Array.from({ length: 121 }, (_, i) => {
    const t = (i - 60) / 64;
    return `${i ? 'L' : 'M'}${(370 * t).toFixed(2)},${streamY(t, offset).toFixed(2)}`;
  }).join('');
}
const strands = Array.from({ length: 13 }, (_, i) => filament((i - 6) * .151));

function StarStream({ playback, preview, rhythm }: Pick<RecordProps, 'playback' | 'rhythm'> & { preview: number | null }) {
  const system = useRef<SVGSVGElement>(null);
  const { start, duration, position } = playback;
  const period = Math.max(12000, duration / Math.max(1, Math.round(duration / 18000)));
  const animations = useRef<Animation[]>([]);
  useLayoutEffect(() => {
    const tracks = Array.from(system.current!.children, (el, i) => {
      const cycles = 1 + (i * 7 % 3);
      return el.animate([{ strokeDashoffset: '0' }, { strokeDashoffset: '-240' }], {
        duration: period / cycles, iterations: LOOP ? Infinity : duration * cycles / period,
        iterationStart: (i * .618) % 1, fill: 'both',
      });
    });
    animations.current = tracks;
    return () => tracks.forEach(animation => animation.cancel());
  }, [duration, period]);

  // Dragging seeks the existing animations in place. Neither the geometry
  // nor the timeline needs rebuilding for each pointer event.
  const paused = start == null ? position : null;
  useLayoutEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      const still = reduced.matches || !rhythm;
      const ms = still ? period * .27 : preview ?? positionAt(playback);
      syncPlaybackAnimations(animations.current, ms, still || preview !== null || start === null || ms >= duration);
    };
    sync();
    if (preview !== null) return;
    document.addEventListener('visibilitychange', sync);
    reduced.addEventListener('change', sync);
    return () => {
      document.removeEventListener('visibilitychange', sync);
      reduced.removeEventListener('change', sync);
    };
  }, [start, paused, duration, period, preview, rhythm]);
  return <div className="ad-stream" aria-hidden>
    <svg ref={system} viewBox="-352 -90 704 310" fill="none" stroke="currentColor" strokeLinecap="round">
      {strands.map((path, i) => <path key={i} d={path} pathLength="720"
        strokeWidth={i % 3 === 0 ? 1.05 : .72}
        strokeDasharray={i % 3 === 0 ? '1 6 1 12 .5 61 1.5 19 1 137' : '19 8 4 11 1 80 2 115'} />)}
    </svg>
  </div>;
}

export default function RecordEdge({ rhythm, lines, offset, playback, seek, format }: RecordProps) {
  const { duration, start } = playback;
  const [preview, setPreview] = useState<number | null>(null);
  const drag = useRef<{ id: number; x: number; y: number; anchor: number; target: number; cancel: boolean } | null>(null);
  const [cancelling, setCancelling] = useState(false);
  const [hint, setHint] = useState(false);
  const hintTimer = useRef<number>(0);
  const explain = () => {
    window.clearTimeout(hintTimer.current);
    setHint(true);
    hintTimer.current = window.setTimeout(() => setHint(false), 1800);
  };
  const release = () => {
    drag.current = null;
    setPreview(null);
    setCancelling(false);
  };
  useLayoutEffect(() => {
    release();
    setHint(false);
    window.addEventListener('resize', release);
    document.addEventListener('visibilitychange', release);
    return () => {
      window.clearTimeout(hintTimer.current);
      window.removeEventListener('resize', release);
      document.removeEventListener('visibilitychange', release);
    };
  }, [seek, duration]);

  const move = (e: PointerEvent) => {
    const d = drag.current;
    if (d?.id !== e.pointerId) return;
    d.cancel = Math.abs(e.clientX - d.x) > 52;
    setCancelling(d.cancel);
    const dy = e.clientY - d.y;
    const delta = Math.abs(dy) < 7 ? 0 : Math.round(dy / 4) * 500;
    d.target = Math.max(0, Math.min(duration - 1, d.anchor + delta));
    setPreview(d.cancel ? d.anchor : d.target);
  };
  const line = preview !== null && lines ? lines[findActiveIndex(lines, preview + offset)] : null;
  const delta = preview === null ? 0 : preview - (drag.current?.anchor ?? preview);
  return (
    <>
    <div className="ad-record" data-playing={start !== null && preview === null} data-jogging={preview !== null}
      onPointerDown={e => {
        if (!seek || !e.isPrimary || e.button !== 0 || drag.current) return;
        setHint(false);
        const anchor = Math.min(duration - 1, Math.round(positionAt(playback)));
        drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, anchor, target: anchor, cancel: false };
        e.currentTarget.setPointerCapture(e.pointerId);
        setPreview(anchor);
      }}
      onPointerMove={move}
      onPointerCancel={e => { if (e.pointerId === drag.current?.id) release(); }}
      onLostPointerCapture={e => { if (e.pointerId === drag.current?.id) release(); }}
      onPointerUp={e => {
        const d = drag.current;
        if (d?.id !== e.pointerId) return;
        move(e);
        release();
        if (d.cancel) return;
        if (d.anchor !== d.target) seek?.(d.target);
        else explain();
      }}>
      <StarStream playback={playback} preview={preview} rhythm={rhythm} />
      <i className="ad-stream-star" style={starAnchor} aria-hidden />
      {seek && (
        <button type="button" className="ad-record-jog" style={starAnchor} aria-label="拨动声轨微调进度" title="向下拨快进，向上拨后退"
          onClick={e => { if (!e.detail) explain(); }}
          onKeyDown={e => {
            if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) return;
            e.preventDefault();
            const change = e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1000 : 1000;
            seek(Math.max(0, Math.min(duration - 1, Math.round(positionAt(playback)) + change)));
          }} />
      )}
    </div>
    {seek && (preview !== null || hint) && (
      <span className="ad-record-readout" data-cancel={cancelling}>
        {preview !== null && <time>{format(preview)}</time>}
        <small>{cancelling ? '松手取消' : delta === 0 ? '向上后退 · 向下快进' : `${delta > 0 ? '+' : ''}${+(delta / 1000).toFixed(1)} s`}</small>
        {!cancelling && line?.text && <span>{line.text}</span>}
      </span>
    )}
    </>
  );
}
