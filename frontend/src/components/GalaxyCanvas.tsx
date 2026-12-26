import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { bindMotion } from '../hooks/useSceneMotion';
import { galaxy, type GalaxyView } from './clockMotion';

type Destination = 'clock' | 'calendar';
type Host = { el: HTMLSpanElement; view: GalaxyView };

// The clock and its calendar never need two moving planets at once. Move
// the same canvas between empty hosts, retaining the cloud texture, particle
// buffers and the current orbital phase. React still owns both host nodes.
function createSky() {
  const hosts: Partial<Record<Destination, Host>> = {};
  let canvas: HTMLCanvasElement | undefined;
  let motion: ReturnType<typeof bindMotion> | undefined;
  let timer: number | undefined;
  const source: GalaxyView = {
    get offset() { return (hosts.calendar ?? hosts.clock)?.view.offset ?? 0; },
  };
  function start() {
    if (motion) return;
    canvas ??= document.createElement('canvas');
    motion = bindMotion(canvas, (el, refresh) => galaxy(el, refresh, source));
  }
  function place() {
    window.clearTimeout(timer);
    const target = hosts.calendar ?? hosts.clock;
    if (!target) {
      canvas?.remove();
      motion?.sync();
      return;
    }
    canvas ??= document.createElement('canvas');
    canvas.className = hosts.calendar ? 'ad-calendar-sky' : 'ad-starlight';
    target.el.appendChild(canvas);
    if (motion) motion.sync();
    // Give a cold calendar its first interactive frame before shader setup.
    else timer = window.setTimeout(start, hosts.calendar ? 155 : 0);
  }
  return {
    warm() {
      if (!document.hidden && !hosts.clock && !hosts.calendar) start();
    },
    attach(destination: Destination, host: Host) {
      hosts[destination] = host;
      host.view.refresh = () => source.refresh?.();
      place();
      return () => {
        host.view.refresh = undefined;
        if (hosts[destination] !== host) return;
        delete hosts[destination];
        place();
      };
    },
    dispose() {
      window.clearTimeout(timer);
      motion?.dispose();
      motion = undefined;
      canvas?.remove();
      canvas = undefined;
    },
  };
}

const Sky = createContext<ReturnType<typeof createSky> | null>(null);

// Other clock backgrounds can prepare the shared renderer while idle.
// A detached surface draws nothing until an actual host needs it.
export function useIdleSky(enabled: boolean) {
  const sky = useContext(Sky);
  useEffect(() => {
    if (!enabled || !sky || !window.requestIdleCallback) return;
    let idle: number | undefined;
    const timer = window.setTimeout(() => { idle = window.requestIdleCallback(sky.warm); }, 1600);
    return () => {
      window.clearTimeout(timer);
      if (idle !== undefined) window.cancelIdleCallback(idle);
    };
  }, [sky, enabled]);
}

export function GalaxyProvider({ children }: { children: ReactNode }) {
  const [sky] = useState(createSky);
  useLayoutEffect(() => () => sky.dispose(), [sky]);
  return <Sky.Provider value={sky}>{children}</Sky.Provider>;
}

export function GalaxyCanvas({ destination, view }: { destination: Destination; view: GalaxyView }) {
  const sky = useContext(Sky);
  const host = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => sky?.attach(destination, { el: host.current!, view }), [sky, destination, view]);
  return <span aria-hidden className="contents" ref={host} />;
}
