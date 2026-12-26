import { useCallback, useEffect, useRef } from 'react';

/** Chromium may deliver a stationary touch after a flick without its click.
 * Let the native click win; retry only while the original button is exposed. */
export function useTouchClick() {
  const pending = useRef<AbortController | null>(null);
  const cancel = useCallback(() => {
    pending.current?.abort();
    pending.current = null;
  }, []);
  useEffect(() => cancel, [cancel]);
  return useCallback((button: HTMLButtonElement, x: number, y: number) => {
    cancel();
    const { signal } = pending.current = new AbortController();
    document.addEventListener('click', cancel, { capture: true, signal });
    document.addEventListener('pointerdown', cancel, { capture: true, signal });
    document.addEventListener('visibilitychange', cancel, { signal });
    const timeout = window.setTimeout(() => {
      cancel();
      if (button.isConnected && !button.closest('[inert]') && button.contains(document.elementFromPoint(x, y))) {
        button.click();
      }
    }, 80);
    signal.addEventListener('abort', () => window.clearTimeout(timeout));
  }, [cancel]);
}
