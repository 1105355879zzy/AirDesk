import { coastVertex, landscapeTextures, program } from '../clockMotion';
import type { MotionSurface } from '../../hooks/useSceneMotion';
import ridge from '../../assets/space/rift.webp';
import cirrus from '../../assets/clock/cirrus.webp';

// The blue channel of the original night painting separates distant sky,
// successive ranges and the unlit figure on the summit.
const morning = `
precision highp float;
varying vec2 uv;
uniform vec4 frame;
uniform sampler2D valley, mist;
uniform float crop;
void main() {
  vec2 p = vec2(.5+(uv.x-.5)*crop,uv.y);
  vec3 night = texture2D(valley,p).rgb;
  float t = frame.x;
  float v = frame.w;
  float distanceInk = night.b;
  float far = smoothstep(.08,.53,distanceInk);
  float sky = smoothstep(.41,.73,distanceInk);
  vec2 at = vec2((p.x-.5)*2.88,p.y);
  vec2 dawn = vec2(mix(-.68,.07,v),.69-.18*v);
  vec2 d = at-dawn;
  float disk = length(d);
  float slope = smoothstep(.0,.98,v);
  vec2 wind = vec2(.46*at.x- .008*t,2.6*at.y);
  vec2 cloud = texture2D(mist,wind).rg;
  float bank = texture2D(mist,wind*vec2(1.2,2.7)+cloud*.16-vec2(.006*t,.0)).r;
  float haze = smoothstep(.33,.74,.68*cloud.y+.32*bank);
  float lift = exp(-dot(d*vec2(1.35,3.),d*vec2(1.35,3.)));
  float mistLight = lift*(.6+.48*haze);
  vec3 blue = night*vec3(.81,1.07,1.)+vec3(.04,.28,.24)*mistLight*far;
  vec3 stone = vec3(.73,.455,.57)*distanceInk;
  vec3 horizon = mix(vec3(.85,.38,.29),vec3(1.,.82,.52),lift);
  vec3 sunrise = mix(stone,horizon*distanceInk,sky);
  sunrise += vec3(.31,.122,.052)*mistLight*far;
  sunrise += vec3(.14,.08,.21)*distanceInk*(1.-sky);
  vec3 color = mix(blue,sunrise,slope);
  color += vec3(.13,.12,.16)*haze*far*(1.-sky);
  float core = 1.-smoothstep(.047,.047+1.6/frame.z,disk);
  color = mix(color,vec3(1.,.972,.808),core*sky*slope);
  gl_FragColor = vec4(color,1.);
}`;

export function orbitDawn(canvas: HTMLCanvasElement, refresh: () => void): MotionSurface | null {
  const pass = program(canvas, coastVertex, morning, new Float32Array([-1,-1,3,-1,-1,3]), 2);
  if (!pass) return null;
  const { gl, handle } = pass;
  const textures = landscapeTextures(gl, refresh);
  const mountains = textures.upload(ridge);
  const weather = textures.upload(cirrus, true);
  gl.uniform1i(gl.getUniformLocation(handle, 'valley'), 0);
  gl.uniform1i(gl.getUniformLocation(handle, 'mist'), 1);
  const crop = gl.getUniformLocation(handle, 'crop');
  return {
    layout() {
      const aspect = canvas.clientWidth / canvas.clientHeight;
      // Match the portrait crop of the still, including the summit figure.
      gl.uniform1f(crop, matchMedia('(orientation: portrait)').matches ? aspect / 2.88 : 1);
    },
    draw(time, progress) {
      if (!textures.ready()) return;
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, mountains);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, weather);
      pass.paint(gl.TRIANGLES, time, progress);
    },
    dispose() {
      textures.dispose();
      pass.dispose();
    },
  };
}
