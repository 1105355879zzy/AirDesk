import { memo, useCallback, useLayoutEffect, useMemo, useRef } from 'react';
import { useSceneMotion, type MotionSurface } from '../hooks/useSceneMotion';
import type { WeatherCondition } from '../types/airdesk';
import { coastVertex, landscapeTextures, program } from './clockMotion';
import { lunarPhase } from './lunarPhase';
import mountains from '../assets/clock/sound.webp';
import cirrus from '../assets/clock/cirrus.webp';
import surface from '../assets/clock/surface.webp';

// A civil-time dial, not an estimate of sunrise at the user's location.
// Overcast, valley haze, surface wind, snow. Missing readings use a quiet sky.
const skies: Record<WeatherCondition, number[]> = {
  clear: [.05, .05, .18, 0],
  partly_cloudy: [.38, .13, .34, 0],
  cloudy: [.74, .31, .44, 0],
  rain: [.86, .44, .76, 0],
  storm: [1, .39, 1, 0],
  fog: [.58, .98, .04, 0],
  snow: [.66, .56, .16, 1],
};

function skyAt(now: Date, weather?: WeatherCondition) {
  const { fraction, waxing } = lunarPhase(+now);
  const hour = now.getHours() + now.getMinutes() / 60;
  return { hour, phase: waxing ? fraction : -fraction, sky: weather ? skies[weather] : [.16, .1, .2, 0] };
}

type HorizonView = { target: ReturnType<typeof skyAt>; refresh?: () => void };

export default memo(function Horizon({ now, weather }: { now: Date; weather?: WeatherCondition }) {
  const target = useMemo(() => skyAt(now, weather), [now, weather]);
  const view = useRef<HorizonView>({ target });
  const paint = useCallback((canvas: HTMLCanvasElement, refresh: () => void) =>
    lake(canvas, refresh, view.current), []);
  const ref = useSceneMotion(paint);
  useLayoutEffect(() => {
    view.current.target = target;
    view.current.refresh?.();
  }, [target]);
  return (
    <div className="ad-clock-sky pointer-events-none absolute inset-0" aria-hidden>
      <div className="ad-clock-horizon" />
      <canvas ref={ref} className="absolute inset-0 h-full w-full" />
    </div>
  );
});

