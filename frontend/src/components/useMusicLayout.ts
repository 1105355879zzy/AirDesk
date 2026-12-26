import { useLayoutEffect, useRef, type RefObject } from 'react';
import type { MusicLayout } from '../hooks/useAppearance';
import { takeArrival } from './useCoverJourney';

// Move the existing sleeve, including its gestures, between arrangements.
// Capture only on a deliberate choice; the playback clock never reads layout.
export function useMusicLayout(root: RefObject<HTMLDivElement | null>, layout: MusicLayout, enabled: boolean,
  track: string) {
  const start = useRef<DOMRect | null>(null);
  const stop = useRef<(() => void) | null>(null);
  useLayoutEffect(() => {
    const from = start.current;
    start.current = null;
    const page = root.current;
    const art = page?.querySelector<HTMLElement>('[data-cover-gesture]');
    if (!enabled || !from?.width || !page || !art || document.hidden ||
        matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const to = art.getBoundingClientRect();
    if (!to.width || art.querySelector('[data-travelling]')) return;
    const dx = from.left - to.left + (from.width - to.width) / 2;
    const dy = from.top - to.top + (from.height - to.height) / 2;
    const motion = art.animate([
      { transform: `translate(${dx}px, ${dy}px) scale(${from.width / to.width})` },
      { transform: 'none' },
    ], { duration: 330, easing: 'cubic-bezier(.26,.05,.15,1)' });
    const rest = Array.from(page.querySelectorAll<HTMLElement>(
      '.ad-music-right, .ad-music-meta, .ad-music-controls, .ad-music-scrubber, .ad-record',
    ), el => el.animate([{ opacity: 0 }, { opacity: 1 }],
      { duration: 180, delay: 72, fill: 'backwards', easing: 'ease-out' }));
    const finish = () => {
      motion.onfinish = null;
      motion.cancel();
      for (const item of rest) item.cancel();
      stop.current = null;
      window.removeEventListener('resize', finish);
      document.removeEventListener('visibilitychange', finish);
    };
    motion.onfinish = finish;
    stop.current = finish;
    window.addEventListener('resize', finish);
    document.addEventListener('visibilitychange', finish);
    return finish;
  }, [root, layout, enabled, track]);
  return () => {
    const art = root.current?.querySelector<HTMLElement>('[data-cover-gesture]');
    const print = art?.querySelector<HTMLElement>('.ad-cover-print[data-travelling]');
    start.current = (print && takeArrival(print)) ?? art?.getBoundingClientRect() ?? null;
    stop.current?.();
  };
}
