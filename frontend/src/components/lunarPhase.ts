const rad = Math.PI / 180;
const j2000 = Date.UTC(2000, 0, 1, 12);

// A 320-unit disk shared by the clock's SVG and the daily print's Path2D.
export function sunlit(fraction: number, waxing: boolean) {
  const radius = Math.abs(fraction - .5) * 320;
  const right = waxing ? 1 : 0;
  const inner = fraction > .5 ? right : 1 - right;
  return `M160 0A160 160 0 0 ${right} 160 320A${radius} 160 0 0 ${inner} 160 0Z`;
}

/** Low-precision phase angle (Meeus, Astronomical Algorithms, ch. 48).
 * Stay on the same clock worldwide; a local date alone loses the time of day. */
export function lunarPhase(time: number) {
  const t = (time - j2000) / (36525 * 86_400_000);
  const d = (297.85019 + 445267.1114 * t - 0.001882 * t * t) * rad;
  const sun = (357.52911 + 35999.05029 * t - 0.000154 * t * t) * rad;
  const moon = (134.9634 + 477198.86751 * t + 0.008741 * t * t) * rad;
  const phase = d + rad * (
    6.289 * Math.sin(moon) - 2.1 * Math.sin(sun) + 1.274 * Math.sin(2 * d - moon)
    + 0.658 * Math.sin(2 * d) + 0.214 * Math.sin(2 * moon) + 0.11 * Math.sin(d)
  );
  const degrees = ((phase / rad) % 360 + 360) % 360;
  const fraction = (1 - Math.cos(phase)) / 2;
  const waxing = degrees < 180;
  const percent = Math.round(fraction * 100);
  const label = percent === 0 ? '新月'
    : degrees < 84 ? '蛾眉月' : degrees <= 96 ? '上弦月'
    : percent === 100 ? '满月' : waxing ? '盈凸月'
    : degrees < 264 ? '亏凸月' : degrees <= 276 ? '下弦月' : '残月';
  return { degrees, fraction, percent, waxing, label };
}
