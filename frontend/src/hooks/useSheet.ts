import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';

export const SHEET_MS = 170;
const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// Only opaque sheets can retire the layer behind them. Allow the entrance
// to finish, but resume on the very render that starts revealing the page.
export function useSheetCover(opaque: boolean) {
  const [settled, setSettled] = useState(false);
  useEffect(() => {
    if (!opaque) {
      setSettled(false);
      return;
    }
    const timer = window.setTimeout(() => setSettled(true), reduceMotion() ? 0 : SHEET_MS + 24);
    return () => window.clearTimeout(timer);
  }, [opaque]);
  return opaque && settled;
}

// The tablet's WebView predates @starting-style. One reversible timeline
// per layer lets a second tap pick up at the exact frame of the first.
export function useSheetMotion(leaving: boolean) {
  const motion = useRef<Animation[]>([]);
  const attach = useCallback((root: HTMLDivElement | null) => {
    motion.current.forEach(animation => animation.cancel());
    motion.current = [];
    const panel = root?.firstElementChild;
    if (!root || reduceMotion()) return;
    // Retain the endpoints while playback is pending, or the inert
    // fallback can flash through for a frame before the compositor starts.
    const options: KeyframeAnimationOptions = {
      duration: SHEET_MS, fill: 'both', easing: 'cubic-bezier(.3,.12,.34,1)',
    };
    motion.current = [root.animate({ opacity: [0, 1] }, options)];
    if (panel) motion.current.push(panel.animate({ transform: ['translateY(10px)', 'translateY(0)'] }, options));
  }, []);

  useLayoutEffect(() => {
    for (const animation of motion.current) {
      // reverse() changes playbackRate asynchronously. Two taps inside
      // one frame could both read +1, leaving an open dialog invisible.
      // Pin its position and set the requested direction synchronously.
      const at = Number(animation.currentTime);
      animation.playbackRate = leaving ? -1 : 1;
      animation.currentTime = at;
      if (leaving ? at <= 0 : at >= SHEET_MS) animation.pause();
      else animation.play();
    }
  }, [leaving]);
  return attach;
}

// Release focus and input immediately. Only a normal dismissal keeps the
// inert surface for its short return; navigation and privacy changes cut it.
export function useSheet<T>(initial: () => T | null) {
  const [sheet, set] = useState(() => ({ value: initial(), leaving: false }));
  const show = useCallback((value: T | null) => set({ value, leaving: false }), []);
  const dismiss = useCallback(() => {
    if (document.hidden || reduceMotion()) show(null);
    else set(current => current.value === null ? current : { ...current, leaving: true });
  }, [show]);

  useEffect(() => {
    if (!sheet.leaving) return;
    const timer = window.setTimeout(() => {
      set(current => current === sheet ? { value: null, leaving: false } : current);
    }, SHEET_MS + 24);
    return () => window.clearTimeout(timer);
  }, [sheet]);

  return { ...sheet, active: sheet.leaving ? null : sheet.value, show, dismiss };
}
