/**
 * Focus page — scene contract.
 *
 * FocusView owns timing, state easing and the DOM controls; a scene only
 * receives a `SceneFrame` once per drawn frame and paints its canvas.
 * Every scene gets its own fresh <canvas> (keyed by scene id), so a scene may
 * freely choose WebGL / WebGL2 / Canvas2D.
 */
import type { PomodoroMode, PomodoroStatus } from '../../hooks/usePomodoro';

export type FocusSceneId = 'sea' | 'eclipse';

export interface SceneFrame {
  /** Monotonic wall seconds. */
  time: number;
  /** Seconds since the previous drawn frame (clamped). */
  dt: number;
  status: PomodoroStatus;
  mode: PomodoroMode;
  /** Smoothed countdown progress 0..1 (1 when finished). */
  progress: number;
  /** Smoothed stopwatch elapsed time in hours (continuous, unbounded). */
  hours: number;
  /** Eased 0..1 state weights (sum ≈ 1). */
  idle: number;
  run: number;
  pause: number;
  finish: number;
  /** Eased 0..1 weight of stopwatch mode. */
  stopwatch: number;
  /** Eased count of today's completed sessions. */
  sessions: number;
  /** Scene clock (s): advances while idle/running, freezes while paused. */
  flow: number;
  /** Eased pointer parallax, -1..1. */
  px: number;
  py: number;
  eco: boolean;
  reduced: boolean;
}

export interface FocusRenderer {
  /** CSS pixel size + device pixel ratio. */
  resize(w: number, h: number, dpr: number): void;
  render(f: SceneFrame): void;
  dispose(): void;
}

export interface SceneCreateOptions {
  eco: boolean;
}

export type SceneFactory = (canvas: HTMLCanvasElement, opts: SceneCreateOptions) => FocusRenderer | null;

export interface FocusSceneDef {
  id: FocusSceneId;
  /** Short name for the switcher. */
  name: string;
  /** Full title (aria / tooltip). */
  title: string;
  /** CSS background shown before the first frame / if the renderer fails. */
  backdrop: string;
  /** Quiet one-line captions under the readout (falls back to FocusView defaults). */
  ambient?: SceneAmbient;
  /** Absent (together with `load`) → scene not wired yet (switcher shows it disabled). */
  create?: SceneFactory;
  /** Lazy scene loader for heavy optional renderers (keeps default scene chunk lean & offline). */
  load?: () => Promise<SceneFactory>;
}

export interface SceneAmbient {
  finished: string;
  paused: string;
  running: string;
  stopwatch: string;
}

export const clamp = (v: number, lo: number, hi: number): number => Math.min(hi, Math.max(lo, v));
export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;
export const smoothstep = (e0: number, e1: number, x: number): number => {
  const t = clamp((x - e0) / (e1 - e0), 0, 1);
  return t * t * (3 - 2 * t);
};
/** Frame-rate independent exponential approach. */
export const approach = (cur: number, target: number, rate: number, dt: number): number =>
  cur + (target - cur) * (1 - Math.exp(-rate * dt));
