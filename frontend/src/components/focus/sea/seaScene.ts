/**
 * Scene 1 — 《无尽浅海与孤碑》 · Three.js renderer.
 *
 * Pipeline (two cheap passes per frame, native resolution, MSAA):
 *   1. reflection pass  the mirrored stones (scale.y = −1 about the sea plane)
 *                       → unsigned-byte MSAA render target, alpha = coverage.
 *   2. main pass        sky dome → stones → sea plane. The sea samples the
 *                       reflection target at its own pixel (+ ripple offset)
 *                       and evaluates the sky analytically in the reflected
 *                       direction, so stars stay pin-sharp in calm water.
 * No post-processing, no float targets, no bloom.
 *
 * Time → physics mapping (all continuous, nothing ever blinks):
 *   countdown   the session is one dawn: sun climbs −11° → +1.3°, sky goes
 *               night → Prussian blue-black → deep cool slate (kept dark &
 *               cold), stars fade early; in the last ~25 % warm first light
 *               lands on the stele's apex and slides down its second face.
 *   completed   the sun clears the sea line: disc + a narrow gold path.
 *   stopwatch   night; a moon rises up-right (saturating curve), silver path.
 *   running     the faintest air; the sky turns (0.5°/min), mist strata drift.
 *   paused      no air at all: the sea is pure glass.
 *   always      the sea-line light breathes very slowly (±5 %, ~17 s).
 * The sea holds one stone only — nothing else stands on the horizon.
 */
import {
  BackSide,
  Group,
  Mesh,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  ShaderMaterial,
  SphereGeometry,
  UnsignedByteType,
  Vector2,
  Vector3,
  Vector4,
  WebGLRenderTarget,
  WebGLRenderer,
  type BufferGeometry,
  type IUniform,
} from 'three';
import { clamp, lerp, smoothstep, type FocusRenderer, type SceneCreateOptions, type SceneFrame } from '../types';
import { SKY_FRAG, SKY_VERT, STONE_FRAG, STONE_VERT, WATER_FRAG, WATER_VERT } from './seaShader';
import { OBELISK, OBELISK_H, buildMonolith } from './seaGeometry';
import { makeRippleTexture, makeStoneTexture } from './seaTextures';

type V3 = [number, number, number];

const DEG = Math.PI / 180;
const ROT_PER_SEC = (0.5 * DEG) / 60;
/** ~57°: the stone stands corner-on, two faces split by one vertical ridge. */
const OBELISK_YAW = 1.0;
const BREATH_PERIOD = 17;

// Linear-light sky keys (zenith, horizon, warm sea-line band).
// Blue: the key art — Prussian blue-black zenith, cool slate sea line, pale gold band.
const NIGHT = { zen: [0.0016, 0.0027, 0.006] as V3, hor: [0.0095, 0.0138, 0.022] as V3, warm: [0.003, 0.003, 0.003] as V3 };
const BLUE = { zen: [0.0042, 0.0085, 0.0175] as V3, hor: [0.074, 0.098, 0.132] as V3, warm: [0.42, 0.35, 0.21] as V3 };
const RISE = { zen: [0.02, 0.04, 0.085] as V3, hor: [0.15, 0.165, 0.19] as V3, warm: [1.05, 0.62, 0.28] as V3 };
const BLUE_AT = 0.35;

const mix3 = (a: V3, b: V3, t: number): V3 => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
const scale3 = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k];
const add3 = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const norm3 = (a: V3): V3 => {
  const l = Math.hypot(a[0], a[1], a[2]) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};

function skyKey(d: number, k: 'zen' | 'hor' | 'warm'): V3 {
  if (d <= BLUE_AT) return mix3(NIGHT[k], BLUE[k], smoothstep(0, BLUE_AT, d));
  return mix3(BLUE[k], RISE[k], smoothstep(BLUE_AT, 1, d));
}

/* ───────────────────────── composition ───────────────────────── */

interface Composition {
  aspect: number;
  /** Focal length in screen-height units. */
  f: number;
  /** Horizon position, q.y (screen-height units from centre, up +). */
  hY: number;
  camH: number;
  monoX: number;
  monoZ: number;
  sunQx0: number;
  sunQx1: number;
  moonQx0: number;
  moonQx1: number;
  moonTop: number;
}

/**
 * Camera & framing designed separately for landscape and portrait, blended on
 * aspect. The obelisk geometry never changes — the camera moves: portrait
 * pushes it further away so it stays a slender sliver in a tall field of sky
 * and sea, instead of a fat column filling the frame.
 */