const fragment = `
precision highp float;
varying vec2 uv;
uniform vec4 frame, air;
uniform sampler2D hills, wind, clouds;
uniform float phase, flow;
const float pi = 3.14159265;
const float line = .72;
float bell(float x) { return exp(-x*x); }

void main() {
  float hour = frame.w, aspect = frame.y/frame.z;
  bool portrait = aspect <= 1.;
  float cx = portrait ? .5 : .705;
  float span = portrait ? min(.208,aspect*.32) : min(.316,aspect*.184);
  float course = mod(hour + 6.,12.) * pi/12.;
  float noon = cos((hour-12.)*pi/12.);
  float day = smoothstep(-.13,.15,noon);
  float ember = bell(noon*2.85);
  float dusk = smoothstep(10.,16.,hour);
  float t = frame.x;
  float cover = air.x, fog = air.y, gust = air.z, snow = air.w;
  float sun = step(0.,noon);
  vec2 body = span*vec2(-cos(course),-sin(course));
  vec2 p = vec2((uv.x-cx)*aspect, uv.y-line);
  float dx = p.x-body.x;
  float depth = abs(p.y);
  vec2 q = vec2(p.x,-depth);
  float radius = (.114+.03*ember)*span;
  float px = 1./frame.z;
  float width = length(q-body);
  float sourceX = cx+body.x/aspect;
  float coastX = portrait ? .637+(sourceX-.5)*.69 : sourceX;
  float occulted = texture2D(hills,vec2(coastX,.5+(body.y-radius*.48)/.56)).a;
  float shine = smoothstep(.0,.12,-body.y/span);
  float direct = (1.-smoothstep(.36,.99,cover)*.94)*(1.-.64*fog);
  float moonlight = sqrt(abs(phase));
  vec3 light = mix(vec3(.79,.90,1.),vec3(1.,.974,.81),sun);
  light = mix(light,vec3(1.,.91,.71),ember*.94);
  float energy = mix(.24+.76*moonlight,1.,sun)*shine;
  float altitude = smoothstep(.0,.75,depth);
  vec3 zenith = mix(vec3(.017,.042,.089), vec3(.052,.187,.29), day);
  vec3 rim = mix(vec3(.228,.377,.515),vec3(.745,.868,.84),day);
  vec3 duskTint = mix(vec3(.99,.671,.563),vec3(1.,.515,.255),dusk);
  rim = mix(rim, duskTint, ember);
  zenith = mix(zenith,vec3(.102,.098,.198),ember);
  vec3 grey = vec3(.37,.483,.554)*(.52+.58*day);
  rim = mix(rim,grey,cover*.88)+snow*vec3(.17,.16,.15);
  zenith = mix(zenith,grey*.40,cover*.7);
  vec3 sky = mix(rim,zenith,sqrt(altitude));
  float aureole = energy * (1.-.91*cover);
  sky += light*aureole*(.17*bell(width/(span*.67))+.11*bell(width/(radius*1.8)));
  sky += vec3(.22,.094,.032)*ember*bell(depth/.17)*(1.-cover);

  // Shared wind coordinates for the sky and its mirror. The higher layer
  // moves more slowly; the low bank thins along its sunward edge.
  vec2 path = q*vec2(.56,2.35);
  vec2 vapor = texture2D(clouds,path-vec2(flow,.0)).rg;
  float billow = texture2D(clouds,path*vec2(1.7,2.9)-vec2(flow*2.2,.05)+vapor*.095).g;
  float density = .64*vapor.r+.36*billow;
  float low = smoothstep(.012,.092,depth)*(1.-smoothstep(.195,.60,depth));
  float bank = smoothstep(.707-.35*cover,.84-.23*cover,density)*low;
  vec3 edge = mix(light,grey*1.46,cover);
  vec3 ink = mix(zenith,grey,.36+.24*day);
  vec3 cloud = mix(edge,ink,smoothstep(.46-.1*cover,.72,density));
  sky += (vapor.g-.5)*(.078+cover*.1)*low;
  if (p.y < 0.) {
    vec2 disk = (p-body)/radius;
    float lit = sun;
    if (width < radius+px) {
      float limb = sqrt(max(.0,1.-disk.y*disk.y))*(1.-2.*abs(phase));
      float wedge = sign(phase)*disk.x-limb;
      lit = max(sun,smoothstep(-px/radius,px/radius,wedge));
      vec3 orb = mix(sky*.89,light,lit*direct);
      sky = mix(sky,orb,shine*(1.-smoothstep(radius-px,radius+px,width)));
    }
    sky = mix(sky,cloud,bank*(.42+.55*cover));

    // The same arc carries the light and the hour notches. Each long
    // division spans three hours; the fine ones mark half hours.
    float r = length(p);
    if (r > span*1.22 && r < span*1.38) {
      float a = atan(p.x,-p.y)*24./pi;
      float u = floor(a+.5);
      float tick = mod(u,6.)==0. ? .076 : mod(u,2.)==0. ? .039 : .016;
      float d = abs(a-u)*r*pi/24.;
      float hatch = (1.-smoothstep(.16*px,1.33*px,d))*smoothstep(1.272,1.282,r/span)*(1.-smoothstep(1.28+tick,1.29+tick,r/span));
      float rule = 1.-smoothstep(.0,1.12*px,abs(r-span*1.25));
      float hand = length(p-1.25*body);
      float bead = shine*(1.-smoothstep(.012*span,.012*span+px,hand));
      sky = mix(sky,light,max(bead,max(hatch*.83,rule*.54)));
    }
  } else {
    sky = mix(sky,cloud,bank*(.28+.42*cover));
  }
  // Only the upper half of the engraving is sampled. Re-project its
  // silhouettes below the shoreline instead of animating a baked highlight.
  float lakeX = portrait ? .637 + (uv.x-.5)*.69 : uv.x;
  vec2 land = vec2(lakeX, .5-depth/.56);
  float trail = .0;
  if (p.y >= 0.) {
    float z = p.y/.28;
    vec2 wave = vec2(.48*p.x,-1.6)/(.46+z);
    vec2 swell = texture2D(wind,wave*.45+vec2(.007,-.019)*t).rg-.5;
    vec2 chop = texture2D(wind,wave*vec2(2.1,2.9)+vec2(-.018,-.046)*t+swell*.03).rg-.5;
    vec2 slope = (swell+chop*(.65+gust))*(.42+1.3*gust);
    land += vec2(.036,.125)*slope*z;
    float glint = smoothstep(.04,.18,slope.x+.4*chop.y);
    float stripe = bell((dx+slope.y*(.19+.37*z))/(radius*(.54+1.1*z)));
    trail = stripe*energy*direct*(1.-smoothstep(.13,.79,occulted))*(.1+1.06*glint)*(1.-.57*z);
    sky = sky*(.78-.46*sqrt(z)+.21*slope.y)+.10*zenith;
    sky += light*(.015+.11*ember)*glint;
  }
  float layer = texture2D(hills,clamp(land,vec2(.001),vec2(.999,.5))).a;
  layer *= smoothstep(.17,.29,layer);
  float veil = fog*bell(depth/.139)*(.65+.45*vapor.g);
  vec3 rock = zenith*.42+snow*vec3(.16,.19,.23);
  vec3 ridge = mix(rim*.88,rock,layer);
  vec3 color = mix(sky,ridge,layer);
  color += light*trail*(1.-layer);
  color = mix(color,rim*.86,veil*.87);
  if (p.y > .0) color *= 1.-.35*p.y/.28;
  float shade = portrait ? smoothstep(.20,.58,uv.y) : smoothstep(.12,.65,uv.x);
  color *= .53+.47*shade;
  gl_FragColor = vec4(color,1.);
}
`;

