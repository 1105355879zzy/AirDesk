import type { MotionSurface } from '../hooks/useSceneMotion';
import { rng } from './focus/eclipse/util';
import maria from '../assets/clock/maria.webp';
import shoreL from '../assets/clock/lunar-l.webp';
import shoreP from '../assets/clock/lunar-p.webp';
import surface from '../assets/clock/surface.webp';
import zonal from '../assets/space/zonal.webp';

// Draw straight into the display buffer. A failed link leaves the illustrated
// clock in place, including its hands and interactive areas.
function displayContext(canvas: HTMLCanvasElement, premultipliedAlpha = false) {
  return canvas.getContext('webgl', {
    depth: false, stencil: false, antialias: false, premultipliedAlpha,
  });
}

function prepare(gl: WebGLRenderingContext, vertex: string, fragment: string, data: Float32Array, size: number) {
  const canvas = gl.canvas as HTMLCanvasElement;
  const pass = gl.createProgram()!;
  for (const [type, code] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, code);
    gl.compileShader(shader);
    gl.attachShader(pass, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(pass);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
  let attr = -1, frame: WebGLUniformLocation | null = null;
  return {
    gl, handle: pass,
    finish() {
      if (!gl.getProgramParameter(pass, gl.LINK_STATUS)) {
        console.warn('Clock scene unavailable', gl.getProgramInfoLog(pass));
        return false;
      }
      gl.useProgram(pass);
      attr = gl.getAttribLocation(pass, 'a');
      frame = gl.getUniformLocation(pass, 'frame');
      return true;
    },
    paint(mode: number, t: number, signal: number) {
      gl.useProgram(pass);
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.enableVertexAttribArray(attr);
      gl.vertexAttribPointer(attr, size, gl.FLOAT, false, 0, 0);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform4f(frame, t, canvas.width, canvas.height, signal);
      gl.drawArrays(mode, 0, data.length / size);
      if (!canvas.dataset.live) canvas.dataset.live = 'true';
    },
    dispose() {
      gl.deleteBuffer(buffer);
      gl.deleteProgram(pass);
    },
  };
}

export function program(canvas: HTMLCanvasElement, vertex: string, fragment: string, data: Float32Array, size: number) {
  const gl = displayContext(canvas);
  if (!gl) return null;
  const pass = prepare(gl, vertex, fragment, data, size);
  if (pass.finish()) return pass;
  pass.dispose();
  return null;
}

// Coordinates on the ring plane are in units of half the clock diameter.
// The globe occludes the far side, but never punches a shadow through the
// luminous rings. Belt and grains share the same perspective and depth cues.
const system = `
uniform vec4 frame;
const float radius = .303;
const float eye = 4.8;
const vec3 sun = vec3(-.79,-.50,-.355);
mat2 roll() {
  float bank = -.305 + .041*sin(.092*frame.x) - .16*(frame.w-.32);
  return mat2(cos(bank),sin(bank),-sin(bank),cos(bank));
}
vec3 orbit(vec2 plane, float h) {
  float tilt = frame.w;
  float side = sqrt(1.-tilt*tilt);
  return vec3(plane.x,plane.y*tilt+h*side,plane.y*side-h*tilt);
}
float division(float r) {
  return smoothstep(.006,.021,abs(r-.617));
}
`;
const globeVertex = `
attribute vec2 a;
varying vec2 position;
void main() {
  position = a*.60;
  gl_Position = vec4(position.x,-position.y,0.,1.5);
}`;
const globeFragment = `
precision highp float;
varying vec2 position;
uniform sampler2D atmosphere;
${system}
void main() {
  vec2 p = position * roll();
  float d = length(p) / radius;
  float px = 3. / (radius*frame.y);
  float glare = max(0.,dot(p/max(length(p),.001),sun.xy));
  vec3 rim = mix(vec3(.27,.47,.69),vec3(1.,.84,.59),glare*glare);
  float haze = max(0.,d-1.);
  vec3 color = rim*(.08+.86*pow(glare,5.))*(.49*exp(-haze*34.)+.22*exp(-haze*6.));
  if (d < 1.+px) {
    vec3 n = normalize(vec3(p/radius,sqrt(max(0.,1.-d*d))));
    float tilt = frame.w, side = sqrt(1.-tilt*tilt);
    vec3 pole = vec3(0.,-side,tilt);
    vec3 front = vec3(0.,tilt,side);
    float lat = dot(n,pole);
    float u = atan(n.x,dot(n,front))*.159155 + .45 + frame.x*.008;
    u += .028 * sin(lat*12.+frame.x*.11) + .034 * lat * sin(frame.x*.17);
    float ink = texture2D(atmosphere,vec2(u,.5-lat*.49)).r;
    float light = dot(n,sun);
    vec3 night = vec3(.008,.023,.052) + vec3(.028,.072,.12)*ink;
    vec3 cloud = mix(vec3(.19,.31,.42),vec3(.95,.83,.67),smoothstep(.11,.96,ink));
    float diffuse = .5*(light+sqrt(light*light+.024));
    vec3 body = night + cloud*sqrt(diffuse)*smoothstep(-.65,.06,light);
    body += vec3(.095,.13,.18)*(1.-smoothstep(.02,.34,abs(lat)))*(.45+ink);
    body += rim*(.19+.84*glare)*pow(1.-n.z,3.);
    body += vec3(.05,.13,.22)*exp(-6.*light*light)*(.56+ink*.65);
    color = mix(body,color,smoothstep(1.-px,1.+px,d));
  }
  float opacity = max(1.-smoothstep(1.-px,1.+px,d), max(color.r,max(color.g,color.b)));
  gl_FragColor = vec4(color,opacity);
}`;

// A translucent cross section beneath the grains. Interpolate position on
// the orbital plane, so the gaps narrow in perspective without screen masks.
const beltVertex = `
attribute vec2 a;
${system}
varying vec3 world;
void main() {
  world = orbit(a,0.);
  vec2 p = roll()*world.xy;
  gl_Position = vec4(p.x,-p.y,0.,1.5*(1.-world.z/eye));
}`;
const beltFragment = `
precision highp float;
varying vec3 world;
${system}
void main() {
  float r = length(world);
  float rim = length(world.xy)*eye/(eye-world.z);
  float open = world.z > 0. ? 1. : smoothstep(radius-.003,radius+.003,rim);
  float inner = smoothstep(.413,.491,r)*(1.-smoothstep(.535,.615,r));
  float outer = smoothstep(.61,.647,r)*(1.-smoothstep(.695,.875,r));
  float edge = 1.-smoothstep(.001,.005,abs(r-.57));
  float grain = .86+.08*sin(r*256.)+.06*sin(r*327.);
  vec3 color = vec3(.22,.164,.103)*(inner+.63*edge)+vec3(.072,.126,.187)*outer;
  float light = 1.06*(1.+.38*world.z);
  color *= light*division(r)*grain*open;
  gl_FragColor = vec4(color,max(color.r,max(color.g,color.b)));
}`;

const orbits = `
attribute vec4 a;
${system}
varying mediump vec3 flux;
void main() {
  float t = frame.x;
  float r = a.x;
  float d = abs(a.w)*frame.y/900.;
  float power = a.z;
  vec2 p;
  vec3 color;
  if (a.w > 0.) {
    float angle = a.y + t*(.057+.036/(r+.05));
    float tilt = frame.w;
    float h = .0032*sin(angle*3.+r*74.)+.006*sin(angle*2.+r*8.);
    vec2 plane = r*vec2(cos(angle),sin(angle));
    vec3 point = orbit(plane,h);
    float z = point.z;
    float scale = eye/(eye-z);
    p = roll()*point.xy*scale;
    if (z < 0.) power *= smoothstep(radius-.003,radius+.003,length(p));
    float gold = 1.-smoothstep(.49,.75,r);
    color = mix(vec3(.61,.8,.97),vec3(1.,.78,.51),gold);
    power *= 1.095*(.95+.31*z)*clamp(sqrt(tilt/.31),.48,1.28)*(.12+.88*division(r));
    d *= scale;
  } else {
    float angle = a.y+.012*t;
    p = r*vec2(cos(angle),sin(angle));
    power *= smoothstep(radius,radius+.012,r);
    color = vec3(.71,.83,1.);
  }
  gl_Position = vec4(p.x/1.5,-p.y/1.5,0.,1.);
  gl_PointSize = max(d,1.8);
  flux = color*power*min(1.,d/gl_PointSize);
}`;
const grain = `
precision mediump float;
varying mediump vec3 flux;
void main() {
  vec2 uv = gl_PointCoord*2.-1.;
  float v = max(0.,1.-dot(uv,uv));
  vec3 color = flux*v*v;
  gl_FragColor = vec4(color,max(color.r,max(color.g,color.b)));
}`;
export interface GalaxyView {
  offset: number;
  refresh?: () => void;
}

export function galaxy(canvas: HTMLCanvasElement, invalidate: () => void, view: GalaxyView): MotionSurface | null {
  const gl = displayContext(canvas, true);
  if (!gl) return null;
  const parallel = gl.getExtension('KHR_parallel_shader_compile');
  const globe = prepare(gl, globeVertex, globeFragment, new Float32Array([
    -1,-1, 1,-1, -1,1, -1,1, 1,-1, 1,1,
  ]), 2);
  const random = rng(271828);
  const normal = () => random() + random() + random() - 1.5;
  const stars: number[] = [];
  const turn = Math.PI * 2;
  // Groups of fine arcs keep their spacing while moving at different speeds.
  for (let i = 0; i < 105; i++) {
    const r = .434 + random() ** 1.55 * .60;
    const head = random() * turn;
    const count = Math.floor(42 + 510 * random() ** 2);
    const power = (.13 + .32 * random()) * (1.26 - r);
    for (let j = 0; j < count; j++) {
      stars.push(r, head + .003 * j / r, power * Math.sin(Math.PI * j / count), 1.27);
    }
  }
  for (let i = 0; i < 22600; i++) {
    const band = i % 7;
    const r = band < 3 ? .515 + normal() * .071 : band < 5 ? .716 + normal() * .119 : .397 + .77 * random();
    const angle = random() * turn;
    const power = (.62 + .31 * Math.cos(2 * angle - 5 * r)) * Math.min(1, (1.2 - r) * 2.2);
    if (i < 1380) stars.push(r, angle, .022 * power, 10 + 34 * random());
    else stars.push(r, angle, power * (.11 + 1.29 * random() ** 4), .98 + 2.35 * random() ** 4);
  }
  for (let i = 0; i < 2600; i++) {
    const r = Math.sqrt(.082 + random() * 2.04);
    stars.push(r, turn * random(), (.21 + random() ** 6) * (1.47 - r), -1.35 - random() ** 5 * 2.4);
  }
  const pass = prepare(gl, orbits, grain, Float32Array.from(stars), 4);
  const strip: number[] = [];
  for (let i = 0; i <= 160; i++) {
    const a = turn * i / 160;
    for (const r of [.41, .88]) strip.push(Math.cos(a) * r, Math.sin(a) * r);
  }
  const belt = prepare(gl, beltVertex, beltFragment, Float32Array.from(strip), 2);
  const passes = [globe, belt, pass];
  const texture = gl.createTexture();
  const clouds = new Image();
  let ready = false, pending = 0;
  // Submit all passes first. A synchronous link-status query after each
  // shader can stall the first touch long enough to miss a second gesture.
  const finish = () => {
    if (gl.isContextLost()) return;
    if (parallel && passes.some(p => !gl.getProgramParameter(p.handle, parallel.COMPLETION_STATUS_KHR))) {
      pending = requestAnimationFrame(finish);
      return;
    }
    if (!passes.every(p => p.finish())) return;
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, clouds);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.generateMipmap(gl.TEXTURE_2D);
    ready = true;
    invalidate();
  };
  clouds.onload = () => { pending = requestAnimationFrame(finish); };
  clouds.src = zonal;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  view.refresh = () => { if (reduced.matches) invalidate(); };
  let offset = 0, last = 0;
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE);
  gl.clearColor(0, 0, 0, 0);
  return {
    draw(t) {
      if (!ready) return;
      offset += (view.offset - offset) * (reduced.matches ? 1 : 1 - Math.exp(-(t-last) * (view.offset ? 18 : 3.2)));
      last = t;
      const tilt = .31 + .058 * Math.sin(.119 * t) + offset;
      gl.clear(gl.COLOR_BUFFER_BIT);
      globe.paint(gl.TRIANGLES, t, tilt);
      belt.paint(gl.TRIANGLE_STRIP, t, tilt);
      pass.paint(gl.POINTS, t, tilt);
    },
    dispose() {
      view.refresh = undefined;
      cancelAnimationFrame(pending);
      clouds.onload = null;
      gl.deleteTexture(texture);
      passes.forEach(p => p.dispose());
    },
  };
}

