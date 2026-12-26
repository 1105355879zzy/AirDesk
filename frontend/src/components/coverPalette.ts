import type { CoverImage } from './coverImage';
import type { Print, RGB } from './etching';

type Palette = Print['palette'];
type CoverColors = { lights: Palette; accent: RGB; halo: number };
const neutral: CoverColors = {
  lights: [[48, 64, 91], [143, 164, 193], [70, 88, 109]],
  accent: [165, 183, 204],
  halo: 1,
};

function rgbToHsl([r, g, b]: RGB): [number, number, number] {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  if (max === min) return [0, 0, l];
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h: number;
  if (max === rn) h = (gn - bn) / d + (gn < bn ? 6 : 0);
  else if (max === gn) h = (bn - rn) / d + 2;
  else h = (rn - gn) / d + 4;
  return [h / 6, s, l];
}

function hslToRgb(h: number, s: number, l: number): RGB {
  if (s === 0) {
    const v = Math.round(l * 255);
    return [v, v, v];
  }
  const hue = (p: number, q: number, t0: number): number => {
    let t = t0;
    if (t < 0) t += 1;
    if (t > 1) t -= 1;
    if (t < 1 / 6) return p + (q - p) * 6 * t;
    if (t < 1 / 2) return q;
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
    return p;
  };
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  return [
    Math.round(hue(p, q, h + 1 / 3) * 255),
    Math.round(hue(p, q, h) * 255),
    Math.round(hue(p, q, h - 1 / 3) * 255),
  ];
}

function hueDistance(a: number, b: number): number {
  const d = Math.abs(a - b);
  return Math.min(d, 1 - d);
}

// Match object-fit: cover, even in flight when the displayed size changes.
// The palette, thumbnails, light and particles must see the same pixels.
export function coverCrop(art: CoverImage): [number, number, number, number] {
  const w = art instanceof HTMLImageElement ? art.naturalWidth : art.width;
  const h = art instanceof HTMLImageElement ? art.naturalHeight : art.height;
  const side = Math.min(w, h);
  return [(w - side) / 2, (h - side) / 2, side, side];
}

/** Tiny offscreen-canvas palette extraction (quantised histogram, up to three hues). */
function extractPalette(img: CoverImage): CoverColors | null {
  try {
    const size = 32;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) {
      return null;
    }
    ctx.drawImage(img, ...coverCrop(img), 0, 0, size, size);
    const { data } = ctx.getImageData(0, 0, size, size);

    const buckets = new Map<number, { r: number; g: number; b: number; n: number }>();
    for (let i = 0; i < data.length; i += 4) {
      if (data[i + 3] < 128) continue;
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      const key = ((r >> 5) << 8) | ((g >> 5) << 4) | (b >> 5);
      const bucket = buckets.get(key);
      if (bucket) {
        bucket.r += r;
        bucket.g += g;
        bucket.b += b;
        bucket.n += 1;
      } else {
        buckets.set(key, { r, g, b, n: 1 });
      }
    }
    if (buckets.size === 0) {
      return null;
    }

    const ranked = [...buckets.values()]
      .map((bk) => {
        const c: RGB = [bk.r / bk.n, bk.g / bk.n, bk.b / bk.n];
        const [h, , l] = rgbToHsl(c);
        const chroma = Math.max(...c) - Math.min(...c);
        const score = Math.sqrt(bk.n) * (24 + chroma) * (1 - Math.abs(.53 - l));
        return { c, h, l, score, n: bk.n, chroma };
      })
      .sort((a, b) => b.score - a.score);

    // Let a small, coloured highlight survive a dark or nearly monochrome sleeve.
    const accent = ranked.find(b => b.n >= 3 && b.l > .34 && b.l < .86 && b.chroma >= 48) ?? ranked[0];
    const paper = ranked.reduce((a, b) => a.n > b.n ? a : b);
    // Large, dark inks (e.g. navy on an otherwise white poster) also count.
    const base = ranked.find(b => b.n >= 6 && hueDistance(b.h, accent.h) > .095 &&
      (b.chroma >= 22 || (b.n >= 60 && b.l < .34 && b.chroma >= 12))) ?? paper;
    const mid = ranked.find(b => b.n >= 4 && b.chroma >= 20 &&
      hueDistance(b.h, accent.h) > .06 && hueDistance(b.h, base.h) > .06) ?? base;
    const colors = tune([base.c, accent.c, mid.c]);
    // A small gold detail is a good ink for the player, but shouldn't
    // turn a pale blue sleeve into a room full of amber light. Count nearby
    // shades together, independent of the quantisation boundaries.
    let area = 0, total = 0, light = 0;
    for (const b of ranked) {
      total += b.n;
      const [r, g, blue] = b.c;
      light += (.2126 * r + .7152 * g + .0722 * blue) * b.n;
      if (b.chroma >= 32 && hueDistance(b.h, accent.h) < .085) area += b.n;
    }
    // A pale sleeve already lights the page. Use the same sample to tame
    // its spill without muting the artwork itself or its accent colour.
    colors.halo = Math.min(1, 106 * total / Math.max(1, light));
    const amount = Math.min(1, .12 + 3.6 * area / total);
    const wash = tone(paper.c, .47, .78);
    colors.lights[1] = wash.map((v, i) => Math.round(v + (colors.accent[i] - v) * amount)) as RGB;
    return colors;
  } catch {
    return null;
  }
}

function tone(c: RGB, level: number, intensity: number) {
  const [h, s] = rgbToHsl(c);
  const chroma = Math.max(...c) - Math.min(...c);
  return hslToRgb(h, Math.min(s, chroma / 65, .88) * intensity, level);
}

function tune([base, accent, mid]: Palette): CoverColors {
  const ink = tone(accent, .63, .94);
  return { lights: [tone(base, .37, .83), ink, tone(mid, .4, .74)], accent: ink, halo: 1 };
}

// Both consumers receive the same decoded object. Never read back a generated print.
const palettes = new WeakMap<CoverImage, CoverColors>();
export function cachedPalette(image: CoverImage) {
  return palettes.get(image);
}

export function coverPalette(image: CoverImage | null, inks?: Palette): CoverColors {
  if (!image) return inks ? tune(inks) : neutral;
  let colors = palettes.get(image);
  if (!colors) {
    colors = inks ? tune(inks) : extractPalette(image) ?? neutral;
    palettes.set(image, colors);
  }
  return colors;
}
