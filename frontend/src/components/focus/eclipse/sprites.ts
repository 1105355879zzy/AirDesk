/**
 * 日蚀巨塔 — hand-authored pixel sprites: pseudo-script glyphs, the cyber
 * kasa ronin, and the rasterised eclipse ring (ordered clockwise from 12).
 */
import { PAL, hex, type RGB } from './util';

/**
 * 3×5 abstract cyber-script glyphs. Drawn — never typed: every form is
 * asymmetric, uses detached pixels and open columns, so nothing can be read
 * back as a Latin letter or a door number (ref: the broken pictograph strokes
 * of cyber_ref4). Some strokes deliberately stop one pixel short.
 */
export const GLYPHS: string[][] = [
  ['100', '110', '000', '011', '001'],
  ['010', '001', '101', '100', '000'],
  ['001', '011', '000', '110', '100'],
  ['110', '000', '111', '000', '011'],
  ['101', '000', '010', '000', '101'],
  ['011', '000', '110', '100', '000'],
  ['001', '000', '011', '000', '110'],
  ['100', '111', '001', '110', '001'],
  ['010', '000', '101', '101', '000'],
  ['110', '010', '000', '001', '011'],
  ['100', '001', '010', '100', '001'],
  ['011', '100', '010', '001', '110'],
  ['101', '001', '110', '000', '101'],
  ['010', '011', '100', '000', '010'],
  ['001', '101', '000', '110', '010'],
  ['100', '000', '111', '000', '001'],
];

/**
 * Cyber kasa rōnin — 23 × 21 art px, tilted conical kasa, narrow neck and
 * shoulders, dramatic wind-swept cloak flaring right, and a drawn curved
 * katana held low in the left hand pointing down-left toward the water.
 *
 * Designed for crystal-clear silhouette readability against the dark umber
 * towers at 1:1 tablet scale without bulky torso proportions (torso core is
 * only 4–5 px wide; width comes from open air, cape sweep, and blade).
 *
 * Shape glyphs (painted opaque):
 *   '0' deepest obsidian · '1' dark cloak core · '2' mid cloak fold ·
 *   '3' lit cloak/kasa slope · '4' crisp warm rim / sweeping cape ridge ·
 *   'K' lit kasa facet · 'r' bright warm tower-facing rim
 * Light glyphs (painted into `color` and `emit`, see RONIN_GLOW):
 *   'w' curved katana core · 'W' katana lower edge · 'g' katana tip ·
 *   'a' amber cyber tsuba / nape node · 'A' dim spine node
 */
export const RONIN_ROWS: readonly string[] = [
  '..........rK...........',
  '........rKK321.........',
  '......rKK32122110......',
  '.....r3...000..........',
  '..........0a3..........',
  '.........r1233.........',
  '.........41A234........',
  '........r1122334.......',
  '........411222344......',
  '.......r1112222334.....',
  '.......011122222334....',
  '.......a.11222222334...',
  '.......w.112222222334..',
  '......w..411222222333..',
  '......w..0112222334....',
  '.....w...0112233.......',
  '....W.....3101.........',
  '...W......31.1.........',
  '..W.......31.0.........',
  '.g........31.0.........',
  '.........30..0.........',
];

export const RONIN_W = 23;
export const RONIN_H = RONIN_ROWS.length;

/**
 * Wind frames: wispy trailing pixels at the rightmost tip of the billowing
 * cloak. Driven by `frame.flow` through a 6 s cycle, so `paused` and
 * `reduced` hold frame 0 cleanly — zero flicker.
 */
export const RONIN_WIND: readonly (readonly (readonly [number, number])[])[] = [
  [
    [21, 13],
    [22, 13],
    [20, 14],
    [21, 14],
  ],
  [
    [21, 12],
    [22, 13],
    [21, 13],
    [19, 14],
    [20, 14],
  ],
  [
    [21, 13],
    [20, 14],
    [21, 14],
    [22, 14],
  ],
];

/** Wind-tail ink: matches the translucent windswept cape tip. */
export const RONIN_BAND: RGB = hex('#443428');

/** Ink for every opaque sprite glyph, tuned to separate cleanly from dark towers. */
export const RONIN_INK: Record<string, RGB> = {
  '0': hex('#0a0807'),
  '1': hex('#191410'),
  '2': hex('#2c221b'),
  '3': hex('#443428'),
  '4': hex('#5d4533'),
  K: hex('#6c4e36'),
  r: hex('#9b6c42'),
};

/**
 * Light glyphs: colour + art-pass alpha (`a`) + bloom weight (`e`). `core`
 * pixels gently brighten with focus progress and flare on completion.
 */
export const RONIN_GLOW: Record<string, { c: RGB; a: number; e: number; core: boolean }> = {
  w: { c: PAL.amberHi, a: 0.96, e: 0.82, core: true },
  W: { c: PAL.amber, a: 0.88, e: 0.62, core: true },
  g: { c: PAL.amberMid, a: 0.72, e: 0.42, core: false },
  a: { c: PAL.amber, a: 0.94, e: 0.76, core: true },
  A: { c: PAL.amberMid, a: 0.82, e: 0.42, core: false },
};

/**
 * Hover drone cleanly separated above-left of the tilted kasa brim — a hollow
 * 4-px diamond echoing cyber_ref4's floating mote, never touching the brim.
 */
export const RONIN_DRONE: readonly (readonly [number, number])[] = [
  [1, -2],
  [0, -1],
  [2, -1],
  [1, 0],
];

/** Midpoint-circle ring, clockwise from 12 o'clock. */
export function ringPixels(R: number): { x: number; y: number; a: number }[] {
  const set = new Map<string, [number, number]>();
  let x = R;
  let y = 0;
  let err = 1 - R;
  const put = (px: number, py: number) => set.set(`${px},${py}`, [px, py]);
  while (x >= y) {
    put(x, y);
    put(y, x);
    put(-y, x);
    put(-x, y);
    put(-x, -y);
    put(-y, -x);
    put(y, -x);
    put(x, -y);
    y++;
    if (err < 0) err += 2 * y + 1;
    else {
      x--;
      err += 2 * (y - x) + 1;
    }
  }
  const out = [...set.values()].map(([px, py]) => {
    let a = Math.atan2(px, -py);
    if (a < 0) a += Math.PI * 2;
    return { x: px, y: py, a: a / (Math.PI * 2) };
  });
  out.sort((p, q) => p.a - q.a);
  return out;
}

/** Filled disc offsets (for the dark eclipse body). */
export function discPixels(r: number): [number, number][] {
  const out: [number, number][] = [];
  for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) if (x * x + y * y <= r * r + r * 0.6) out.push([x, y]);
  return out;
}