function lake(canvas: HTMLCanvasElement, refresh: () => void, view: HorizonView): MotionSurface | null {
  const pass = program(canvas, coastVertex, fragment, new Float32Array([-1,-1,3,-1,-1,3]), 2);
  if (!pass) return null;
  const { gl, handle } = pass;
  const textures = landscapeTextures(gl, refresh);
  const paint = [textures.upload(mountains), textures.upload(surface, true), textures.upload(cirrus, true)];
  const air = gl.getUniformLocation(handle, 'air');
  const phase = gl.getUniformLocation(handle, 'phase');
  const motion = gl.getUniformLocation(handle, 'flow');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  ['hills', 'wind', 'clouds'].forEach((name, i) => gl.uniform1i(gl.getUniformLocation(handle, name), i));
  let last = 0, flow = 0, hour = view.target.hour;
  const weather = new Float32Array(view.target.sky);
  view.refresh = refresh;
  return {
    draw(t) {
      if (!textures.ready()) return;
      const state = view.target;
      const snap = !canvas.dataset.live || reduced.matches;
      const dt = Math.max(0, t - last);
      last = t;
      const delta = (state.hour - hour + 36) % 24 - 12;
      // A suspended device can return hours later. Don't fast-forward the sky.
      hour = snap || Math.abs(delta) > .05 ? state.hour : (hour + delta * (1 - Math.exp(-dt * 1.8)) + 24) % 24;
      const blend = snap ? 1 : 1 - Math.exp(-dt * .62);
      for (let i = 0; i < weather.length; i++) weather[i] += (state.sky[i] - weather[i]) * blend;
      paint.forEach((texture, i) => {
        gl.activeTexture(gl.TEXTURE0 + i);
        gl.bindTexture(gl.TEXTURE_2D, texture);
      });
      gl.uniform4fv(air, weather);
      flow += dt * (.002 + .005 * weather[2]);
      gl.uniform1f(motion, flow);
      gl.uniform1f(phase, state.phase);
      pass.paint(gl.TRIANGLES, t, hour);
    },
    dispose() {
      view.refresh = undefined;
      textures.dispose();
      pass.dispose();
    },
  };
}