export const coastVertex = `
attribute vec2 a;
varying vec2 uv;
void main() {
  gl_Position = vec4(a,0.,1.);
  uv = vec2(.5+.5*a.x, .5-.5*a.y);
}`;

// One camera for the cloud field, the lunar disc and its reflection. Shore
// pixels are anchored; only the painted sky moves through the wind field.
const coastFragment = `
precision highp float;
varying vec2 uv;
uniform sampler2D field, painting, maria;
uniform vec4 frame;
uniform vec3 moon;
uniform float horizon;
float bell(float x) { return exp(-x*x); }
vec3 heavens(vec2 p, float t, float aspect, float phase) {
  vec2 relative = vec2((p.x-moon.x)*aspect,p.y-moon.y);
  vec2 z = relative/moon.z;
  float r = length(z);
  float lit = 0.;
  vec3 lunar = vec3(0.);
  if (r < 1.02) {
    vec2 disk = mat2(.95106,.30902,-.30902,.95106)*z;
    float terminator = sqrt(max(0.,1.-disk.y*disk.y))*(1.-2.*abs(frame.w));
    float edge = 1.25 / (moon.z * frame.z);
    lit = (1.-smoothstep(1.-edge,1.+edge,r))*smoothstep(-edge,edge,sign(frame.w)*disk.x-terminator);
    lunar = texture2D(maria,disk*.5+.5).rgb;
  }
  // Each parcel moves towards the coast. Two offset samples exchange
  // continuously so the original brushwork can flow without a visible reset.
  float u = fract(t/24.);
  float v = fract(u+.5);
  vec2 shear = vec2(p.x*aspect,p.y*3.4);
  float eddy = texture2D(field,shear*.42-vec2(t*.003,0.)).b-.5;
  float drag = smoothstep(.24,.57,p.y/horizon)*(1.-smoothstep(.73,.86,p.y/horizon));
  vec2 wind = vec2((.066+eddy*.018)/aspect, .003*eddy)*drag;
  wind *= smoothstep(.0,.14,min(p.x,1.-p.x));
  vec3 a = texture2D(painting,p-wind*(u-.5)).rgb;
  vec3 b = texture2D(painting,p-wind*(v-.5)).rgb;
  vec3 sky = mix(b,a,smoothstep(.0,.5,min(u,1.-u)));
  float vapor = smoothstep(.32,.51,sky.g);
  float mist = clamp(.88-.35*vapor-.06*z.y,.38,.94);
  sky += vec3(.16,.18,.21)*phase*(bell(r/2.6)*.48+.35*bell((r-.8)/.65));
  return mix(sky, lunar*.87+vec3(.14,.165,.185),lit*mist);
}
void main() {
  float t = frame.x;
  float aspect = frame.y/frame.z;
  float y = (uv.y-horizon)/(1.-horizon);
  float phase = sqrt(abs(frame.w));
  if (y < 0.) {
    gl_FragColor = vec4(heavens(uv,t,aspect,phase),1.);
    return;
  }
  float dx = (uv.x-moon.x)*aspect/(1.-horizon);
  // Mirror the actual sky down to the shoreline. The reflection is almost
  // still in the distance and breaks into narrow facets nearer the viewer.
  vec2 sea = vec2(dx*.27,-1.62)/(y+.51);
  vec2 swell = texture2D(field,sea*.34-vec2(.006,.021)*t).rg-.5;
  vec2 ripple = texture2D(field,sea+vec2(.008,-.052)*t+swell*.018).rg-.5;
  vec2 chop = texture2D(field,sea*vec2(2.8,2.1)-vec2(.023,.088)*t).rg-.5;
  vec2 slope = swell*.64+ripple+chop*.74;
  float crest = smoothstep(.12,.20,slope.x);
  float depth = y * (1.-horizon);
  vec2 mirror = vec2(uv.x,horizon-depth) + vec2(.09,.8)*slope.yx*depth;
  vec3 reflected = texture2D(painting,clamp(mirror,vec2(.001),vec2(.999,horizon-.002))).rgb;
  vec3 water = vec3(.015,.045,.095);
  water += reflected*(.64-.48*sqrt(y)+(.09+.19*y)*slope.x);
  float path = bell((dx+slope.y*(.16+.34*y))/(.088+.22*y));
  float silver = crest*smoothstep(.03,.19,ripple.x+.66*chop.y);
  water += vec3(.74,.86,1.)*phase*(.078+.85*silver)*path*(1.-.46*y);
  gl_FragColor = vec4(water,1.);
}`;

