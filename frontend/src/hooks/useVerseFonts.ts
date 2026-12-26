import { memo, useEffect } from 'react';
import type { MediaState } from '../types/airdesk';
import { findActiveIndex, mediaPlayback, positionAt, usePlaybackCue } from './usePlaybackCue';

const ink = '400 24px "AirDesk Ink"';
const verse = '400 24px "AirDesk Verse"';

// A cue should wake only the preloader, not App or a foreground scene.
export const VerseFonts = memo(function VerseFonts({ media, offset }: { media: MediaState; offset: number }) {
  const playback = mediaPlayback(media, media.lyricsStatus === 'synced');
  const active = media.lyricsStatus === 'synced' ? findActiveIndex(media.lyrics, positionAt(playback) + offset) : 0;
  const index = Math.max(0, active);
  usePlaybackCue(playback, (media.lyrics[active + 1]?.timeMs ?? Infinity) - offset);
  const text = media.lyrics.slice(index, index + 4).map(line => line.text).join('').slice(0, 224);
  useEffect(() => {
    if (!text || !document.fonts || !window.requestIdleCallback) return;
    const chars = new Set(text);
    let stopped = false, idle = 0, loading = false;
    // Decode one local range at a time. A continuously animated WebView
    // can go several verses without granting an unbounded idle request.
    function next() {
      if (stopped || document.hidden || loading || idle) return;
      idle = window.requestIdleCallback(() => {
        idle = 0;
        if (stopped || document.hidden) return;
        for (const char of chars) {
          chars.delete(char);
          if (document.fonts.check(ink, char)) continue;
          loading = true;
          void document.fonts.load(ink, char).then(loaded, loaded);
          return;
        }
        document.removeEventListener('visibilitychange', next);
        if (!document.fonts.check(verse, text)) {
          void document.fonts.load(verse, text).catch(() => { /* CSS retains the normal fallback. */ });
        }
      }, { timeout: 450 });
    }
    function loaded() {
      loading = false;
      next();
    }
    // Let the clock paint and a rapid series of track changes settle first.
    document.addEventListener('visibilitychange', next);
    const timer = window.setTimeout(next, 320);
    return () => {
      stopped = true;
      window.clearTimeout(timer);
      window.cancelIdleCallback(idle);
      document.removeEventListener('visibilitychange', next);
    };
  }, [text]);
  return null;
});
