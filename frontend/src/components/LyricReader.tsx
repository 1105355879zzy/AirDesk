import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { CornerUpLeft } from 'lucide-react';
import { useEscape } from '../hooks/useEscape';
import type { LyricLine } from '../types/airdesk';

type Props = {
  lines: LyricLine[];
  active: number;
  playing: boolean;
  enabled: boolean;
  featured: boolean;
  showTranslation: boolean;
  player: string;
  seekLine?: (timeMs: number) => void;
  children: ReactNode;
};

const CHUNK = 14;
const stamp = (ms: number) => `${Math.floor(ms / 60000)}:${String(Math.floor(ms / 1000) % 60).padStart(2, '0')}`;

// Translations and wrapped lines have different heights. Read the row at
// the playhead, even if the final pointer event precedes the scroll event.
function playhead(el: HTMLDivElement) {
  const middle = el.scrollTop + el.clientHeight / 2;
  let lo = 0, hi = el.children.length - 1;
  while (lo < hi) {
    const mid = (lo + hi) >>> 1;
    const row = el.children[mid] as HTMLElement;
    if (row.offsetTop + row.offsetHeight <= middle) lo = mid + 1;
    else hi = mid;
  }
  return el.children[lo] as HTMLElement | undefined;
}

export default function LyricReader({ lines, active, playing, enabled, featured, showTranslation, player, seekLine, children }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const scroll = useRef<HTMLDivElement>(null);
  const drag = useRef<{ id: number; x: number; y: number } | null>(null);
  const moved = useRef(false);
  const origin = useRef({ index: 0, y: 0, center: false });
  const timer = useRef(0);
  const [aiming, setAiming] = useState(false);
  const selected = useRef<HTMLElement | null>(null);
  const mark = () => {
    const row = scroll.current && playhead(scroll.current);
    if (!row || selected.current === row) return;
    selected.current?.removeAttribute('data-aim');
    row.setAttribute('data-aim', '');
    selected.current = row;
  };
  const [range, setRange] = useState<{ first: number; end: number } | null>(null);
  const reading = enabled && range !== null;
  const follow = useCallback(() => {
    window.clearTimeout(timer.current);
    drag.current = null;
    selected.current = null;
    setAiming(false);
    setRange(null);
    if (host.current?.contains(document.activeElement)) host.current.focus({ preventScroll: true });
  }, []);
  const arm = useCallback(() => {
    window.clearTimeout(timer.current);
    if (!reading || drag.current || document.hidden) return;
    if (aiming || playing) timer.current = window.setTimeout(follow, aiming ? 1350 : 9000);
  }, [reading, playing, aiming, follow]);
  useEscape(reading, () => { moved.current = true; follow(); });
  useEffect(() => {
    if (!enabled) follow();
    const cancel = () => {
      // A click can still arrive after a held lyric moved under the finger.
      moved.current = true;
      if (aiming) return follow();
      drag.current = null;
      arm();
    };
    arm();
    window.addEventListener('resize', cancel);
    document.addEventListener('visibilitychange', cancel);
    return () => {
      window.clearTimeout(timer.current);
      window.removeEventListener('resize', cancel);
      document.removeEventListener('visibilitychange', cancel);
    };
  }, [arm, enabled, aiming, follow]);

  const browse = (dy: number, align = false) => {
    const el = host.current;
    if (!el) return;
    const index = Math.max(active, 0);
    const cue = el.querySelector('[data-cue]')?.getBoundingClientRect();
    origin.current = { index, y: (cue && !align ? cue.top - el.getBoundingClientRect().top : 0) - dy, center: featured || align };
    setRange({ first: Math.max(0, index - CHUNK), end: Math.min(lines.length, index + CHUNK + 1) });
  };

  // Expand into the title area without moving the artwork or transport.
  useLayoutEffect(() => {
    const el = host.current;
    if (!reading || !featured || !el) return;
    const meta = el.closest('[data-vinyl=true]')?.querySelector<HTMLElement>('.ad-music-meta');
    if (!meta) return;
    const fit = () => el.style.setProperty('--reader-head', `${meta.offsetHeight}px`);
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(meta);
    return () => observer.disconnect();
  }, [reading, featured]);

  useLayoutEffect(() => {
    if (!scroll.current || !range) return;
    const { index, y, center } = origin.current;
    const row = scroll.current.children[index - range.first] as HTMLElement | undefined;
    if (row) scroll.current.scrollTop = row.offsetTop - y - (center ? (scroll.current.clientHeight - row.offsetHeight) / 2 : 0);
    if (aiming && seekLine) mark();
  }, [range]);

  // Keep one existing row fixed when adding or retiring a group of lines.
  // Read-only browsing doesn't need to measure a target on each scroll.
  const onScroll = () => {
    arm();
    const el = scroll.current;
    if (!el || !range) return;
    if (aiming && seekLine) mark();
    const { scrollTop, scrollHeight, clientHeight } = el;
    let { first, end } = range;
    if (scrollTop < clientHeight && first > 0) {
      first = Math.max(0, first - CHUNK);
      end = Math.min(end, first + 3 * CHUNK);
    } else if (scrollHeight - scrollTop < 2 * clientHeight && end < lines.length) {
      end = Math.min(lines.length, end + CHUNK);
      first = Math.max(first, end - 3 * CHUNK);
    } else return;
    const index = Math.max(first, range.first);
    const row = el.children[index - range.first] as HTMLElement;
    origin.current = { index, y: row.offsetTop - scrollTop, center: false };
    setRange({ first, end });
  };

  return (
    <div className="ad-reader" ref={host} inert={!enabled} tabIndex={enabled ? 0 : -1} role="group"
      aria-label={featured
        ? seekLine ? '同步歌词，上下拖动后松手跳转' : '同步歌词，上下拖动预览，松手恢复跟唱'
        : seekLine ? '同步歌词，轻点一句重听' : '同步歌词'}
      data-following={enabled && !reading} data-featured={featured} data-reading={reading}
      data-can-seek={!!seekLine} data-aiming={aiming}
      onWheel={event => {
        if (enabled && !reading && !event.ctrlKey && event.deltaY) browse(event.deltaY);
      }}
      onKeyDown={event => {
        if (!enabled || !['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown'].includes(event.key)) return;
        event.preventDefault();
        const size = event.key.startsWith('Page') ? event.currentTarget.clientHeight * .75 : 72;
        const dy = event.key.endsWith('Up') ? -size : size;
        if (scroll.current) scroll.current.scrollTop += dy;
        else browse(dy);
      }}
      onPointerDown={e => {
        if (!enabled || !e.isPrimary || e.button !== 0) return;
        moved.current = false;
        window.clearTimeout(timer.current);
        if ((e.target as Element).closest('.ad-reader-return')) return;
        drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY };
      }}
      onPointerMove={e => {
        const d = drag.current;
        if (!d || d.id !== e.pointerId) return;
        const dy = d.y - e.clientY;
        // Classic already shows the surrounding lines. A swipe cancels a
        // pending tap without opening the single-line layout's seek page.
        if (!featured) {
          if (Math.hypot(d.x - e.clientX, dy) >= 9) moved.current = true;
          return;
        }
        if (!moved.current) {
          if (Math.abs(dy) < Math.max(9, Math.abs(d.x - e.clientX))) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          moved.current = true;
          setAiming(true);
        }
        d.y = e.clientY;
        if (scroll.current) scroll.current.scrollTop += dy;
        else browse(dy, !!seekLine);
      }}
      onPointerUp={e => {
        const d = drag.current;
        if (d && d.id !== e.pointerId) return;
        if (featured && d && moved.current && seekLine) {
          const el = scroll.current;
          const target = el && playhead(el);
          const index = Number(target?.dataset.index);
          if (lines[index] && index !== active) seekLine(lines[index].timeMs);
          follow();
          return;
        }
        drag.current = null;
        arm();
      }}
      onPointerCancel={() => { if (aiming) follow(); else { drag.current = null; arm(); } }}
      onLostPointerCapture={e => {
        // Touch starts on the text. Its implicit capture ends when the
        // reader takes over; only loss by the reader cancels the gesture.
        if (e.target === e.currentTarget && aiming && drag.current?.id === e.pointerId) follow();
      }}
      onPointerLeave={e => {
        if (e.pointerType === 'mouse' && !e.currentTarget.hasPointerCapture(e.pointerId)) {
          drag.current = null;
          arm();
        }
      }}
      onClickCapture={e => {
        if (moved.current && e.detail !== 0) {
          e.stopPropagation();
          e.preventDefault();
        }
      }}>
      <div className="ad-reader-cue" inert={reading}>{children}</div>
      {reading && <>
        <div className="ad-reader-page">
          <div className="ad-reader-scroll ad-mask-y ad-no-scrollbar" ref={scroll} onScroll={onScroll}>
            {lines.slice(range.first, range.end).map((line, i) => (
              <button type="button" className="ad-reader-line" key={i + range.first}
                data-index={i + range.first} aria-current={i + range.first === active} disabled={!seekLine}
                onClick={() => { seekLine?.(line.timeMs); follow(); }}>
                <span>{line.text || '♪'}</span>
                <time>{stamp(line.timeMs)}</time>
                {showTranslation && line.translation && <small>{line.translation}</small>}
              </button>
            ))}
          </div>
        </div>
        {aiming ? <div className="ad-aim-note" role="status">
          {seekLine ? '松手跳到高亮句' : `${player} · 仅预览`}
        </div> : <button type="button" className="ad-reader-return" aria-label="回到当前" onClick={follow}>
          <CornerUpLeft size={17} /><span>回到当前</span>
        </button>}
      </>}
    </div>
  );
}