export function landscapeTextures(gl: WebGLRenderingContext, invalidate: () => void) {
  const textures: WebGLTexture[] = [];
  const images: HTMLImageElement[] = [];
  let loaded = 0;
  function upload(url: string, tile = false) {
    const texture = gl.createTexture()!;
    textures.push(texture);
    const image = new Image();
    images.push(image);
    image.onload = () => {
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
      if (tile) {
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
        gl.generateMipmap(gl.TEXTURE_2D);
      } else {
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      }
      if (++loaded === textures.length) invalidate();
    };
    image.src = url;
    return texture;
  }
  return {
    upload,
    ready: () => loaded === textures.length,
    dispose() {
      for (const image of images) image.onload = null;
      for (const texture of textures) gl.deleteTexture(texture);
    },
  };
}

export function moonWater(canvas: HTMLCanvasElement, invalidate: () => void): MotionSurface | null {
  const pass = program(canvas, coastVertex, coastFragment, new Float32Array([-1,-1,3,-1,-1,3]), 2);
  if (!pass) return null;
  const { gl } = pass;
  const textures = landscapeTextures(gl, invalidate);
  const { upload } = textures;
  const waves = upload(surface, true), moon = upload(maria);
  const wide = [waves, moon, upload(shoreL)];
  const tall = [waves, moon, upload(shoreP)];
  ['field', 'maria', 'painting'].forEach((key, i) => {
    gl.uniform1i(gl.getUniformLocation(pass.handle, key), i);
  });
  const globe = gl.getUniformLocation(pass.handle, 'moon');
  const line = gl.getUniformLocation(pass.handle, 'horizon');
  const coast = canvas.parentElement!;
  const track = coast.querySelector<HTMLElement>('.ad-moon-track')!;
  const player = coast.closest('.ad-clock')?.querySelector('.ad-clock-playing');
  const position = new MutationObserver(invalidate);
  if (player) position.observe(player, { attributeFilter: ['inert'] });
  return {
    layout() {
      const style = getComputedStyle(coast);
      const percent = (key: string) => parseFloat(style.getPropertyValue(key)) / 100;
      gl.uniform3f(globe, percent('--moon-x'), percent('--moon-y'),
        track.offsetWidth / (2 * canvas.clientHeight));
      gl.uniform1f(line, 1 - percent('--water'));
    },
    draw(t, fraction) {
      if (!textures.ready()) return;
      const scene = canvas.height >= canvas.width ? tall : wide;
      scene.forEach((texture, i) => {
        gl.activeTexture(gl.TEXTURE0 + i);
        gl.bindTexture(gl.TEXTURE_2D, texture);
      });
      pass.paint(gl.TRIANGLES, t, fraction);
    },
    dispose() {
      position.disconnect();
      textures.dispose();
      pass.dispose();
    },
  };
}
