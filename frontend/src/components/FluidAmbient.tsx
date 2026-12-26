import { memo, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { AiTaskStatus } from '../types/airdesk';
import { readyLights, watchCover } from './coverImage';
import { coverPalette } from './coverPalette';

type Rgb = readonly [number, number, number];

interface FluidAmbientProps {
  now: Date;
  paused: boolean;
  /** Album art used for palette extraction. Ignored when `useCover` is false. */
  coverDataUrl?: string;
  coverKey: string;
  /** Whether the ambient should follow the cover (music view) or rest in the midnight fallback. */
  useCover: boolean;
  /** Attention tint, from the active AI task when it needs attention. */
  attention: AiTaskStatus | null;
}

export function getCircadianPhase(date = new Date()): keyof typeof CIRCADIAN_FILTER {
  const minutes = date.getHours() * 60 + date.getMinutes();
  if (minutes >= 5 * 60 + 30 && minutes < 8 * 60) return 'dawn';
  if (minutes >= 8 * 60 && minutes < 17 * 60 + 30) return 'day';
  if (minutes >= 17 * 60 + 30 && minutes < 20 * 60 + 30) return 'dusk';
  return 'night';
}

const CIRCADIAN_FILTER = {
  dawn: 'brightness(0.96)',
  day: 'brightness(1.08) saturate(1.05)',
  dusk: 'brightness(1.02) saturate(1.04)',
  night: 'brightness(0.96)',
};

/** Serene midnight-indigo / slate / warm-dusk fallback. */
const FALLBACK: readonly [Rgb, Rgb, Rgb] = [
  [44, 52, 104],
  [38, 54, 72],
  [96, 64, 70],
];

const ATTENTION_TINT: Partial<Record<AiTaskStatus, string>> = {
  waiting_user: 'rgba(245, 170, 80, 0.13)',
  completed: 'rgba(72, 200, 150, 0.11)',
  error: 'rgba(240, 96, 120, 0.12)',
};

const rgba = (c: Rgb, a: number): string => `rgba(${c[0]}, ${c[1]}, ${c[2]}, ${a})`;

// Each light has only seven colour stops. Keep its texture small even on
// high-DPI tablets; changing the palette should not repaint three screens.
function SoftLight({ colour, strength }: { colour: Rgb; strength: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const next = useRef<HTMLCanvasElement>(null);
  const front = useRef(0);
  useLayoutEffect(() => {
    const layers = [ref.current!, next.current!];
    const canvas = layers[front.current];
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const gradient = ctx.createRadialGradient(80, 80, 0, 80, 80, 80);
    for (const [at, alpha] of [[0, .64], [.12, .61], [.25, .53], [.5, .27], [.7, .1], [.84, .035], [1, 0]]) {
      gradient.addColorStop(at, rgba(colour, alpha * strength));
    }
    ctx.clearRect(0, 0, 160, 160);
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 160, 160);
    front.current = 1 - front.current;
    canvas.style.opacity = '1';
    layers[front.current].style.opacity = '0';
  }, [colour, strength]);
  const texture = 'absolute -inset-[15%] h-[130%] w-[130%] max-w-none transition-opacity duration-[1150ms] motion-reduce:transition-none';
  return <>
    <canvas width={160} height={160} ref={ref} className={texture} />
    <canvas width={160} height={160} ref={next} className={texture} />
  </>;
}

const NOISE_SVG =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.55 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";

export default memo(function FluidAmbient({ now, paused, coverDataUrl, coverKey, useCover, attention }: FluidAmbientProps) {
  const phase = getCircadianPhase(now);

  const [extracted, setExtracted] = useState<{ src: string; palette: readonly [Rgb, Rgb, Rgb]; direct?: boolean } | null>(null);
  const wasPaused = useRef(paused);
  const identity = coverDataUrl || `print:${coverKey}`;
  useLayoutEffect(() => {
    const entering = wasPaused.current && !paused;
    wasPaused.current = paused;
    if (!entering || !useCover || extracted?.src === identity) return;
    // An opaque scene is already fading out above these lights. Reveal
    // the prepared colours through that fade, without a second blue wash.
    const palette = readyLights(coverDataUrl, coverKey);
    if (palette) setExtracted({ src: identity, palette, direct: true });
  }, [paused, useCover, identity, coverDataUrl, coverKey, extracted?.src]);

  useEffect(() => {
    if (!useCover || extracted?.src === identity) return;
    let timer = 0;
    const cancel = watchCover(coverDataUrl, coverKey, (img, inks) => {
      // Leave the first frames for the cover and lyric sheet. Match the
      // background change to the release of the first shards.
      timer = window.setTimeout(() => {
        setExtracted({ src: identity, palette: coverPalette(img, inks).lights });
      }, extracted ? 180 : 0);
    });
    return () => {
      cancel();
      window.clearTimeout(timer);
    };
  }, [useCover, coverDataUrl, coverKey, identity, extracted?.src]);

  // Keep the last palette until the next cover is ready, without flashing navy in between.
  // The outgoing player is still visible during a view change.
  const palette = (useCover || paused) && extracted ? extracted.palette : FALLBACK;

  const circadianClass = 'pointer-events-none fixed inset-0 transition-[filter,opacity] duration-[2000ms]';
  const filter = CIRCADIAN_FILTER[phase];
  const duskGlaze = (
    <div
      className="absolute inset-0 transition-opacity duration-[2000ms]"
      style={{
        background: 'radial-gradient(ellipse at 68% 10%, rgba(235, 165, 95, 0.045), transparent 68%)',
        opacity: phase === 'dusk' ? 1 : 0,
      }}
    />
  );

  const tint = attention ? ATTENTION_TINT[attention] : undefined;

  return (
    <div aria-hidden className={circadianClass + " overflow-hidden bg-[#07080b]"} style={{ filter }}>
      {/* Ambient blobs */}
      <div className="absolute inset-0" data-ambient-paused={paused} data-ambient-direct={useCover && extracted?.direct}
        style={{ filter: 'saturate(115%)' }}>
        <div className="ad-drift-a absolute -left-[17%] -top-[35%] size-[84vmax] will-change-transform">
          <SoftLight colour={palette[0]} strength={1.23} />
        </div>
        <div className="ad-drift-b absolute -left-[21%] top-[10%] h-[82%] w-[105%] will-change-transform">
          <SoftLight colour={palette[1]} strength={.93} />
        </div>
        <div className="ad-drift-c absolute left-[31%] -bottom-[31%] size-[83vmax] will-change-transform">
          <SoftLight colour={palette[2]} strength={1.08} />
        </div>
      </div>

      {/* Attention whisper tint */}
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(120% 90% at 50% 0%, ${tint ?? 'rgba(0,0,0,0)'} 0%, rgba(0,0,0,0) 70%)`,
          opacity: tint ? 1 : 0,
          transition: 'opacity 1.6s cubic-bezier(0.22, 1, 0.36, 1), background 1.6s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      />

      {/* Calm darkening + vignette */}
      <div className="absolute inset-0 bg-[#07080b]/35" />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(130% 110% at 50% 45%, rgba(7,8,11,0) 40%, rgba(7,8,11,0.55) 78%, rgba(7,8,11,0.92) 100%)',
        }}
      />

      {duskGlaze}

      {/* Grain to kill gradient banding on high-DPI */}
      <div
        className="absolute inset-0 mix-blend-overlay"
        style={{ backgroundImage: NOISE_SVG, backgroundSize: '220px 220px', opacity: 0.075 }}
      />
    </div>
  );
});
