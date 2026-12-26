/**
 * Focus page — scene contract.
 *
 * FocusView owns the timer and controls. A canvas scene receives a SceneFrame
 * for each redraw. Illustrated scenes animate their own lightweight layers.
 */
import type { PomodoroMode, PomodoroStatus } from '../../hooks/usePomodoro';

export type FocusSceneId = 'orbit' | 'sea' | 'eclipse';

export interface SceneFrame {
  /** Monotonic wall seconds. */
  time: number;
  /** Seconds since the previous drawn frame (clamped). */
  dt: number;
  status: PomodoroStatus;
  mode: PomodoroMode;
  /** Smoothed countdown progress 0..1 (1 when finished). */
  progress: number;
  /** Unsprung route: a break starts at the upper station and travels home. */
  route: number;
  resting: boolean;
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
  reduced: boolean;
}

export interface FocusRenderer {
  /** CSS pixel size + device pixel ratio. */
  resize(w: number, h: number, dpr: number): void;
  render(f: SceneFrame): void;
  dispose(): void;
}

export type SceneFactory = (canvas: HTMLCanvasElement) => FocusRenderer | null;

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
  /** Painted scenes have no canvas factory and need no animation loop. */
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
