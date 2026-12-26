import { memo, useCallback, useLayoutEffect, useRef } from 'react';
import { positionAt, type Playback } from '../hooks/usePlaybackCue';
import { useSceneMotion, type MotionSurface } from '../hooks/useSceneMotion';

// The page opposite the cover is the same size as the lyric sheet. The
// contours borrow the ink of the sleeve; distance through the track sets
// the angle of the landscape. No audio capture or waveform is required.
const ListeningPage = memo(function ListeningPage({ title, playback, playing }: {
  title: string; playback: Playback; playing: boolean;
}) {
  const head = useRef(playback);
  useLayoutEffect(() => { head.current = playback; });
  const landscape = useCallback((canvas: HTMLCanvasElement, invalidate: () => void): MotionSurface | null => {
    const g = canvas.getContext('2d');
    if (!g) return null;
    const shell = canvas.closest<HTMLElement>('.ad-music-shell')!;
    const color = new MutationObserver(invalidate);
    color.observe(shell, { attributes: true, attributeFilter: ['style'] });
    const { sin, cos, exp, PI } = Math;
    const samples = Float32Array.from({ length: 97 }, (_, i) => sin(PI * i / 96) ** .8);
    return {
      dispose: () => color.disconnect(),
      layout() {
        const tint = shell.style.getPropertyValue('--ad-cover-tint') || '180,199,220';
        const ink = g.createLinearGradient(0, 0, canvas.width, 0);
        ink.addColorStop(0, `rgba(${tint},0)`);
        ink.addColorStop(.15, `rgba(${tint},.72)`);
        ink.addColorStop(.48, `rgb(${tint})`);
        ink.addColorStop(.85, `rgba(${tint},.72)`);
        ink.addColorStop(1, `rgba(${tint},0)`);
        g.strokeStyle = ink;
        g.lineWidth = canvas.width / canvas.clientWidth * .76;
      },
      draw() {
        const { width: w, height: h } = canvas;
        const { duration } = head.current;
        const ms = positionAt(head.current);
        const angle = duration > 0 ? ms / duration * PI : 0;
        const phase = ms * .00016;
        g.clearRect(0, 0, w, h);
        for (let row = 0; row < 32; row++) {
          const z = row / 31;
          const shift = .085 * z - .04 * sin(1.3 * z + phase);
          const summit = .51 * (.64 + .35 * cos(4 * z + angle));
          const east = .32 * (.74 + .26 * sin(5 * z + 2));
          const west = .28 * (.68 + .3 * cos(4 * z + .55));
          g.beginPath();
          for (let i = 0; i < samples.length; i++) {
            const x = i / 96, u = x + shift;
            const height = summit * exp(-32 * (u - .53) ** 2) + east * exp(-50 * (u - .8) ** 2)
              + west * exp(-48 * (u - .26) ** 2);
            const ripple = .07 * cos(8 * u + 6 * z + phase) + .042 * sin(25 * u - 3 * z + .75 * phase);
            g.lineTo(x * w, (.78 + .11 * z - samples[i] * (.07 + height + ripple)) * h);
          }
          g.globalAlpha = .33 + .17 * cos(z * PI * 2 + angle);
          g.stroke();
        }
      },
    };
  }, []);
  const art = useSceneMotion(landscape, playing, playing ? 0 : playback.position);
  return <div className="ad-listening-page">
    <div className="ad-listening-title">{title}</div>
    <canvas aria-hidden ref={art} />
  </div>;
});

export default ListeningPage;
