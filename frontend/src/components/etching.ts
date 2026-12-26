export type RGB = [number, number, number];
export type Print = { canvas: HTMLCanvasElement | null; palette: [RGB, RGB, RGB] };
const rgb = (hex: string): RGB => {
  const color = parseInt(hex.slice(1), 16);
  return [color >> 16, color >> 8 & 255, color & 255];
};

/** A small edition of screen prints. Only the seed, never the title, goes into the image. */
export async function etching(track: string, active: () => boolean): Promise<Print | null> {
  let seed = 2166136261;
  for (let i = 0; i < track.length; i++) seed = Math.imul(seed ^ track.charCodeAt(i), 16777619);
  const random = () => {
    seed ^= seed << 13;
    seed ^= seed >>> 17;
    seed ^= seed << 5;
    return (seed >>> 0) / 4294967296;
  };
  const inks = [
    ['#0c1626', '#244465', '#82bbce', '#fff1d1', '#f69c69'],
    ['#14132a', '#4f477d', '#b9a6db', '#fff5de', '#ff987e'],
    ['#0a1d21', '#20636b', '#8acac3', '#fcf5d4', '#ffd777'],
    ['#151924', '#654353', '#e1876b', '#fff2c6', '#ffb34c'],
    ['#091323', '#193880', '#588cdf', '#dffbf9', '#d1efff'],
    ['#18171f', '#555968', '#aec2cf', '#fff9e8', '#f4775a'],
  ];
  const [ink, mid, light, paper, accent] = inks[Math.floor(random() * inks.length)];
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 800;
  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) return { canvas: null, palette: [rgb('#233e58'), rgb('#e1b675'), rgb('#919bb5')] };
  const tau = Math.PI * 2;
  const form = Math.floor(random() * 3);
  const x = 250 + random() * 300, height = 258 + random() * 50;
  const r = 124 + random() * 88;
  // Keep the sun clear of the top edge of the landscape crop.
  const y = Math.max(height, r + 148);
  const sky = ctx.createLinearGradient(0, 0, 0, form === 1 ? 659 : 484);
  sky.addColorStop(0, ink);
  sky.addColorStop(0.53, mid);
  sky.addColorStop(0.92, light);
  sky.addColorStop(1, paper);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 800, 800);
  ctx.fillStyle = paper;
  for (let i = 0; i < 216; i++) {
    const d = .55 + random() ** 4 * 2.3;
    ctx.globalAlpha = .18 + random() * .78;
    ctx.fillRect(random() * 800, random() * 400, d, d);
  }
  ctx.globalAlpha = 1;
  const arc = (radius: number) => {
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, tau);
  };
  const sun = ctx.createLinearGradient(0, y - r, 0, y + r + 35);
  sun.addColorStop(0, paper);
  sun.addColorStop(.45, accent);
  sun.addColorStop(1, light);
  ctx.strokeStyle = paper + '99';
  if (form === 0) {
    const orbit = r + 24 + random() * 42;
    arc(orbit);
    ctx.stroke();
    const a = Math.PI * (1.22 + random() * .56);
    ctx.beginPath();
    ctx.arc(x + orbit * Math.cos(a), y + orbit * Math.sin(a), 6, 0, tau);
    ctx.fill();
    arc(r);
    ctx.fillStyle = sun;
    ctx.fill();
    ctx.save();
    ctx.clip();
    ctx.fillStyle = mid;
    for (let i = 0; i < 18; i++) {
      ctx.fillRect(0, y + r * (i / 16 - .08), 800, 1 + r * .0024 * i);
    }
    ctx.restore();
  } else if (form === 1) {
    const light = ctx.createRadialGradient(x, y, r - 2, x, y, r * 1.6);
    light.addColorStop(0, paper);
    light.addColorStop(.14, accent + '7d');
    light.addColorStop(1, accent + '00');
    ctx.fillStyle = light;
    arc(r * 1.6);
    ctx.fill();
    const shadow = ctx.createLinearGradient(0, y - r, 0, y + r);
    shadow.addColorStop(0, ink);
    shadow.addColorStop(.7, ink);
    shadow.addColorStop(1, mid);
    ctx.fillStyle = shadow;
    ctx.strokeStyle = accent;
    const tilt = random() * 1.2 - .6;
    for (const start of [Math.PI, 0]) {
      for (const scale of [1.55, 1.72, 1.76]) {
        ctx.beginPath();
        ctx.ellipse(x, y, scale * r, scale * r * .19, tilt, start, start + Math.PI);
        ctx.stroke();
      }
      if (start === Math.PI) {
        arc(r - 4);
        ctx.fill();
      }
    }
  } else {
    const top = y - r;
    ctx.strokeRect(x - r, top, 2 * r, 550);
    ctx.fillStyle = sun;
    ctx.fillRect(x - r + 14, top + 14, 2 * r - 28, 550);
    arc(r * .5);
    ctx.fillStyle = ink;
    ctx.fill();
    ctx.fillStyle = paper;
    ctx.fillRect(x - 1, 0, 2, y + 34);
    ctx.fillRect(x - 28, y, 56, 2);
  }

  // The crests travel independently, like overlapping strips of engraved paper.
  for (let layer = 0; layer < 5; layer++) {
    // A single long raster task would steal frames from gestures and lyrics.
    await new Promise(requestAnimationFrame);
    if (!active()) return null;
    const base = (form === 1 ? 471 : 422) + layer * 83;
    const phase = random() * tau;
    const f = .006 + random() * .005;
    const amplitude = 43 + random() * 62;
    const crest = (x: number, t: number) =>
      base + t * 164 + amplitude * (
        .68 * Math.sin(x * f + phase - t) +
        .27 * Math.sin(x * .015 - phase + t) +
        .13 * Math.cos(x * .025 + phase * 2 + t * 3));
    const wash = ctx.createLinearGradient(0, base - 100, 0, base + 145);
    wash.addColorStop(0, layer === 0 ? light : mid);
    wash.addColorStop(.82, ink);
    ctx.fillStyle = wash;
    ctx.strokeStyle = layer === 0 ? paper : light;
    const count = form === 2 ? 7 : 19;
    for (let line = 0; line < count; line++) {
      const t = line / count;
      ctx.beginPath();
      for (let i = 0; i <= 800; i += 10) ctx.lineTo(i, crest(i, t));
      if (!line) {
        ctx.lineTo(800, 800);
        ctx.lineTo(0, 800);
        ctx.fill();
      }
      ctx.globalAlpha = line ? .58 * (1 - t) ** 1.5 : 1;
      ctx.lineWidth = line ? 1.45 : 2;
      ctx.stroke();
      ctx.globalAlpha = 1;
    }
  }
  // These inks are known. Reading pixels back would force the WebView to flush the canvas.
  return { canvas, palette: [rgb(mid), rgb(accent), rgb(light)] };
}