function compose(w: number, h: number): Composition {
  const aspect = w / Math.max(1, h);
  const t = smoothstep(0.66, 1.3, aspect); // 0 portrait → 1 landscape
  const tp = smoothstep(0.45, 0.66, aspect); // phone → tablet portrait
  const f = lerp(1.22, 1.55, t);
  const horizonFrac = lerp(lerp(0.6, 0.585, tp), 0.6, t);
  const topFrac = lerp(lerp(0.4, 0.36, tp), 0.235, t);
  const drop = lerp(0.034, 0.058, t);
  const xFrac = lerp(lerp(0.4, 0.375, tp), 0.33, t);
  const above = horizonFrac - topFrac;
  const monoZ = (OBELISK_H * f) / (above + drop);
  const camH = (OBELISK_H * drop) / (above + drop);
  const hY = 0.5 - horizonFrac;
  const qx = (frac: number) => (frac - 0.5) * aspect;
  const qy = (fracFromTop: number) => 0.5 - fracFromTop;

  return {
    aspect,
    f,
    hY,
    camH,
    monoX: (qx(xFrac) * monoZ) / f,
    monoZ,
    sunQx0: qx(lerp(0.66, 0.6, t)),
    sunQx1: qx(lerp(0.74, 0.68, t)),
    moonQx0: qx(lerp(0.62, 0.62, t)),
    moonQx1: qx(lerp(0.8, 0.8, t)),
    moonTop: qy(lerp(0.3, 0.24, t)) - hY,
  };
}

/* ───────────────────────── renderer ───────────────────────── */

function u<T>(value: T): IUniform<T> {
  return { value };
}

class SeaRenderer implements FocusRenderer {
  private renderer: WebGLRenderer;
  private scene = new Scene();
  private mirrorScene = new Scene();
  private camera = new PerspectiveCamera(36, 1, 1.0, 60000);
  private rt: WebGLRenderTarget;
  private comp: Composition = compose(16, 9);
  private size = new Vector2(1, 1);
  private waterT = 0;
  private clock = 0;
  private lost = false;

  private shared = {
    uZen: u(new Vector3()),
    uHor: u(new Vector3()),
    uWarm: u(new Vector3()),
    uSunDir: u(new Vector3(0, -0.2, -1)),
    uSunCol: u(new Vector3()),
    uMoonDir: u(new Vector3(0, -0.2, -1)),
    uMoonCol: u(new Vector3()),
    uAmb: u(new Vector3()),
    uHaze: u(new Vector3()),
    uStar: u(new Vector4()),
    uCloud: u(new Vector3()),
    uBreath: u(1),
    uPixAng: u(0.001),
    uRes: u(new Vector2(1, 1)),
  };
  private uLitY = u(OBELISK_H * 1.1);
  private uWater = u(new Vector4());
  private uMono = u(new Vector4());
  private uMonoRot = u(new Vector2(Math.cos(OBELISK_YAW), Math.sin(OBELISK_YAW)));
  private uF = u(1.5);

  private sky: Mesh;
  private water: Mesh;
  private obelisk: Mesh;
  private obeliskM: Mesh;
  private disposables: { dispose(): void }[] = [];

