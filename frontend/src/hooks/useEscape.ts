import { useEffect, useLayoutEffect, useRef } from 'react';

/** Keep Escape available even when a touch or a removed button left focus on the page. */
export function useEscape(open: boolean, close: () => void | false) {
  const handler = useRef(close);
  useLayoutEffect(() => { handler.current = close; }, [close]);
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || event.defaultPrevented || event.repeat) return;
      // A child reader can own Escape even if its listener was mounted later.
      if (handler.current() !== false) event.preventDefault();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);
}
