/**
 * Only canvas scenes need a factory.
 */
import type { FocusSceneDef, FocusSceneId } from './types';
import { loadTideland, ECLIPSE_BACKDROP } from './eclipse/tideland';

/** CSS stand-in (first paint / chunk loading / no WebGL): matches seaScene.ts SEA_BACKDROP. */
const SEA_BACKDROP =
  'linear-gradient(180deg, #111922 0%, #1c2632 36%, #3b4755 56.5%, #9a917a 59.85%, #384350 60.15%, #1b232e 78%, #0c1118 100%)';

export const DEFAULT_SCENE: FocusSceneId = 'orbit';

export const SCENES: FocusSceneDef[] = [
  {
    id: DEFAULT_SCENE,
    name: '星环',
    title: '星环',
    backdrop: '#04070e',
  },
  {
    id: 'sea',
    name: '浅海',
    title: '无尽浅海与孤碑',
    backdrop: SEA_BACKDROP,
    load: () => import('./sea/seaScene').then((m) => m.createSeaScene),
  },
  {
    id: 'eclipse',
    name: '日蚀',
    title: '日蚀巨塔',
    backdrop: ECLIPSE_BACKDROP,
    ambient: {
      finished: '缆车到站',
      paused: '缆车停在云间',
      running: '前往观测塔',
      stopwatch: '云间往返',
    },
    load: loadTideland,
  },
];

export const SCENE_STORAGE_KEY = 'airdesk:focus_scene:v3';

export function isSceneId(v: unknown): v is FocusSceneId {
  return SCENES.some((s) => s.id === v);
}

export function sceneDef(id: FocusSceneId): FocusSceneDef {
  return SCENES.find((s) => s.id === id) ?? SCENES[0];
}
