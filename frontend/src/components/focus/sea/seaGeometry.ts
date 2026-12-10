/**
 * Scene 1 — monolith geometry.
 *
 * A real faceted solid, flat-shaded (non-indexed, one normal per face):
 *   · tapered shaft with chamfered arrises (8-sided section: 4 broad faces +
 *     4 hair-thin bevels that catch the sky as crisp edge highlights),
 *   · an optional set-back ledge where the shaft ends (unused by the hero stone),
 *   · a pyramidion converging to a sharp apex (or a flat top).
 * The shaft continues a little below y = 0 so the waterline is a true
 * geometric intersection with the sea plane (no seam).
 */
import { BufferGeometry, Float32BufferAttribute } from 'three';

export interface MonolithSpec {
  /** Half width (x) / half depth (z) at the base and at the shaft top. */
  hwB: number;
  hdB: number;
  hwT: number;
  hdT: number;
  /** Bevel size at the base (scales with the taper). */
  chamfer: number;
  bottom: number;
  shaftTop: number;
  /** Ledge set-back factor (1 = none). */
  ledge: number;
  /** Apex height; null → flat top. */
  apex: number | null;
}

type P3 = [number, number, number];

function ring(hw: number, hd: number, c: number, y: number): P3[] {
  return [
    [hw, y, -hd + c],
    [hw, y, hd - c],
    [hw - c, y, hd],
    [-hw + c, y, hd],
    [-hw, y, hd - c],
    [-hw, y, -hd + c],
    [-hw + c, y, -hd],
    [hw - c, y, -hd],
  ];
}

export function buildMonolith(s: MonolithSpec): BufferGeometry {
  const pos: number[] = [];
  const nor: number[] = [];

  const tri = (a: P3, b: P3, c: P3, hint: P3) => {
    const ux = b[0] - a[0];
    const uy = b[1] - a[1];
    const uz = b[2] - a[2];
    const vx = c[0] - a[0];
    const vy = c[1] - a[1];
    const vz = c[2] - a[2];
    let nx = uy * vz - uz * vy;
    let ny = uz * vx - ux * vz;
    let nz = ux * vy - uy * vx;
    const l = Math.hypot(nx, ny, nz);
    if (l < 1e-9) return;
    nx /= l;
    ny /= l;
    nz /= l;
    let B = b;
    let C = c;
    if (nx * hint[0] + ny * hint[1] + nz * hint[2] < 0) {
      B = c;
      C = b;
      nx = -nx;
      ny = -ny;
      nz = -nz;
    }
    pos.push(...a, ...B, ...C);
    for (let i = 0; i < 3; i++) nor.push(nx, ny, nz);
  };
  const quad = (a: P3, b: P3, c: P3, d: P3, hint: P3) => {
    tri(a, b, c, hint);
    tri(a, c, d, hint);
  };
  const radial = (a: P3, b: P3, up = 0): P3 => [(a[0] + b[0]) / 2, up, (a[2] + b[2]) / 2];

  const cT = s.chamfer * (s.hwT / s.hwB);
  const r0 = ring(s.hwB, s.hdB, s.chamfer, s.bottom);
  const r1 = ring(s.hwT, s.hdT, cT, s.shaftTop);
  for (let i = 0; i < 8; i++) {
    const j = (i + 1) % 8;
    quad(r0[i], r0[j], r1[j], r1[i], radial(r0[i], r0[j]));
  }

  let top = r1;
  if (s.ledge < 1) {
    const r2 = ring(s.hwT * s.ledge, s.hdT * s.ledge, cT * s.ledge, s.shaftTop);
    for (let i = 0; i < 8; i++) {
      const j = (i + 1) % 8;
      quad(r1[i], r1[j], r2[j], r2[i], [0, 1, 0]);
    }
    top = r2;
  }

  if (s.apex !== null) {
    const A: P3 = [0, s.apex, 0];
    for (let i = 0; i < 8; i++) {
      const j = (i + 1) % 8;
      tri(top[i], top[j], A, radial(top[i], top[j], 0.3));
    }
  } else {
    const C: P3 = [0, s.shaftTop, 0];
    for (let i = 0; i < 8; i++) tri(top[i], top[(i + 1) % 8], C, [0, 1, 0]);
  }

  const g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new Float32BufferAttribute(nor, 3));
  g.computeBoundingSphere();
  return g;
}

/** Overall height of the hero obelisk (world units ≈ metres). */
export const OBELISK_H = 20;

/**
 * The lone stele: a slender, sharply tapered basalt shaft with hair-thin
 * chamfers and a short, crisp pyramidion rising straight off the shaft (no
 * ledge — one continuous silhouette, as in the key art).
 */
export const OBELISK: MonolithSpec = {
  hwB: 0.8,
  hdB: 0.8,
  hwT: 0.5,
  hdT: 0.5,
  chamfer: 0.026,
  bottom: -1.4,
  shaftTop: 18.7,
  ledge: 1,
  apex: OBELISK_H,
};
