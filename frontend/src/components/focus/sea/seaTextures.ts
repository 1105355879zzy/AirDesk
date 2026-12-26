/**
 * Scene 1 — offline procedural textures (generated once on first use,
 * zero network / zero external assets).
 *
 *   ripple  256² tileable slope map of a small directional wave spectrum
 *           (integer wave vectors → seamless). Mipmapped + anisotropic, so
 *           distant water smoothly settles into a mirror instead of shimmering.
 *   stone   256² tileable basalt: R/G micro slope, B cavity, A albedo variation
 *           (fine crystalline grain, faint bedding, vertical weathering streaks).
 */
import {
  DataTexture,
  LinearFilter,
  LinearMipmapLinearFilter,
  NoColorSpace,
  RGBAFormat,
  RepeatWrapping,
  UnsignedByteType,
} from 'three';

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function finishTexture(data: Uint8Array, n: number, anisotropy: number): DataTexture {
  const tex = new DataTexture(data, n, n, RGBAFormat, UnsignedByteType);
  tex.wrapS = RepeatWrapping;
  tex.wrapT = RepeatWrapping;
  tex.magFilter = LinearFilter;
  tex.minFilter = LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.anisotropy = anisotropy;
  tex.colorSpace = NoColorSpace;
  tex.needsUpdate = true;
  return tex;
}

// Only the two immutable texel buffers survive a scene change (512 KiB).
// Texture handles and filtering still belong to the current WebGL context.
const N = 256;
let ripple: Uint8Array | undefined;
let basalt: Uint8Array | undefined;

export function makeRippleTexture(anisotropy: number): DataTexture {
  return finishTexture(ripple ??= rippleData(), N, anisotropy);
}

/** Tileable ripple slope map. R = ∂h/∂x, G = ∂h/∂z, both normalised to ±1. */
function rippleData() {
  const rnd = mulberry32(0x5ea);
  const waves: { kx: number; ky: number; ax: number; ay: number; crest: Float64Array }[] = [];
  for (let i = 0; i < 34; i++) {
    const m = 2.5 + Math.pow(rnd(), 1.7) * 21;
    // wind roughly along ±z (towards / away from the viewer), ±63°
    const ang = Math.PI / 2 + (rnd() - 0.5) * 2.2;
    let kx = Math.round(Math.cos(ang) * m);
    let ky = Math.round(Math.sin(ang) * m);
    if (kx === 0 && ky === 0) ky = 3;
    if (rnd() < 0.5) {
      kx = -kx;
      ky = -ky;
    }
    const k = Math.hypot(kx, ky);
    const amp = Math.pow(k, -1.45);
    const offset = rnd() * Math.PI * 2;
    // Integer wave vectors visit just N phases, even for negative bearings.
    const crest = new Float64Array(N);
    for (let j = 0; j < N; j++) {
      const ph = 2 * Math.PI * j / N + offset;
      crest[j] = Math.cos(ph) + 0.22 * Math.cos(2 * ph + 0.6);
    }
    waves.push({ kx, ky, ax: amp * kx, ay: amp * ky, crest });
  }
  const sx = new Float32Array(N * N);
  const sy = new Float32Array(N * N);
  let maxS = 1e-6;
  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      let gx = 0;
      let gy = 0;
      for (const w of waves) {
        const c = w.crest[(w.kx * x + w.ky * y) & (N - 1)];
        gx += w.ax * c;
        gy += w.ay * c;
      }
      const i = y * N + x;
      sx[i] = gx;
      sy[i] = gy;
      maxS = Math.max(maxS, Math.abs(gx), Math.abs(gy));
    }
  }
  const data = new Uint8Array(N * N * 4);
  for (let i = 0; i < N * N; i++) {
    data[i * 4] = Math.round(127.5 + 127 * (sx[i] / maxS));
    data[i * 4 + 1] = Math.round(127.5 + 127 * (sy[i] / maxS));
    data[i * 4 + 2] = 128;
    data[i * 4 + 3] = 255;
  }
  return data;
}

/** Tileable value noise on an integer lattice with period `p`. */
function makeNoise(seed: number, rows: number) {
  const rnd = mulberry32(seed);
  // Keep the original random sequence and row stride, but only build
  // the rows that this layer's maximum vertical period can address.
  const table = new Float32Array(512 * rows);
  for (let i = 0; i < table.length; i++) table[i] = rnd();
  return (x: number, y: number, px: number, py: number): number => {
    const x0 = Math.floor(x);
    const y0 = Math.floor(y);
    const fx = x - x0;
    const fy = y - y0;
    const ux = fx * fx * (3 - 2 * fx);
    const uy = fy * fy * (3 - 2 * fy);
    const ix0 = ((x0 % px) + px) % px;
    const iy0 = ((y0 % py) + py) % py;
    const ix1 = (ix0 + 1) % px;
    const iy1 = (iy0 + 1) % py;
    const a = table[iy0 * 512 + ix0];
    const b = table[iy0 * 512 + ix1];
    const c = table[iy1 * 512 + ix0];
    const d = table[iy1 * 512 + ix1];
    return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
  };
}

/** Tileable basalt micro-texture. */
export function makeStoneTexture(anisotropy: number): DataTexture {
  return finishTexture(basalt ??= stoneData(), N, anisotropy);
}

function stoneData() {
  const nA = makeNoise(11, 64);
  const nB = makeNoise(23, 16);
  const nC = makeNoise(37, 3);
  const rnd = mulberry32(91);
  const h = new Float32Array(N * N);
  const alb = new Float32Array(N * N);
  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      const u = x / N;
      const v = y / N;
      // weathered surface relief: fbm, periods 4..64 per tile
      let s = 0;
      let amp = 0.5;
      let norm = 0;
      for (let o = 0, p = 4; o < 5; o++, p *= 2) {
        s += amp * nA(u * p, v * p, p, p);
        norm += amp;
        amp *= 0.55;
      }
      s /= norm;
      // faint horizontal bedding of the stone, wavering
      const bed = Math.sin(Math.PI * 2 * (v * 7 + 0.35 * nB(u * 4, v * 4, 4, 4)));
      // fine crystalline grain
      const grain = rnd();
      h[y * N + x] = s * 0.8 + bed * 0.05 + grain * 0.12;
      // albedo: low-freq mottling + vertical weathering streaks + speckle
      const mott = nB(u * 6, v * 6, 6, 6) * 0.6 + nB(u * 16, v * 16, 16, 16) * 0.4;
      const streak = nC(u * 48, v * 3, 48, 3);
      alb[y * N + x] = mott * 0.55 + streak * 0.3 + grain * 0.15;
    }
  }
  const data = new Uint8Array(N * N * 4);
  const K = 2.4;
  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      const xl = (x + N - 1) % N;
      const xr = (x + 1) % N;
      const yd = (y + N - 1) % N;
      const yu = (y + 1) % N;
      const gx = (h[y * N + xr] - h[y * N + xl]) * K;
      const gy = (h[yu * N + x] - h[yd * N + x]) * K;
      const i = (y * N + x) * 4;
      data[i] = Math.round(127.5 + 127 * Math.max(-1, Math.min(1, gx)));
      data[i + 1] = Math.round(127.5 + 127 * Math.max(-1, Math.min(1, gy)));
      data[i + 2] = Math.round(255 * Math.max(0, Math.min(1, h[y * N + x])));
      data[i + 3] = Math.round(255 * Math.max(0, Math.min(1, alb[y * N + x])));
    }
  }
  return data;
}
