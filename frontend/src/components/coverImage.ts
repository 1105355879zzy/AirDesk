import { etching, type Print } from './etching';
import { coverPalette } from './coverPalette';

export type CoverImage = HTMLImageElement | HTMLCanvasElement;
const COVER_GRACE_MS = 400;

// Ambient light and the cover swap request the same art in the same commit.
// Share only that decode, not a growing collection of full-size album covers.
let latest: { src: string; ready: Promise<HTMLImageElement | null>; image?: HTMLImageElement } | undefined;

function loadCover(src: string) {
  if (latest?.src === src) return latest.ready;
  const image = new Image();
  image.decoding = 'async';
  const ready = new Promise<HTMLImageElement | null>(resolve => {
    const finish = () => resolve(image.naturalWidth ? image : null);
    image.src = src;
    const fallBack = () => {
      if (image.complete) finish();
      else image.onload = image.onerror = finish;
    };
    if (image.decode) image.decode().then(finish, fallBack);
    else fallBack();
  });
  latest = { src, ready };
  void ready.then(result => {
    if (latest?.ready !== ready) return;
    if (result) latest.image = result;
    // Only a URL can recover without its value changing. A rejected inline
    // cover is identical for the stamp, the player and the ambient light.
    else if (!src.startsWith('data:')) latest = undefined;
  });
  return ready;
}

type Edition = { key: string; readers: number; pending: Promise<Print | null>; result?: Print; fallbackFor?: string };
let print: Edition | undefined;

// A different song in the daily card must not evict the player's current
// print. Keep only its small stamp after painting; cancel if the card closes.
export function watchPrintStamp(key: string, ready: (image: CoverImage | null) => void) {
  let active = true;
  const timer = window.setTimeout(async () => {
    const result = await etching(key, () => active);
    if (active && result) ready(result.canvas);
  }, 180);
  return () => {
    active = false;
    window.clearTimeout(timer);
  };
}

/** Transitions can reuse finished artwork, but never wait for or trigger a decode. */
export function readyCover(src: string | undefined, key: string): CoverImage | undefined {
  if (src && latest?.src === src && latest.image) return latest.image;
  if (src && print?.fallbackFor !== src) return;
  return print?.key === key ? print.result?.canvas ?? undefined : undefined;
}

// The stamp has already decoded this sleeve. Generated covers carry their
// inks, so handing off their colours never needs a canvas readback.
export function readyLights(src: string | undefined, key: string) {
  const image = readyCover(src, key);
  if (!image) return;
  return coverPalette(image, image instanceof HTMLCanvasElement ? print?.result?.palette : undefined).lights;
}

/** Allow for late metadata, but don't wait or redraw when following the same song. */
export function watchCover(src: string | undefined, key: string, ready: (image: CoverImage | null, inks?: Print['palette']) => void) {
  let cancelled = false;
  let timer: number | undefined;
  let edition: Edition | undefined;
  const draw = async () => {
    if (print?.key !== key) {
      const job: Edition = { key, readers: 0, pending: etching(key, () => job.readers > 0) };
      print = job;
    }
    edition = print;
    edition.fallbackFor = src;
    edition.readers++;
    const result = await edition.pending;
    edition.result = result ?? undefined;
    if (!cancelled && result) ready(result.canvas, result.palette);
  };
  if (src) {
    void loadCover(src).then(image => {
      if (cancelled) return;
      if (image) {
        print = undefined;
        ready(image);
      } else draw();
    });
  } else if (print?.key === key) {
    void draw();
  } else {
    timer = window.setTimeout(draw, COVER_GRACE_MS);
  }
  return () => {
    cancelled = true;
    // Keep at most one finished print for the next view. Superseded work
    // should still stop at the next drawing slice.
    if (edition && --edition.readers === 0 && !edition.result && print === edition) print = undefined;
    window.clearTimeout(timer);
  };
}