  constructor(
    private canvas: HTMLCanvasElement,
    renderer: WebGLRenderer,
    private eco: boolean,
  ) {
    this.renderer = renderer;
    renderer.autoClear = true;
    const aniso = Math.max(1, Math.min(8, renderer.capabilities.getMaxAnisotropy()));

    const ripple = makeRippleTexture(aniso);
    const stone = makeStoneTexture(aniso);
    this.rt = new WebGLRenderTarget(1, 1, {
      type: UnsignedByteType,
      samples: eco ? 0 : 4,
      depthBuffer: true,
      stencilBuffer: false,
      generateMipmaps: false,
    });

    const S = this.shared;
    const skyMat = new ShaderMaterial({
      vertexShader: SKY_VERT,
      fragmentShader: SKY_FRAG,
      uniforms: { ...S },
      side: BackSide,
      depthTest: false,
      depthWrite: false,
    });
    const stoneUniforms = { ...S, uStone: u(stone), uLitY: this.uLitY };
    const stoneMat = new ShaderMaterial({ vertexShader: STONE_VERT, fragmentShader: STONE_FRAG, uniforms: stoneUniforms });
    const stoneMirrorMat = new ShaderMaterial({
      vertexShader: STONE_VERT,
      fragmentShader: STONE_FRAG,
      uniforms: stoneUniforms,
      defines: { MIRROR: '' },
    });
    const waterMat = new ShaderMaterial({
      vertexShader: WATER_VERT,
      fragmentShader: WATER_FRAG,
      uniforms: {
        ...S,
        uRipple: u(ripple),
        uRefl: u(this.rt.texture),
        uWater: this.uWater,
        uMono: this.uMono,
        uMonoRot: this.uMonoRot,
        uF: this.uF,
      },
    });

    const skyGeo = new SphereGeometry(1, 64, 32);
    const waterGeo = new PlaneGeometry(1, 1, 1, 1).rotateX(-Math.PI / 2);
    const obeliskGeo: BufferGeometry = buildMonolith(OBELISK);
    this.disposables.push(ripple, stone, this.rt, skyMat, stoneMat, stoneMirrorMat, waterMat, skyGeo, waterGeo, obeliskGeo);

    this.sky = new Mesh(skyGeo, skyMat);
    this.sky.scale.setScalar(100);
    this.sky.renderOrder = -10;
    this.sky.frustumCulled = false;

    this.water = new Mesh(waterGeo, waterMat);
    this.water.scale.set(50000, 1, 50000);
    this.water.renderOrder = 10;
    this.water.frustumCulled = false;

    const world = new Group();
    const mirror = new Group();
    mirror.scale.y = -1;

    this.obelisk = new Mesh(obeliskGeo, stoneMat);
    this.obeliskM = new Mesh(obeliskGeo, stoneMirrorMat);
    for (const m of [this.obelisk, this.obeliskM]) m.rotation.y = OBELISK_YAW;
    world.add(this.obelisk);
    mirror.add(this.obeliskM);

    this.scene.add(this.sky, world, this.water);
    this.mirrorScene.add(mirror);

    canvas.addEventListener('webglcontextlost', this.onLost, false);
    canvas.addEventListener('webglcontextrestored', this.onRestored, false);
  }

  private onLost = () => {
    this.lost = true;
  };

  private onRestored = () => {
    this.lost = false;
  };

  resize(w: number, h: number, dpr: number): void {
    // Native resolution (no upscaling blur): full DPR up to 2, with a sanity
    // pixel cap for 4K panels. Eco (always-on tablets) caps DPR at 1.5.
    let pr = this.eco ? Math.min(dpr, 1.5) : Math.min(dpr, 2);
    const cap = this.eco ? 2_100_000 : 4_400_000;
    if (w * h * pr * pr > cap) pr = Math.sqrt(cap / (w * h));
    this.renderer.setPixelRatio(pr);
    this.renderer.setSize(Math.max(1, w), Math.max(1, h), false);
    this.renderer.getDrawingBufferSize(this.size);
    this.rt.setSize(this.size.x, this.size.y);
    this.shared.uRes.value.copy(this.size);

    const C = (this.comp = compose(w, h));
    const cam = this.camera;
    cam.aspect = C.aspect;
    cam.fov = (2 * Math.atan(0.5 / C.f)) / DEG;
    cam.updateProjectionMatrix();
    // Lens shift (architectural camera: pitch 0, verticals stay vertical) puts
    // the sea line at hY instead of the frame centre.
    cam.projectionMatrix.elements[9] = -2 * C.hY;
    cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
    this.shared.uPixAng.value = 1 / (C.f * this.size.y);
    this.uF.value = C.f;

    for (const m of [this.obelisk, this.obeliskM]) m.position.set(C.monoX, 0, -C.monoZ);
    // footprint at the waterline (shaft taper evaluated at y = 0)
    const k0 = (0 - OBELISK.bottom) / (OBELISK.shaftTop - OBELISK.bottom);
    this.uMono.value.set(C.monoX, -C.monoZ, lerp(OBELISK.hwB, OBELISK.hwT, k0), lerp(OBELISK.hdB, OBELISK.hdT, k0));
  }

