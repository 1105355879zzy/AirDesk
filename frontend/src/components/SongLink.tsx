import { memo, useEffect, useLayoutEffect, useRef } from 'react';
import { CircleAlert, Music2, Pause, Play } from 'lucide-react';
import type { UseAirDeskResult } from '../hooks/useAirDesk';
import { useMediaAction } from '../hooks/useMediaAction';
import { positionAt } from '../hooks/usePlaybackCue';
import type { MediaState } from '../types/airdesk';
import { watchCover, watchPrintStamp, type CoverImage } from './coverImage';
import { coverCrop, coverPalette } from './coverPalette';
import type { Print } from './etching';
import './songLink.css';

// Use the same art as the player, including a generated print for a missing
// or invalid cover. Only keep a small raster in each inactive view.
export const CoverStamp = memo(function CoverStamp({ src, track, active = true, large = false, standalone = false }: {
  src?: string; track: string; active?: boolean; large?: boolean; standalone?: boolean;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const painted = useRef<{ src?: string; track: string; pixels: number; standalone: boolean } | null>(null);
  const pixels = large ? 168 : 96;
  useEffect(() => {
    if (!active) return;
    const canvas = ref.current!;
    const last = painted.current;
    if (last && last.src === src && last.track === track && last.pixels === pixels &&
        last.standalone === standalone && canvas.dataset.ready) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    painted.current = null;
    canvas.removeAttribute('data-ready');
    const row = canvas.closest<HTMLElement>('.ad-song-row');
    const paint = (image: CoverImage | null, inks?: Print['palette']) => {
      // Keep the colour local to this song. A daily-history or settings
      // thumbnail must never recolour the active transport.
      if (row) {
        if (image) row.style.setProperty('--song-ink', `rgb(${coverPalette(image, inks).accent.join(',')})`);
        else row.style.removeProperty('--song-ink');
      }
      if (!image) return;
      const crop = coverCrop(image);
      if (!crop[2]) return;
      ctx.clearRect(0, 0, pixels, pixels);
      ctx.drawImage(image, ...crop, 0, 0, pixels, pixels);
      canvas.dataset.ready = 'true';
      // Keep the small raster, not the original image. Retry a failed URL
      // if a temporary print was used in place of the requested artwork.
      if (!src || image instanceof HTMLImageElement) painted.current = { src, track, pixels, standalone };
    };
    return standalone ? watchPrintStamp(track, paint) : watchCover(src, track, paint);
  }, [active, src, track, pixels, standalone]);
  return (
    <span className="ad-cover-stamp" aria-hidden>
      <Music2 size={14} />
      <canvas ref={ref} width={pixels} height={pixels} />
    </span>
  );
});

export type SongControl = UseAirDeskResult['postControl'];

// One tick moves the end of the 28px ring by at most 1/8 device pixel at
// DPR 2. A continuous dash animation would repaint on every display frame.
function SongProgress({ media, active }: { media: MediaState; active: boolean }) {
  const { durationMs, positionMs, positionUpdatedAt, isPlaying } = media;
  const arc = useRef<SVGCircleElement>(null);
  useLayoutEffect(() => {
    const el = arc.current;
    if (!el || !active || durationMs <= 0) return;
    const playback = { position: positionMs, duration: durationMs, start: isPlaying ? positionUpdatedAt - positionMs : null };
    let timer: number | undefined;
    const sync = () => {
      window.clearTimeout(timer);
      if (document.hidden) return;
      const ms = positionAt(playback);
      el.style.strokeDashoffset = String(1 - ms / durationMs);
      if (isPlaying && ms < durationMs) {
        timer = window.setTimeout(sync, Math.max(16, Math.min(durationMs / 1440, durationMs - ms)));
      }
    };
    sync();
    document.addEventListener('visibilitychange', sync);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', sync);
    };
  }, [durationMs, positionMs, positionUpdatedAt, isPlaying, active]);
  return (
    <svg className="ad-song-progress" width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" aria-hidden>
      <circle cx="16" cy="16" r="14" opacity=".22" />
      {durationMs > 0 && <circle ref={arc} cx="16" cy="16" r="14" transform="rotate(-90 16 16)" strokeWidth="1.45"
        strokeLinecap="round" pathLength="1" strokeDasharray="1 1" strokeDashoffset="1" />}
    </svg>
  );
}

export default function SongLink({ media, active, onOpen, compact, control }: {
  media: MediaState; active: boolean; onOpen: () => void; compact?: boolean;
  control?: SongControl;
}) {
  const title = media.title || '未知曲目';
  const enabled = active && Boolean(control);
  const action = useMediaAction(control, media.isPlaying, enabled ? `${media.sourceApp}|${title}|${media.artist}` : '');
  const error = action.receipt?.phase === 'failed';
  return (
    <div className="ad-song-row">
      <button type="button" className={`ad-song-link${compact ? ' ad-focus-song' : ''}`}
        aria-label={`打开音乐 · ${title}${media.artist ? ` · ${media.artist}` : ''}`} onClick={onOpen}>
        <CoverStamp src={media.coverDataUrl} track={`${media.title}|${media.artist}`} active={active} />
        <span className="ad-song-copy">
          <span className="truncate">{title}</span>
          {error ? <span role="status" className="truncate">播放状态未确认</span>
            : media.artist && <span className="truncate">{media.artist}</span>}
        </span>
      </button>
      <button type="button" className="ad-song-toggle" aria-busy={action.busy} disabled={!enabled || action.busy}
        aria-label={!control ? '音乐控制已断开' : media.isPlaying ? '暂停音乐' : '继续播放音乐'}
        onClick={() => void action.run({ type: 'media_play_pause' }, !media.isPlaying)}>
        <SongProgress media={media} active={enabled} />
        {error ? <CircleAlert size={15} /> : media.isPlaying ? <Pause size={12} fill="currentColor" />
          : <Play size={13} fill="currentColor" />}
      </button>
    </div>
  );
}
