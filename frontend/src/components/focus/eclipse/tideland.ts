import { approach, smoothstep, type FocusRenderer, type SceneFactory, type SceneFrame } from '../types';
import { ctx2d, makeCanvas, TAU } from './util';
import skyL from '../../../assets/focus/vesper-sky-l.webp';
import skyP from '../../../assets/focus/vesper-sky-p.webp';
import towerL from '../../../assets/focus/vesper-pier-l.webp';
import towerP from '../../../assets/focus/vesper-pier-p.webp';
import peaksL from '../../../assets/focus/vesper-shore-l.webp';
import peaksP from '../../../assets/focus/vesper-shore-p.webp';
import ledgeL from '../../../assets/focus/vesper-ledge-l.webp';
import ledgeP from '../../../assets/focus/vesper-ledge-p.webp';
import mist from '../../../assets/focus/vesper-vapor.webp';
import banks from '../../../assets/focus/vesper-banks.webp';
import umbra from '../../../assets/focus/vesper-umbra.webp';

export const ECLIPSE_BACKDROP = 'linear-gradient(#070f20, #223552 38%, #96afae 62%, #091322 88%)';

export async function loadTideland(): Promise<SceneFactory> {
  const plates = await Promise.all([skyL, skyP, towerL, towerP, peaksL, peaksP, mist, banks, ledgeL, ledgeP, umbra].map(async url => {
    const image = new Image();
    image.src = url;
    await image.decode();
    return image;
  }));
  return canvas => createTideland(canvas, plates);
}