  render(fr: SceneFrame): void {
    if (this.lost) return;
    const C = this.comp;
    const S = this.shared;
    const sw = fr.stopwatch;
    const p = clamp(fr.progress, 0, 1);

    // ── sun & sky ──
    const elC = -11 + 12.3 * p + 0.8 * fr.finish;
    const el = lerp(elC, -15.5, sw);
    const dawn = clamp((el + 18) / 20, 0, 1);
    const az = Math.atan(lerp(C.sunQx0, C.sunQx1, p) / C.f);
    const sun: V3 = [Math.sin(az) * Math.cos(el * DEG), Math.sin(el * DEG), -Math.cos(az) * Math.cos(el * DEG)];
    const sunVis = smoothstep(-9, 1, el);
    const sunTint = mix3([1.0, 0.36, 0.12], [1.0, 0.62, 0.32], smoothstep(-1, 2.5, el));
    const sunCol = scale3(sunTint, (0.035 + 1.2 * sunVis * sunVis) * (1 + 0.3 * fr.finish) * (1 - sw));
    const zen = skyKey(dawn, 'zen');
    const hor = skyKey(dawn, 'hor');
    const warm = skyKey(dawn, 'warm');

    // ── moon (stopwatch) ──
    const s = 1 - Math.exp(-Math.max(0, fr.hours) * 1.3);
    const moonRel = lerp(-0.03, C.moonTop, s);
    const moon = norm3([lerp(C.moonQx0, C.moonQx1, s), moonRel, -C.f]);
    const moonUp = smoothstep(-0.03, 0.02, moonRel);
    const moonCol = scale3([0.7, 0.78, 0.92], 0.8 * sw * (0.25 + 0.75 * moonUp));
    const amb = add3(add3(scale3(mix3(hor, zen, 0.45), 0.9), scale3(moonCol, 0.06)), scale3(sunCol, 0.1));
    const haze = add3(scale3(hor, 0.92), scale3(warm, 0.05));

    // ── air / water: near-still glass; pause = no air at all ──
    const wind = clamp(fr.idle * 0.3 + fr.run * 0.5 + fr.finish * 0.4, 0, 1) * (1 - 0.85 * fr.pause);
    const swell = 0.35 + 0.65 * (1 - fr.pause);
    this.waterT += fr.dt * (0.2 + 0.8 * wind) * (fr.reduced ? 0.3 : 1);
    if (this.waterT > 1e4) this.waterT -= 1e4;
    this.clock = (this.clock + fr.dt) % (BREATH_PERIOD * 1000);
    const breath = 1 + (fr.reduced ? 0.025 : 0.05) * Math.sin((this.clock / BREATH_PERIOD) * Math.PI * 2);

    // ── stars: gone by the blue hour (the key art holds none), full at night ──
    const starVis = 1 - smoothstep(0.12, 0.4, dawn);
    const milky = (1 - smoothstep(0.08, 0.26, dawn)) * (1 - 0.5 * moonUp * sw);
    const starRefl = 1 - smoothstep(0.05, 0.45, wind);

    S.uZen.value.set(...zen);
    S.uHor.value.set(...hor);
    S.uWarm.value.set(...warm);
    S.uSunDir.value.set(...sun);
    S.uSunCol.value.set(...sunCol);
    S.uMoonDir.value.set(...moon);
    S.uMoonCol.value.set(...moonCol);
    S.uAmb.value.set(...amb);
    S.uHaze.value.set(...haze);
    S.uStar.value.set(starVis, milky, fr.flow * ROT_PER_SEC, starRefl);
    S.uCloud.value.set(fr.flow * 0.0009, 0, 0);
    S.uBreath.value = breath;
    this.uWater.value.set(this.waterT, wind, swell, 0.0012 + 0.003 * wind);
    // first light: from above the apex down to the waterline as the sun clears
    this.uLitY.value = lerp(OBELISK_H * 1.08, -2, smoothstep(-2.8, 1.0, el));

    // ── camera: pitch 0, gentle parallax ──
    const cam = this.camera;
    cam.position.set(fr.px * 0.6, C.camH - fr.py * 0.12, 0);
    cam.updateMatrixWorld();
    this.sky.position.copy(cam.position);
    this.water.position.set(cam.position.x, 0, cam.position.z);

    const r = this.renderer;
    r.setRenderTarget(this.rt);
    r.setClearColor(0x000000, 0);
    r.render(this.mirrorScene, cam);
    r.setRenderTarget(null);
    r.setClearColor(0x05070b, 1);
    r.render(this.scene, cam);
  }

  dispose(): void {
    this.canvas.removeEventListener('webglcontextlost', this.onLost);
    this.canvas.removeEventListener('webglcontextrestored', this.onRestored);
    for (const d of this.disposables) d.dispose();
    this.renderer.dispose();
  }
}

export function createSeaScene(canvas: HTMLCanvasElement, opts: SceneCreateOptions): FocusRenderer | null {
  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      depth: true,
      stencil: false,
      premultipliedAlpha: true,
      preserveDrawingBuffer: false,
      powerPreference: opts.eco ? 'low-power' : 'high-performance',
    });
  } catch (err) {
    console.warn('[focus] WebGL unavailable', err);
    return null;
  }
  return new SeaRenderer(canvas, renderer, opts.eco);
}

/** CSS stand-in (first paint / no WebGL): the blue-hour key art in gradients. */
export const SEA_BACKDROP =
  'linear-gradient(180deg, #111922 0%, #1c2632 36%, #3b4755 56.5%, #9a917a 59.85%, #384350 60.15%, #1b232e 78%, #0c1118 100%)';
