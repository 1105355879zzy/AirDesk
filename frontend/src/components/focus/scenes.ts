/**
 * Focus scene registry — the only place FocusView learns which scenes exist.
 *
 * Adding a scene = a folder under `focus/` exporting `createXxxScene` +
 * `XXX_BACKDROP`, plus one entry below. Nothing in FocusView needs to change.
 */
import type { FocusSceneDef, FocusSceneId } from './types';
import { createSeaScene, SEA_BACKDROP } from './sea/seaScene';
import { createEclipseScene, ECLIPSE_BACKDROP } from './eclipse/eclipseScene';

export const SCENES: FocusSceneDef[] = [
  {
    id: 'eclipse',
    name: '日蚀',
    title: '日蚀巨塔',
    backdrop: ECLIPSE_BACKDROP,
    ambient: {
      finished: '光柱落入水面 · 这一段完成了',
      paused: '雾沉下来 · 蚀环停在此刻',
      running: '蚀环正在闭合',
      stopwatch: '光点绕塔巡行',
    },
    create: createEclipseScene,
  },
  {
    id: 'sea',
    name: '浅海',
    title: '无尽浅海与孤碑',
    backdrop: SEA_BACKDROP,
    create: createSeaScene,
  },
];

export const DEFAULT_SCENE: FocusSceneId = 'eclipse';

export const SCENE_STORAGE_KEY = 'airdesk:focus_scene:v3';

export function isSceneId(v: unknown): v is FocusSceneId {
  return SCENES.some((s) => s.id === v);
}

export function sceneDef(id: FocusSceneId): FocusSceneDef {
  return SCENES.find((s) => s.id === id) ?? SCENES[0];
}

export function sceneReady(id: FocusSceneId): boolean {
  return Boolean(sceneDef(id).create);
}
