import { useEffect, useRef } from 'react';

export interface MotionSurface {
  draw: (seconds: number, signal: number) => void;
  layout?: () => void;
  dispose?: () => void;
}
type Painter = (canvas: HTMLCanvasElement, invalidate: () => void) => MotionSurface | null;

// Hidden views stay mounted during crossfades. Freeze their local clock as
// well as their drawing work; resuming must not skip ahead by several hours.
export function useSceneMotion(create: Painter, running = true, signal = 0) {
  const ref = useRef<HTMLCanvasElement>(null);
  const params = useRef({ running, signal });
  const refresh = useRef<() => void>(undefined);
  useEffect(() => {
    const continuing = params.current.running && running;
    params.current = { running, signal };
    // An active loop reads the new signal next frame. Re-laying out on each
    // timer tick would reset its local clock and interrupt the motion.
    if (!continuing || matchMedia('(prefers-reduced-motion: reduce)').matches) refresh.current?.();
  }, [running, signal]);
  useEffect(() => {
    const motion = bindMotion(ref.current!, create, params);
    refresh.current = motion.sync;
    return () => {
      refresh.current = undefined;
      motion.dispose();
    };
  }, [create]);
  return ref;
}

// A movable canvas can keep its GPU resources and local time when it changes
// owners. Rebind visibility to the current scene on each handoff.
export function bindMotion(canvas: HTMLCanvasElement, create: Painter,
  params = { current: { running: true, signal: 0 } }) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let surface: MotionSurface | null = null;
  let frame = 0, last = 0, time = 0;
  let observed: DOMRectReadOnly | undefined;
  const interval = 1000 / 30;
  function draw(now: number) {
    frame = 0;
    if (!surface) return;
    if (!last || now - last >= interval - 1) {
      if (last) time += Math.min(.12, (now - last) / 1000);
      last = now;
      surface.draw(time, params.current.signal);
    }
    if (!reduced.matches && params.current.running) frame = requestAnimationFrame(draw);
  }
  function sync() {
    cancelAnimationFrame(frame);
    last = 0;
    const layer = canvas.closest('.ad-view-layer');
    const sky = canvas.closest('.ad-clock-scene');
    visibility.disconnect();
    if (layer) visibility.observe(layer, { attributeFilter: ['aria-hidden', 'data-covered'] });
    if (sky) visibility.observe(sky, { attributeFilter: ['inert'] });
    if (!canvas.isConnected || document.hidden || layer?.getAttribute('aria-hidden') === 'true' ||
        layer?.hasAttribute('data-covered') || sky?.hasAttribute('inert')) return;
    // A page can become visible while its siblings are still laying out.
    // Reuse its measured size; a rotation (even while hidden) updates it
    // via the observer before paint, without a forced layout on the tap.
    const w = observed ? Math.round(observed.width) : canvas.clientWidth;
    const h = observed ? Math.round(observed.height) : canvas.clientHeight;
    if (!w || !h) return;
    const ratio = Math.min(devicePixelRatio, 2, Math.sqrt(1750000 / (w * h)));
    const width = Math.round(w * ratio), height = Math.round(h * ratio);
    if (width !== canvas.width || height !== canvas.height) {
      canvas.width = width;
      canvas.height = height;
    }
    surface?.layout?.();
    frame = requestAnimationFrame(draw);
  }
  function restore() {
    surface = create(canvas, sync);
    sync();
  }
  function lost(e: Event) {
    e.preventDefault();
    cancelAnimationFrame(frame);
    surface?.dispose?.();
    surface = null;
    delete canvas.dataset.live;
  }
  const resize = new ResizeObserver(([entry]) => {
    observed = entry.contentRect;
    sync();
  });
  const visibility = new MutationObserver(sync);

  resize.observe(canvas);
  reduced.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
  canvas.addEventListener('webglcontextlost', lost);
  canvas.addEventListener('webglcontextrestored', restore);
  restore();
  return { sync, dispose() {
    resize.disconnect();
    visibility.disconnect();
    reduced.removeEventListener('change', sync);
    document.removeEventListener('visibilitychange', sync);
    canvas.removeEventListener('webglcontextlost', lost);
    canvas.removeEventListener('webglcontextrestored', restore);
    cancelAnimationFrame(frame);
    surface?.dispose?.();
  } };
}