function createTideland(canvas: HTMLCanvasElement, plates: HTMLImageElement[]): FocusRenderer | null {
  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) return null;
  const g = ctx;
  const [wide, tall, mast, mastP, ridge, ridgeP, vapor, layers, near, nearP, moon] = plates;
  let sky = wide, tower = mast, peaks = ridge, ledge = near;
  let width = 0, left = 0, sun = 0, y = 0, radius = 0, landing = 0, span = 0, summit = 0;
  let journey: number | undefined;
  let dusk = 0;
  let train: number | undefined;
  let departure = 0;
  // Double the four seamless cloud banks once, then copy only the visible strips.
  const wind = makeCanvas(layers.width * 2, layers.height + vapor.height);
  const bank = ctx2d(wind);
  // The lantern follows the bronze inner rim in the two tower plates.
  const lantern = makeCanvas(21, 21);
  const rim = ctx2d(lantern);
  rim.fillStyle = '#ffcf7f';
  for (let i = 0; i < 160; i++) {
    const a = i * TAU / 160;
    rim.fillRect(10 + Math.round(10 * Math.cos(a)), 10 + Math.round(10 * Math.sin(a)), 1, 1);
  }
  for (const x of [0, layers.width]) {
    bank.drawImage(layers, x, 0);
    bank.drawImage(vapor, x, layers.height);
  }
  // Three cars, drawn at the exact resolution of the viaduct. Their far
  // ends pass behind the tower, never in front of its silhouette.
  const express = makeCanvas(86, 9);
  const twilight = makeCanvas(1, 1);
  const cars = ctx2d(express);
  for (const x of [0, 29, 58]) {
    cars.fillStyle = '#081224';
    cars.fillRect(x, 5, 28, 3);
    cars.fillRect(x + 1, 3, 26, 4);
    cars.fillRect(x + 3, 1, 22, 3);
    cars.fillRect(x + 2, 2, 24, 2);
    cars.fillStyle = '#7a8190';
    cars.fillRect(x + 4, 1, 20, 1);
    cars.fillStyle = '#a95234';
    cars.fillRect(x + 1, 6, 26, 1);
    cars.fillStyle = '#ffca82';
    for (let j = 4; j < 25; j += 4) cars.fillRect(x + j, 3, 2, 2);
  }
  cars.fillStyle = '#fff2bd';
  cars.fillRect(0, 5, 2, 1);
  cars.fillRect(84, 5, 2, 1);
  function resize(w: number, h: number) {
    const portrait = h > w;
    sky = portrait ? tall : wide;
    // Re-ink the actual sky plate once per orientation. Gold around the
    // obscured sun becomes apricot, blue foothills turn to violet.
    if (twilight.width !== sky.width) {
      twilight.width = sky.width;
      twilight.height = sky.height;
      const ink = ctx2d(twilight);
      ink.drawImage(sky, 0, 0);
      const frame = ink.getImageData(0, 0, sky.width, sky.height);
      const px = frame.data;
      for (let i = 0; i < px.length; i += 4) {
        const r = px[i], v = px[i + 1], b = px[i + 2];
        const lit = smoothstep(72, 228, v);
        px[i] = .52 * r + .17 * b + 66 * lit;
        px[i + 1] = .58 * v + 32 * lit;
        px[i + 2] = .76 * b + .08 * r + 4 * lit;
      }
      ink.putImageData(frame, 0, 0);
    }
    tower = portrait ? mastP : mast;
    peaks = portrait ? ridgeP : ridge;
    ledge = portrait ? nearP : near;
    canvas.height = sky.height;
    width = canvas.width = Math.min(sky.width, Math.max(portrait ? 220 : 320, Math.round(sky.height * w / h)));
    left = Math.round((width - sky.width) / 2);
    const center = left + sky.width / 2;
    sun = center + (portrait ? -35 : 60);
    y = portrait ? 297 : 130;
    radius = portrait ? 62 : 66;
    summit = y - (portrait ? 96 : 88);
    landing = center + (portrait ? 68 : 114);
    span = Math.min(landing - 48, portrait ? 138 : 231);
    g.imageSmoothingEnabled = false;
  }
  function disc(x: number, cy: number, r: number, color: string) {
    g.fillStyle = color;
    for (let j = -r; j <= r; j++) {
      const half = Math.floor(Math.sqrt((r + .4) ** 2 - j ** 2));
      g.fillRect(x - half, cy + j, 2 * half + 1, 1);
    }
  }
  // Both the hanger and the wire land on the same pixel, also after rotation.
  function lift(progress: number, station: number) {
    const end = station - 34;
    function cable(x: number) {
      const a = (end - x) / span;
      return y + 41 + Math.round(a * (77 - 21 * Math.min(a, 1.6)));
    }
    g.fillStyle = '#29354a';
    for (let i = 0; i <= end; i++) g.fillRect(i, cable(i), 1, 1);
    const x = end - Math.round(span * (1 - progress));
    const top = cable(x);
    g.fillStyle = '#101b2d';
    g.fillRect(x - 2, top, 5, 2);
    g.fillRect(x, top, 1, 5);
    g.fillRect(x - 7, top + 4, 15, 7);
    g.fillRect(x - 5, top + 3, 11, 9);
    g.fillStyle = '#bc562f';
    g.fillRect(x - 6, top + 8, 13, 2);
    g.fillStyle = '#ffc575';
    g.fillRect(x - 6, top + 8, 9, 1);
    g.fillStyle = '#ffedb2';
    for (const dx of [-5, -1, 3]) g.fillRect(x + dx, top + 5, 3, 2);
  }
  function viaduct(f: SceneFrame, station: number, t: number) {
    const platform = station + 34;
    const distance = width - platform + 1;
    // Pull in on the last stretch. Once docked, the train stays until
    // the return trip. During a long session other trains pass through.
    const dock = !f.resting && f.route > .98;
    if (dock) departure = t;
    const cycle = (t - departure + (f.resting ? 11 : 5)) % 46;
    const destination = dock ? 0 : f.resting
      ? smoothstep(12, 22, cycle) - smoothstep(35, 46, cycle)
      : 1 - smoothstep(0, 11, cycle) + smoothstep(16, 26, cycle);
    train = f.reduced || train === undefined ? destination : approach(train, destination, 1.6, f.dt);
    const x = platform + Math.round(train * distance);
    if (x >= width) return;
    g.drawImage(express, x, y + 43);
    g.fillStyle = '#ffdb84';
    g.fillRect(x - 1, y + 48, 1, 1);
    for (let i = 0; i < 3; i++) {
      const post = platform + 28 + 31 * i;
      if (Math.abs(post - x - 42) < 56) g.fillRect(post, y + 51, 2, 1);
    }
  }
  const render = (f: SceneFrame) => {
    const t = f.reduced ? 0 : f.flow;
    // Smooth *position*, not elapsed fraction: 100% work and 0% break
    // are the same station, including on the very first returning frame.
    const direct = f.reduced || !f.dt;
    journey = direct || journey === undefined ? f.route : approach(journey, f.route, 3, f.dt);
    const progress = journey;
    const night = f.resting ? 1 : 0;
    dusk = direct ? night : approach(dusk, night, 1.15, f.dt);
    const phase = 1 - 2 * progress;
    const shift = Math.round(f.px * 3);
    const station = landing - shift;
    const drift = (src: number, height: number, top: number, speed: number, opacity: number) => {
      const dx = Math.round(t * speed) % layers.width;
      g.globalAlpha = opacity;
      g.drawImage(wind, layers.width - dx, src, width, height, 0, top, width, height);
      g.globalAlpha = 1;
    };
    g.drawImage(sky, left, 0);
    if (dusk > .002) {
      g.globalAlpha = dusk;
      g.drawImage(twilight, left, 0);
      g.globalAlpha = 1;
    }
    disc(sun, y, radius, '#fff1bd');
    const r = radius - 2;
    g.drawImage(moon, sun + Math.round(9 * phase) - r, y - Math.round(3 * phase) - r, 2 * r + 1, 2 * r + 1);
    drift(layers.height, vapor.height, y - 8, 2.2, .41);
    drift(0, 200, y + 24, 1.5, .78);
    g.drawImage(peaks, left, 0);
    if (dusk > .002) {
      g.globalAlpha = dusk * .19;
      g.fillStyle = '#211435';
      g.fillRect(0, 0, width, sky.height);
      g.globalAlpha = 1;
    }
    drift(200, 200, y + 45, 3.2, .86);
    g.drawImage(tower, left - shift, 0);
    viaduct(f, station, t);
    lift(progress, station);
    drift(400, 200, y + 61, 4.4, .88);
    drift(600, 200, y + 95, 6.5, 1);
    g.fillStyle = `rgba(6,12,35,${.33 * (1 - Math.abs(phase))})`;
    g.fillRect(0, 0, width, sky.height);
    const beacon = Math.max(smoothstep(.94, 1, progress), dusk * .76);
    const rise = Math.round((y + 48 - summit - 50) * progress);
    g.fillStyle = '#ffbb6c';
    g.fillRect(station + 2, y + 48 - rise, 1, rise);
    disc(station + 2, y + 48 - rise, 1 + Math.round(2 * beacon), '#fff0b9');
    if (beacon > 0) {
      g.globalAlpha = beacon;
      g.drawImage(lantern, station - 8, summit + 40);
      g.globalAlpha = 1;
    }
    g.drawImage(ledge, left - shift * 3, 0);
    const scarfX = left - shift * 3 + sky.width / 2 - (sky === tall ? 75 : 117);
    const scarfY = y + (sky === tall ? 122 : 111);
    g.fillStyle = '#ca5932';
    for (let i = 1; i <= 7; i++) {
      g.fillRect(scarfX - i, scarfY + Math.round(.23 * i * Math.sin(t * 4 + .51 * i)), 1, 1);
    }
  };
  return { resize, render, dispose() { wind.width = twilight.width = express.width = lantern.width = 1; } };
}
