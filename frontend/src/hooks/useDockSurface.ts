import { useLayoutEffect, useRef } from 'react';

// Only the paper changes size. Never scale type, a live plot or touch targets.
// A single empty backing also avoids mounting a second copy of the controls.
export function useDockSurface(page: string | null, open: boolean) {
  const paper = useRef<HTMLDivElement>(null);
  const from = useRef<{ rect: DOMRect; opacity: number; node: Element } | null>(null);
  const capture = (closing = false) => {
    const layer = paper.current;
    if (!layer || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const visible = closing || layer.hidden ? layer.parentElement?.querySelector('.ad-dock-panel') : layer;
    from.current = visible ? {
      node: visible, rect: visible.getBoundingClientRect(), opacity: Number(getComputedStyle(visible).opacity),
    } : null;
  };

  useLayoutEffect(() => {
    const layer = paper.current;
    const panel = layer?.parentElement?.querySelector<HTMLElement>('.ad-dock-panel');
    const previous = from.current;
    const old = previous?.rect;
    from.current = null;
    if (!open || !layer || !panel || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (previous?.node === panel) {
      // Short displays give the panel the bar's space. When the bar
      // returns, keep the departing surface at its previous height.
      if (!page) panel.style.maxHeight = `${previous.rect.height}px`;
      const dy = previous.rect.bottom - panel.getBoundingClientRect().bottom;
      const move = panel.animate([
        { opacity: previous.opacity, transform: `translateY(${dy}px)` },
        { opacity: page ? 1 : 0, transform: `translateY(${page ? 0 : dy + 9}px)` },
      ], { duration: 145, easing: page ? 'ease-out' : 'ease-in', fill: 'both' });
      return () => {
        move.cancel();
        panel.style.removeProperty('max-height');
      };
    }
    if (!page) return;
    if (!old?.width) {
      const enter = panel.animate([{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }],
        { duration: 176, easing: 'cubic-bezier(.21,.65,.3,1)' });
      return () => enter.cancel();
    }

    const next = panel.getBoundingClientRect();
    if (!next.width || !next.height) return;
    layer.style.width = `${next.width}px`;
    layer.style.height = `${next.height}px`;
    layer.hidden = false;
    const resize = layer.animate([
      { transform: `translateY(${old.bottom - next.bottom}px) scale(${old.width / next.width},${old.height / next.height})` },
      { transform: 'none' },
    ], { duration: 205, easing: 'cubic-bezier(.22,.68,.24,1)' });
    const delay = next.height > old.height + 100 || next.width > old.width + 100 ? 89 : 43;
    const reveal = panel.animate([{ opacity: 0 }, { opacity: 1 }],
      { duration: 205 - delay, delay, easing: 'ease-out', fill: 'backwards' });
    resize.onfinish = () => { layer.hidden = true; };
    return () => {
      resize.onfinish = null;
      resize.cancel();
      reveal.cancel();
      layer.hidden = true;
    };
  }, [page, open]);

  return { paper, capture };
}
