import { useLayoutEffect, useMemo, useRef } from 'react';
import { readyCover, type CoverImage } from './coverImage';
import { coverCrop } from './coverPalette';
import type { MediaState } from '../types/airdesk';

type Page = 'clock' | 'focus' | 'music';
type Journey = { art: CoverImage; stop: () => void };
const arrivals = new WeakMap<HTMLElement, Journey>();

// Choosing a layout can interrupt the flight from a clock or focus stamp.
// Hand its *visible* position to the next motion before removing the copy.
export function takeArrival(cover: HTMLElement) {
  const arrival = arrivals.get(cover);
  if (!arrival) return;
  const rect = arrival.art.getBoundingClientRect();
  arrival.stop();
  return rect;
}

// The decoder's Image is already separate from the player's <img>. A
// generated print lives in the player, so only that case needs a copy.
const copies = new WeakMap<HTMLCanvasElement, HTMLCanvasElement>();
function traveller(art: CoverImage, width: number) {
  if (art instanceof HTMLImageElement) return art;
  const crop = coverCrop(art);
  const size = Math.min(crop[2], Math.ceil(width * devicePixelRatio));
  if (!size) return;
  const cached = copies.get(art);
  if (cached && cached.width >= size) return cached;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.drawImage(art, ...crop, 0, 0, size, size);
  copies.set(art, canvas);
  return canvas;
}

// The two pages blend independently. Move one copy of the decoded cover
// above them, without changing the layout or the touch targets underneath.
function travel(small: HTMLElement | DOMRect, large: HTMLElement, art: CoverImage,
                opening: boolean, onEnd: () => void, interrupted?: DOMRect): Journey | undefined {
  const main = large.closest('main');
  if (!main) return;
  const link = small instanceof HTMLElement ? small : null;
  const stamp = small instanceof HTMLElement ? small.getBoundingClientRect() : small;
  const album = large.getBoundingClientRect();
  if (!stamp.width || !album.width || Math.abs(album.width - album.height) > 2) return;
  const moving = traveller(art, Math.max(album.width, stamp.width));
  if (!moving) return;
  moving.className = 'ad-cover-journey';
  moving.setAttribute('aria-hidden', 'true');
  Object.assign(moving.style, {
    left: `${album.left}px`, top: `${album.top}px`, width: `${album.width}px`, height: `${album.height}px`,
    borderRadius: getComputedStyle(large).borderRadius,
  });
  const frame = (rect: DOMRect) => {
    const x = rect.left - album.left + (rect.width - album.width) / 2;
    const y = rect.top - album.top + (rect.height - album.height) / 2;
    return { transform: `translate3d(${x}px,${y}px,0) scale(${rect.width / album.width})` };
  };
  const start = interrupted ?? (opening ? stamp : album);
  const end = opening ? album : stamp;
  main.append(moving);
  large.dataset.travelling = '';
  if (link) link.dataset.travelling = '';
  const copy = link?.closest('.ad-song-row')?.animate(
    opening ? [{ opacity: 1 }, { opacity: 0 }] : [{ opacity: 0 }, { opacity: 1 }],
    { duration: opening ? 54 : 130, delay: opening ? 0 : 164, fill: 'both', easing: 'ease-out' },
  );
  const path = [frame(start), frame(end)];
  const timing = {
    duration: opening ? 360 : 290, easing: 'cubic-bezier(.32,.04,.16,1)', fill: 'both',
  } as const;
  const move = moving.animate(path, timing);
  const stream = large.closest('.ad-music-cover-wrap')?.querySelector('.ad-record');
  const wake = stream?.animate({
    transform: path.map(point => point.transform), opacity: opening ? [0, 1] : [1, 0],
  }, timing);
  const light = stream?.querySelector('.ad-stream-star')?.animate(
    opening ? [{ opacity: 0 }, { opacity: 1 }] : [{ opacity: 1 }, { opacity: 0 }],
    { duration: opening ? 150 : 65, delay: opening ? 188 : 0, fill: 'both' },
  );
  const stop = () => {
    move.onfinish = null;
    move.cancel();
    wake?.cancel();
    light?.cancel();
    copy?.cancel();
    moving.remove();
    arrivals.delete(large);
    if (link) delete link.dataset.travelling;
    delete large.dataset.travelling;
    window.removeEventListener('resize', stop);
    document.removeEventListener('visibilitychange', stop);
    onEnd();
  };
  move.onfinish = stop;
  window.addEventListener('resize', stop);
  document.addEventListener('visibilitychange', stop);
  const journey = { art: moving, stop };
  if (opening) arrivals.set(large, journey);
  return journey;
}

export function useCoverJourney(page: Page, origin: Exclude<Page, 'music'> | null, media: MediaState, blocked: boolean) {
  const { coverDataUrl: src, title, artist } = media;
  const key = `${title}|${artist}`;
  const previous = useRef({ page, origin, key, src });
  const flight = useRef<Journey | undefined>(undefined);
  const daily = useRef<DOMRect | null>(null);
  const pulled = useRef<DOMRect | null>(null);
  useLayoutEffect(() => {
    const last = previous.current;
    const fromDaily = daily.current;
    daily.current = null;
    previous.current = { page, origin, key, src };
    const interrupted = flight.current?.art.isConnected ? flight.current.art.getBoundingClientRect() : pulled.current ?? undefined;
    pulled.current = null;
    flight.current?.stop();
    flight.current = undefined;
    if (blocked || page === last.page || last.key !== key || last.src !== src || document.hidden ||
        matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const opening = page === 'music' && last.page === origin;
    if (!opening && !(last.page === 'music' && page === last.origin)) return;
    const sourcePage = opening ? last.page : page;
    const small = fromDaily ?? document.querySelector<HTMLElement>(`[data-page="${sourcePage}"] .ad-song-link .ad-cover-stamp`);
    const large = document.querySelector<HTMLElement>('[data-page="music"] .ad-cover-print');
    const art = readyCover(src, key);
    if (!small || !large || !art || (small instanceof HTMLElement && small.closest('.ad-clock-playing[inert]')) ||
        large.closest('[data-wind="flight"],[data-wind="holding"]')) return;
    const launch = () => {
      flight.current = travel(small, large, art, opening, () => { flight.current = undefined; }, interrupted);
    };
    if (interrupted || fromDaily) {
      launch();
      return;
    }
    // On return the stamp may have moved while the clock or task was
    // hidden. Let both pages finish layout, then measure before paint.
    large.dataset.travelling = '';
    if (small instanceof HTMLElement) small.dataset.travelling = '';
    const reveal = () => {
      delete large.dataset.travelling;
      if (small instanceof HTMLElement) delete small.dataset.travelling;
    };
    let waiting = true;
    const observer = new ResizeObserver(() => {
      observer.disconnect();
      waiting = false;
      if (!document.hidden && large.isConnected) launch();
      if (!flight.current) reveal();
    });
    observer.observe(large);
    return () => {
      observer.disconnect();
      if (waiting) reveal();
    };
  }, [page, origin, key, src, blocked]);
  useLayoutEffect(() => () => flight.current?.stop(), []);
  // Capture either starting point before its sheet or drag transform is removed.
  return useMemo(() => ({
    captureDailyCover: () => {
      daily.current = document.querySelector('.ad-top-track .ad-cover-stamp')?.getBoundingClientRect() ?? null;
    },
    capturePull: (rect: DOMRect) => { pulled.current = rect; },
  }), []);
}
