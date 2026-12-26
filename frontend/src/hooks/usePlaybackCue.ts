import { useEffect, useReducer } from 'react';
import type { LyricLine, MediaState } from '../types/airdesk';

export const LOOP = import.meta.env.VITE_STATIC_DEMO === '1';
export interface Playback {
  start: number | null;
  position: number;
  duration: number;
}

// Compact heartbeats keep the original media object. The playhead and
// anything preparing upcoming lyrics must advance from that same anchor.
export function mediaPlayback(media: MediaState, connected: boolean): Playback {
  const { isPlaying, positionMs, positionUpdatedAt, durationMs } = media;
  return {
    start: connected && isPlaying && (durationMs > 0 || positionMs > 0) ? positionUpdatedAt - positionMs : null,
    position: positionMs,
    duration: Math.max(0, durationMs),
  };
}

export function positionAt({ start, position, duration }: Playback): number {
  const ms = start == null ? position : Math.max(0, Date.now() - start);
  if (duration <= 0) return ms;
  return LOOP ? ms % duration : Math.min(ms, duration);
}

// WebView may start transform and paint animations on different frames
// after rotation. Use the default timeline's time origin, sampled now rather
// than at the last rendered frame, to align the orbit, lighting and seek bar.
export function syncPlaybackAnimations(tracks: Animation[], ms: number, hold: boolean) {
  const origin = performance.now() - ms;
  for (const animation of tracks) {
    if (hold || document.hidden) {
      animation.pause();
      animation.currentTime = ms;
    } else {
      animation.startTime = origin;
    }
  }
}

export function findActiveIndex(lines: LyricLine[], pos: number): number {
  let lo = 0;
  let hi = lines.length - 1;
  let ans = -1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (lines[mid].timeMs <= pos) {
      ans = mid;
      lo = mid + 1;
    } else {
      hi = mid - 1;
    }
  }
  return ans;
}

// Each readout wakes at its own next change, never on every display frame.
export function usePlaybackCue(playback: Playback, nextMs: number) {
  const { start, duration } = playback;
  const [revision, refresh] = useReducer(n => n + 1, 0);
  useEffect(() => {
    if (start == null) return;
    let timer: number | undefined;
    const pos = positionAt(playback);
    const target = duration > 0 ? Math.min(nextMs, duration) : nextMs;
    if (!document.hidden && Number.isFinite(target) && (!duration || pos < duration)) {
      timer = window.setTimeout(refresh, Math.max(1, target - pos));
    }
    const onVisibility = () => {
      window.clearTimeout(timer);
      if (!document.hidden) refresh();
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [start, duration, nextMs, revision]);
}

export function usePlaybackSecond(playback: Playback) {
  const pos = positionAt(playback);
  usePlaybackCue(playback, (Math.floor(pos / 1000) + 1) * 1000);
  return pos;
}
