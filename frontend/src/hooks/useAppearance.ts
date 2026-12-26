import { useCallback, useEffect, useRef, useState } from 'react';
import { readFocusPreview } from '../components/focus/preview';
import { DEFAULT_SCENE, SCENE_STORAGE_KEY, isSceneId } from '../components/focus/scenes';
import type { FocusSceneId } from '../components/focus/types';

export const CLOCK_SCENES = [
  { mode: 'forest', label: '雾松小屋' },
  { mode: 'rail', label: '蓝调末班车' },
  { mode: 'horizon', label: '地平线' },
  { mode: 'galaxy', label: '星海' },
  { mode: 'lunar', label: '月汐' },
] as const;
export type ClockScene = typeof CLOCK_SCENES[number]['mode'];
export const MUSIC_LAYOUTS = [
  { mode: 'classic', label: '经典' },
  { mode: 'stage', label: '映词' },
  { mode: 'vinyl', label: '声轨' },
] as const;
export type MusicLayout = typeof MUSIC_LAYOUTS[number]['mode'];

export interface Appearance {
  clock: ClockScene;
  focus: FocusSceneId;
  music: MusicLayout;
}

export const DEEP_SPACE: Appearance = { clock: 'galaxy', focus: 'orbit', music: 'stage' };
const CLOCK_KEY = 'airdesk.clockScene';
const STAGE_KEY = 'airdesk.lyricStage';
const params = new URLSearchParams(location.search);
export const clockPreview = CLOCK_SCENES.find(({ mode }) => mode === params.get('clockPreview'))?.mode;
export const musicPreview = import.meta.env.VITE_STATIC_DEMO === '1'
  ? MUSIC_LAYOUTS.find(({ mode }) => mode === params.get('musicPreview'))?.mode : undefined;
const focusPreview = readFocusPreview();
export const looksPreview = import.meta.env.VITE_STATIC_DEMO === '1' && params.get('looksPreview') === '1';
export const previewOnly = Boolean(clockPreview || focusPreview || musicPreview || looksPreview);

function initialAppearance(): Appearance {
  const defaults: Appearance = {
    clock: clockPreview ?? 'galaxy',
    focus: focusPreview?.scene ?? DEFAULT_SCENE,
    music: musicPreview ?? 'classic',
  };
  try {
    const clock = localStorage.getItem(CLOCK_KEY);
    const focus = localStorage.getItem(SCENE_STORAGE_KEY);
    const music = localStorage.getItem(STAGE_KEY);
    return {
      clock: clockPreview ?? CLOCK_SCENES.find(({ mode }) => mode === clock)?.mode ?? defaults.clock,
      focus: focusPreview?.scene ?? (isSceneId(focus) ? focus : defaults.focus),
      music: musicPreview ?? (music === 'vinyl' ? 'vinyl' : music === 'true' ? 'stage' : 'classic'),
    };
  } catch {
    return defaults;
  }
}

// Keep compatibility with earlier USB builds. Save only changed keys,
// and roll back earlier writes if one of the three doesn't fit.
function storeAppearance(saved: Appearance, next: Appearance) {
  const writes: [string, string][] = [];
  if (saved.clock !== next.clock) writes.push([CLOCK_KEY, next.clock]);
  if (saved.focus !== next.focus) writes.push([SCENE_STORAGE_KEY, next.focus]);
  if (saved.music !== next.music) writes.push([STAGE_KEY, next.music === 'vinyl' ? 'vinyl' : String(next.music === 'stage')]);
  const applied: [string, string | null][] = [];
  try {
    for (const [key, value] of writes) {
      const before = localStorage.getItem(key);
      localStorage.setItem(key, value);
      applied.push([key, before]);
    }
    return true;
  } catch {
    for (const [key, before] of applied.reverse()) {
      try {
        if (before === null) localStorage.removeItem(key);
        else localStorage.setItem(key, before);
      } catch { /* Access may have been revoked. Keep the in-memory appearance. */ }
    }
    return false;
  }
}

export function useAppearance() {
  const [current, setCurrent] = useState(initialAppearance);
  const saved = useRef(current);
  const [previous, setPrevious] = useState<Appearance | null>(null);
  const [temporary, setTemporary] = useState(previewOnly);

  useEffect(() => {
    if (!previous) return;
    const timeout = window.setTimeout(() => setPrevious(null), 7000);
    return () => window.clearTimeout(timeout);
  }, [previous]);

  const choose = useCallback((next: Appearance, offerUndo = false) => {
    setPrevious(offerUndo ? current : null);
    setCurrent(next);
    if (previewOnly) return;
    const stored = storeAppearance(saved.current, next);
    if (stored) saved.current = next;
    setTemporary(!stored);
  }, [current]);

  const chooseClock = useCallback((clock: ClockScene) => choose({ ...current, clock }), [choose, current]);
  const chooseMusic = useCallback((music: MusicLayout) => choose({ ...current, music }), [choose, current]);
  return { current, previous, temporary, choose, chooseClock, chooseMusic };
}
