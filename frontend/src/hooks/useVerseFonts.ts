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
    let stopped = false, idle = 0;
    // Load the local subsets in one browser task. The earlier per-character
    // loop could cause many small font-set updates while an animated page was
    // visible, which is especially noticeable in WebView.
    function load() {
      if (stopped || document.hidden) return;
      void (async () => {
        try {
          if (!document.fonts.check(ink, text)) await document.fonts.load(ink, text);
          if (!stopped && !document.hidden && !document.fonts.check(verse, text)) {
            await document.fonts.load(verse, text);
          }
        } catch {
          // CSS keeps the normal fallback if a local subset cannot decode.
        }
      })();
    }
    function next() {
      if (stopped || document.hidden || idle) return;
      idle = window.requestIdleCallback(() => {
        idle = 0;
        load();
      }, { timeout: 450 });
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
