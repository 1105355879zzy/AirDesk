import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { ChevronLeft, Maximize2, Minimize2 } from 'lucide-react';
import { useEscape } from '../hooks/useEscape';
import { SHEET_MS, useSheetMotion } from '../hooks/useSheet';
import type { MediaState } from '../types/airdesk';
import { readyCover, watchCover, type CoverImage } from './coverImage';
import { cachedPalette, coverPalette } from './coverPalette';
import { friendlySourceName, formatTrackTime } from './mediaLabels';
import './albumSleeve.css';

function PrintCopy({ image }: { image: HTMLCanvasElement }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    canvas.current?.getContext('2d')?.drawImage(image, 0, 0);
  }, [image]);
  // The original belongs to CoverStage and must still be there on return.
  return <canvas ref={canvas} width={image.width} height={image.height} role="img" aria-label="本地版画" />;
}

function useArtwork(src: string | undefined, track: string) {
  const [loaded, setLoaded] = useState<{ src?: string; track: string; image: CoverImage | null }>();
  const prepared = readyCover(src, track);
  const current = loaded?.track === track && loaded.src === src ? loaded.image : prepared;
  useEffect(() => {
    if (current !== undefined) return;
    return watchCover(src, track, (image, inks) => {
      coverPalette(image, inks);
      setLoaded({ src, track, image });
    });
  }, [src, track, current]);
  return current;
}

function Artwork({ art }: { art: CoverImage | null | undefined }) {
  if (art === undefined) return <span className="ad-sleeve-wait" role="status">正在准备封套</span>;
  if (!art) return <span className="ad-etching-still" aria-label="星轨封套" role="img" />;
  return art instanceof HTMLImageElement
    ? <img src={art.src} alt="完整专辑封面" draggable={false} />
    : <PrintCopy image={art} />;
}

export default function AlbumSleeve({ media, origin, leaving, onClose }: {
  media: MediaState; origin: HTMLElement; leaving: boolean; onClose: () => void;
}) {
  const { title, artist, album, durationMs, coverDataUrl } = media;
  const [expanded, setExpanded] = useState(false);
  const sheet = useSheetMotion(leaving);
  const back = useRef<HTMLButtonElement>(null);
  const track = `${title}|${artist}`;
  const art = useArtwork(coverDataUrl, track);
  const accent = art && cachedPalette(art)?.accent;
  const ratio = art instanceof HTMLImageElement ? art.naturalWidth / art.naturalHeight : 1;
  const print = useRef<HTMLSpanElement>(null);
  const from = useRef<DOMRect | undefined>(undefined);
  const interrupted = useRef<{ rect: DOMRect; radius: string } | undefined>(undefined);
  const opening = useRef(true);
  const toggle = () => {
    from.current = print.current?.getBoundingClientRect();
    setExpanded(v => !v);
  };
  useLayoutEffect(() => {
    const toggleFrom = from.current;
    const last = interrupted.current;
    interrupted.current = undefined;
    from.current = undefined;
    const entering = opening.current;
    opening.current = leaving;
    const el = print.current;
    if (!el || document.hidden || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // Only move the exact same square print. A late replacement, a wide
    // poster or an in-progress skip gets a dissolve at its native aspect.
    const source = origin.closest('.ad-music-shell')?.querySelector<HTMLElement>('.ad-cover-print');
    const same = art instanceof HTMLImageElement ? source?.querySelector('img')?.src === art.src
      : art && source?.contains(art);
    const linked = source && same && Math.abs(1 - ratio) < .01 &&
      !source.closest('[data-wind=flight], [data-wind=holding], [data-travelling]') ? source : null;
    const a = toggleFrom ?? (entering || leaving ? linked?.getBoundingClientRect() : undefined);
    const b = el.getBoundingClientRect();
    const duration = !leaving && a ? 280 : SHEET_MS;
    const frames: Keyframe[] = [{ opacity: 0 }, { opacity: 1 }];
    let hide: Animation | undefined;
    if (a?.width && b.width) {
      const frame = (r: DOMRect): Keyframe => {
        const dx = r.left - b.left + (r.width - b.width) / 2;
        const dy = r.top - b.top + (r.height - b.height) / 2;
        return { transform: `translate(${dx}px,${dy}px) scale(${r.width / b.width})`, opacity: 1 };
      };
      frames[0] = frame(a);
      frames[1] = { transform: 'none', opacity: 1 };
      if (!toggleFrom && linked) {
        frames[0].borderRadius = getComputedStyle(linked).borderRadius;
        hide = linked.animate({ opacity: [0, 0] }, { duration, fill: 'both' });
        if (last) frames[leaving ? 1 : 0] = { ...frame(last.rect), borderRadius: last.radius };
      }
    }
    const move = el.animate(leaving ? frames.reverse() : frames,
      { duration, easing: 'cubic-bezier(.24,.7,.2,1)', fill: 'both' });
    const stop = () => {
      move.cancel();
      hide?.cancel();
      window.removeEventListener('resize', stop);
      document.removeEventListener('visibilitychange', stop);
    };
    window.addEventListener('resize', stop);
    document.addEventListener('visibilitychange', stop);
    return () => {
      // A tap may reverse the trip before either endpoint is reached.
      if (a && !from.current && move.playState === 'running') {
        interrupted.current = { rect: el.getBoundingClientRect(), radius: getComputedStyle(el).borderRadius };
      }
      stop();
    };
  }, [expanded, art, origin, leaving, ratio]);
  useEffect(() => {
    if (!leaving) back.current?.focus({ preventScroll: true });
  }, [leaving]);
  const exit = () => expanded ? toggle() : onClose();
  useEscape(!leaving, exit);
  const record = album && album !== title && album !== artist ? album
    : media.sourceApp ? friendlySourceName(media.sourceApp) : null;
  return (
    <div className="ad-sleeve" inert={leaving} data-expanded={expanded}
      style={{ '--aspect': ratio, '--scene-light': accent ? `rgb(${accent.join(',')})` : undefined } as CSSProperties}>
      <div className="ad-sheet ad-sleeve-paper" ref={sheet} inert={leaving} />
      <div role="dialog" aria-label="曲目封套" aria-modal="true">
        <button type="button" ref={back} className="ad-sleeve-back" onClick={onClose}>
          <ChevronLeft size={18} />返回音乐
        </button>
        <button type="button" className="ad-sleeve-art" aria-pressed={expanded}
          aria-label={expanded ? '显示曲目信息' : '只看封面'} onClick={toggle}>
          <span className="ad-sleeve-print" ref={print}>
            <Artwork art={art} />
            <span>{expanded ? <Minimize2 size={17} /> : <Maximize2 size={17} />}</span>
          </span>
        </button>
        <div key={track} className="ad-sleeve-caption" hidden={expanded} tabIndex={0}>
          <h2 dir="auto">{title || '未知曲目'}</h2>
          {artist && <p dir="auto">{artist}</p>}
          {(record || durationMs > 0) && <div className="ad-sleeve-credit">
            {record && <span dir="auto">{record}</span>}
            {durationMs > 0 && <time>{formatTrackTime(durationMs)}</time>}
          </div>}
        </div>
      </div>
    </div>
  );
}
