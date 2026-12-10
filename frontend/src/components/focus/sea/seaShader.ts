/**
 * Scene 1 — 《无尽浅海与孤碑》 GLSL for the Three.js pipeline.
 *
 * Deliberately light (compiles in well under a second on ANGLE/D3D11):
 * no ray marching, no SDFs, no loops beyond a 3-octave fbm. Real geometry does
 * the heavy lifting; shaders only light it.
 *
 * Art direction (vista_1): a Prussian blue-black sky that falls silkily into a
 * cool slate sea line, one razor-thin band of pale gold at the horizon, a sea
 * of near-still dark glass, and a single matte basalt stele split by one sharp
 * vertical ridge into a cool-lit face and a velvet-black face. Static,
 * fine print grain over everything.
 *
 *   SKY    analytic dome: long blue-black gradient, cool airglow off the sea
 *          line (never warm → no purple cast), barely-there horizontal mist
 *          strata, thin breathing gold band, faint pin-sharp stars at night,
 *          sun / moon discs. No cloud bands.
 *   STONE  honed basalt: restrained micro relief, low ambient + a cool
 *          front-left sky key (one face lit, one face in shadow), warm first
 *          light wrapping onto the other face late in the session.
 *   WATER  planar mirror with long, low undulations whose crests run parallel
 *          to the sea line (reflections stay straight and only stretch
 *          vertically), softening as the reflection sinks; one line of soft
 *          light lying on the water at the stone's foot; a faint silver-gold
 *          whisper just under the sea line.
 *
 * Everything is static or advects smoothly — no temporal noise, no flicker.
 */

const COMMON = /* glsl */ `
uniform vec3 uZen;
uniform vec3 uHor;
uniform vec3 uWarm;
uniform vec3 uSunDir;
uniform vec3 uSunCol;
uniform vec3 uMoonDir;
uniform vec3 uMoonCol;
uniform vec3 uAmb;
uniform vec3 uHaze;
uniform vec4 uStar;    // x vis, y milky way, z sky rotation, w reflection weight
uniform vec3 uCloud;   // x mist drift
uniform float uBreath; // ~1 ± a few %, very slow: the sea-line light breathing
uniform float uPixAng; // radians per drawing-buffer pixel
uniform vec2 uRes;     // drawing-buffer size

const vec3 POLE = vec3(-0.8192, 0.5736, 0.0);
const vec3 MW_N = vec3(-0.630, -0.678, -0.378);
const vec3 MW_B1 = vec3(0.514, 0.0, -0.857);
const vec3 MW_B2 = vec3(-0.581, 0.734, -0.348);

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash12(i);
  float b = hash12(i + vec2(1.0, 0.0));
  float c = hash12(i + vec2(0.0, 1.0));
  float d = hash12(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm3(vec2 p) {
  float s = 0.0;
  float a = 0.5;
  for (int i = 0; i < 3; i++) {
    s += a * vnoise(p);
    p = p * 2.03 + vec2(17.1, 9.3);
    a *= 0.5;
  }
  return s / 0.875;
}

vec3 rotAxis(vec3 v, vec3 k, float a) {
  float c = cos(a);
  float s = sin(a);
  return v * c + cross(k, v) * s + k * dot(k, v) * (1.0 - c);
}

float sunAz(vec3 d) {
  vec2 dh = normalize(d.xz + vec2(1e-5, 0.0));
  vec2 sh = normalize(uSunDir.xz + vec2(1e-5, 0.0));
  float az = 0.5 + 0.5 * dot(dh, sh);
  return az * az * az;
}

/* sharp sky gradient (what you see) */
vec3 skyBase(vec3 d) {
  float e = max(d.y, 0.0);
  // long, silky fall from blue-black zenith to cool slate
  vec3 c = mix(uHor, uZen, 1.0 - exp(-e * 4.6));
  // cool airglow lifting off the sea line
  c += uHor * 0.26 * exp(-e * 15.0);
  // barely-there horizontal mist strata (very wide, very soft, drifting)
  float x = d.x / max(-d.z, 0.25);
  float v = fbm3(vec2(x * 0.42 + uCloud.x, e * 10.0 + 3.7));
  float band = smoothstep(0.012, 0.07, e) * (1.0 - smoothstep(0.2, 0.5, e));
  c *= 1.0 + (v - 0.5) * 0.11 * band;
  // the razor-thin pale-gold sea-line band + a faint halo, breathing slowly
  float az3 = sunAz(d);
  float w = exp(-e * 120.0) * 0.85 + exp(-e * 32.0) * 0.09;
  c += uWarm * w * (0.25 + 0.75 * az3) * uBreath;
  return c;
}

/* broad, pre-blurred environment (what the honed stone reflects / is lit by) */
vec3 skyEnv(vec3 d) {
  float e = d.y;
  float eu = max(e, 0.0);
  vec3 c = mix(uHor, uZen, 1.0 - exp(-eu * 3.2));
  float az3 = sunAz(d);
  c += uWarm * 0.12 * exp(-abs(e) * 8.0) * (0.25 + 0.75 * az3);
  // below the horizon: the sea, a darker mirror of the sky
  c = mix(c, uHor * 0.38 + uZen * 0.3 + uAmb * 0.1, smoothstep(0.0, 0.3, -e));
  c += uSunCol * 0.06 * pow(max(dot(d, uSunDir), 0.0), 6.0);
  c += uMoonCol * 0.05 * pow(max(dot(d, uMoonDir), 0.0), 4.0);
  return c;
}

vec3 starLayer(vec2 uv, float face, float scale, float dens, float gain, float seed, float spread) {
  vec2 g = uv * scale;
  vec2 id = floor(g);
  vec2 sd = id + face * 137.13 + seed;
  if (hash12(sd) > dens) return vec3(0.0);
  vec2 pos = id + 0.25 + 0.5 * vec2(hash12(sd + 3.1), hash12(sd + 7.7));
  float ang = length(g - pos) / scale;
  float sig0 = max(uPixAng * 0.8, 0.00025);
  float sig = min(sig0 + spread, 0.2 / scale);
  float m = hash12(sd + 11.3);
  float mag = gain * (0.025 + 0.36 * pow(m, 6.0) + 1.2 * pow(m, 28.0));
  vec3 tint = mix(vec3(0.82, 0.9, 1.08), vec3(1.04, 0.98, 0.88), hash12(sd + 5.9));
  return tint * mag * exp(-ang * ang / (sig * sig)) * (sig0 * sig0) / (sig * sig);
}

vec3 stars(vec3 s, float spread) {
  vec3 a = abs(s);
  vec2 uv;
  float face;
  if (a.x > a.y && a.x > a.z) { uv = s.yz / a.x; face = s.x > 0.0 ? 1.0 : 2.0; }
  else if (a.y > a.z) { uv = s.xz / a.y; face = s.y > 0.0 ? 3.0 : 4.0; }
  else { uv = s.xy / a.z; face = s.z > 0.0 ? 5.0 : 6.0; }
  return starLayer(uv, face, 120.0, 0.05, 0.45, 0.0, spread) +
         starLayer(uv, face, 40.0, 0.07, 0.9, 71.7, spread);
}

float milkyWay(vec3 s) {
  float y = dot(s, MW_N);
  float band = exp(-y * y / 0.03);
  if (band < 0.02) return 0.0;
  float lon = atan(dot(s, MW_B2), dot(s, MW_B1));
  return band * (0.25 + fbm3(vec2(lon * 3.0, y * 10.0)));
}

/* full sky (direction d, angular blur 'spread', star weight) */
vec3 skyColor(vec3 d, float spread, float starW) {
  vec3 c = skyBase(d);
  float e = max(d.y, 0.0);
  float ext = smoothstep(0.02, 0.2, e);
  float sv = uStar.x * starW * ext;
  if (sv > 0.003) {
    vec3 s = rotAxis(d, POLE, -uStar.z);
    c += stars(s, spread) * sv;
    if (uStar.y > 0.003) c += vec3(0.006, 0.0075, 0.012) * milkyWay(s) * uStar.y * ext * starW;
  }
  float aa = uPixAng * 1.5 + spread;
  // sun: restrained glow + disc
  float mu = max(dot(d, uSunDir), 0.0);
  c += uSunCol * (0.028 * pow(mu, 8.0) + 0.13 * pow(mu, 90.0) + 0.55 * pow(mu, 900.0));
  float ds = length(d - uSunDir);
  float rS = 0.0095;
  float disc = 1.0 - smoothstep(rS - aa, rS + aa, ds);
  c += uSunCol * disc * (6.0 - 2.2 * ds / rS) * (rS * rS) / ((rS + spread) * (rS + spread));
  // moon
  float mm = max(dot(d, uMoonDir), 0.0);
  c += uMoonCol * (0.03 * pow(mm, 12.0) + 0.1 * pow(mm, 260.0));
  float dm = length(d - uMoonDir);
  float rM = 0.0082;
  float mdisc = 1.0 - smoothstep(rM - aa, rM + aa, dm);
  float maria = 0.84 + 0.16 * vnoise((d.xy - uMoonDir.xy) * 900.0 + 4.0);
  c += uMoonCol * mdisc * 2.3 * maria * (rM * rM) / ((rM + spread) * (rM + spread));
  return c;
}

/* display transform: soft shoulder, deep vignette, gamma, static print grain */
vec3 displayOut(vec3 c) {
  vec2 fc = gl_FragCoord.xy;
  vec2 q = (fc - 0.5 * uRes) / uRes.y;
  c = c / (1.0 + c * 0.24);
  c *= mix(1.0, 0.72, smoothstep(0.32, 1.15, length(q * vec2(0.78, 1.06))));
  c = pow(max(c, vec3(0.0)), vec3(1.0 / 2.2));
  // matte print grain: fine pixel grain + a softer 2-px tooth, luma only,
  // strongest in the mid-darks, fixed to the screen (never animates)
  float l = dot(c, vec3(0.3, 0.55, 0.15));
  float gr = (hash12(fc) - 0.5) + 0.55 * (hash12(floor(fc * 0.5) + 41.7) - 0.5);
  c += gr * (2.6 / 255.0) * (0.55 + 1.8 * l * (1.0 - l));
  c += (hash12(fc * 1.37 + 19.1) - 0.5) * (0.8 / 255.0);
  return c;
}
`;

/* ───────────────────────────── sky dome ───────────────────────────── */

export const SKY_VERT = /* glsl */ `
varying vec3 vDir;
void main() {
  vDir = position;
  vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_Position = p.xyww;
}
`;

export const SKY_FRAG = /* glsl */ `
${COMMON}
varying vec3 vDir;
void main() {
  vec3 d = normalize(vDir);
  vec3 c = skyColor(d, 0.0, 1.0);
  gl_FragColor = vec4(displayOut(c), 1.0);
}
`;

/* ───────────────────────────── stone ───────────────────────────── */

export const STONE_VERT = /* glsl */ `
varying vec3 vW;
varying vec3 vN;
varying vec3 vL;
varying vec3 vNL;
void main() {
  vL = position;
  vNL = normal;
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  vN = mat3(modelMatrix) * normal;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`;

export const STONE_FRAG = /* glsl */ `
${COMMON}
uniform sampler2D uStone;
uniform float uLitY;
varying vec3 vW;
varying vec3 vN;
varying vec3 vL;
varying vec3 vNL;

// cool, diffuse sky key from the open sky behind the viewer (front-left)
const vec3 KEY_DIR = vec3(-0.6337, 0.2945, 0.7153);

void main() {
  vec3 N = normalize(vN);
  vec3 P = vW;
  vec3 V = normalize(cameraPosition - vW);
  float dist = length(cameraPosition - vW);
#ifdef MIRROR
  // shade the mirrored copy as the original seen from the mirror camera
  N.y = -N.y;
  V.y = -V.y;
  P.y = -P.y;
  // only what stands above the sea is reflected
  if (P.y < 0.0) discard;
#endif

  // honed micro relief: restrained, planar per face (faces are flat)
  vec3 nl = normalize(vNL);
  vec2 tl = normalize(vec2(-nl.z, nl.x) + vec2(1e-4, 0.0));
  vec2 uv = abs(nl.y) > 0.9 ? vL.xz : vec2(dot(vL.xz, tl), vL.y);
  vec4 st = texture2D(uStone, uv * 0.13);
  vec4 st2 = texture2D(uStone, uv * 0.47 + vec2(0.37, 0.11));
  vec2 sl = (st.xy * 2.0 - 1.0) * 0.6 + (st2.xy * 2.0 - 1.0) * 0.4;
  vec3 T = normalize(vec3(-N.z, 0.0, N.x) + vec3(1e-4, 0.0, 0.0));
  vec3 B = normalize(cross(N, T));
  N = normalize(N + (T * sl.x + B * sl.y) * 0.06);

  float mott = st.a * 0.7 + st2.a * 0.3;
  float alb = 0.13 * (0.86 + 0.28 * mott);
  float y = P.y;
  float ao = mix(0.72, 1.0, smoothstep(-0.2, 2.6, y)) * mix(0.9, 1.0, st.b);

  // low ambient sky: the shadow face sinks into velvet black
  vec3 irr = skyEnv(normalize(N + vec3(0.0, 0.42, 0.0))) * 0.4;
  // the key: one face takes the cool sky light, the other falls away →
  // one crisp vertical ridge down the middle of the stone
  float kd = max(dot(N, KEY_DIR), 0.0);
  irr += (uHor * 1.5 + uZen * 0.6 + uMoonCol * 0.05) * kd * mix(1.0, 0.9, smoothstep(4.0, 20.0, y));
  // a breath of light bounced off the sea at the foot
  irr += (uHor * 0.5 + uWarm * 0.08) * exp(-max(y, 0.0) / 1.6) * 0.2;
  vec3 col = alb * irr * ao;

  // first light: warm, wraps onto the other face and slides down from the apex
  vec3 sunL = normalize(vec3(uSunDir.x + 0.75, max(uSunDir.y, 0.0) + 0.22, uSunDir.z + 1.05));
  float lit = smoothstep(uLitY - 2.2, uLitY + 2.2, y);
  col += alb * uSunCol * max(dot(N, sunL), 0.0) * lit * 0.7;
  // moon (stopwatch): silver on the same face
  vec3 moonL = normalize(vec3(uMoonDir.x + 0.75, max(uMoonDir.y, 0.0) + 0.22, uMoonDir.z + 1.05));
  col += alb * uMoonCol * max(dot(N, moonL), 0.0) * 0.5;

  // honed-surface sky reflection (matte: weak)
  vec3 R = reflect(-V, N);
  float cosv = clamp(dot(N, V), 0.0, 1.0);
  float F = 0.04 + 0.96 * pow(1.0 - cosv, 5.0);
  col += skyEnv(R) * F * mix(0.38, 0.62, mott) * ao;
  vec3 H = normalize(sunL + V);
  col += uSunCol * pow(max(dot(N, H), 0.0), 60.0) * 0.18 * lit * F;

  // aerial perspective (light: keep the stone dark and sculpted)
  float fog = 1.0 - exp(-dist * 0.0007);
  col = mix(col, uHaze, 0.015 + 0.8 * fog);

#ifdef MIRROR
  gl_FragColor = vec4(pow(clamp(col, 0.0, 1.0), vec3(1.0 / 2.2)), 1.0);
#else
  gl_FragColor = vec4(displayOut(col), 1.0);
#endif
}
`;

/* ───────────────────────────── water ───────────────────────────── */

export const WATER_VERT = /* glsl */ `
varying vec3 vW;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`;

export const WATER_FRAG = /* glsl */ `
${COMMON}
uniform sampler2D uRipple;
uniform sampler2D uRefl;
uniform vec4 uWater;   // x water clock, y wind, z swell, w contact rings
uniform vec4 uMono;    // obelisk x, z, half width, half depth
uniform vec2 uMonoRot; // cos / sin of yaw
uniform float uF;      // focal length (screen-height units)
varying vec3 vW;

// ripple coordinates stretched along x: crests run parallel to the sea line
const float AX = 0.22;

vec2 slopeAt(vec2 uv) {
  return texture2D(uRipple, uv).xy * 2.0 - 1.0;
}

void main() {
  vec3 toP = vW - cameraPosition;
  float dist = length(toP);
  vec3 V = toP / dist;
  float dy = max(-V.y, 0.004);
  // world size of one pixel on the water along the view direction
  float fw = dist * uPixAng / dy;

  float t = uWater.x;
  float wind = uWater.y;
  float swell = uWater.z;
  vec2 p = vW.xz;
  vec2 pa = vec2(p.x * AX, p.y);

  // near-still glass: long, low undulations, band-limited (mipmapped)
  float l1 = exp(-fw * 0.4);
  float l2 = exp(-fw * 1.1);
  float l3 = exp(-fw * 0.05);
  vec2 s1 = slopeAt(pa * 0.1 + t * vec2(0.003, 0.012));
  vec2 s2 = slopeAt(mat2(0.94, -0.34, 0.34, 0.94) * pa * 0.29 + t * vec2(-0.006, 0.021));
  vec2 s3 = slopeAt(pa * 0.026 + t * vec2(0.001, 0.0045));
  float a1 = 0.002 + 0.013 * wind;
  float a2 = 0.0015 + 0.009 * wind;
  float a3 = 0.007 * swell;
  vec2 g = s1 * a1 * l1 + s2 * a2 * l2 + s3 * a3 * l3;
  g.x *= AX;
  float rough = a1 * (1.0 - l1) + a2 * (1.0 - l2) + a3 * (1.0 - l3) * 0.5;

  // stone footprint (rotated box SDF in the water plane)
  vec2 rel = p - uMono.xy;
  vec2 lp = vec2(rel.x * uMonoRot.x - rel.y * uMonoRot.y, rel.x * uMonoRot.y + rel.y * uMonoRot.x);
  vec2 qd = abs(lp) - uMono.zw;
  float dB = max(length(max(qd, 0.0)) + min(max(qd.x, qd.y), 0.0), 0.0);
  // very slow, very faint rings leaving the stone
  vec2 rdir = normalize(rel + vec2(1e-4, 0.0));
  float ring = sin(dB * 3.2 - t * 1.4) * exp(-dB * 0.22) * uWater.w * l1;
  g += rdir * ring;

  vec3 n = normalize(vec3(-g.x, 1.0, -g.y));

  // reflected direction (flat mirror R0 and rippled R)
  vec3 R = reflect(V, n);
  R.y = abs(R.y);
  vec3 R0 = vec3(V.x, -V.y, V.z);

  // sky: unresolved micro-slope tilts reflections up → crisp, slightly darker sea line
  vec3 dS = normalize(vec3(R.x, R.y + 0.002 + rough * 0.25, R.z));
  float spread = 0.0002 + rough * 0.4 + wind * 0.0012;
  vec3 skyR = skyColor(dS, spread, uStar.w);

  // mirrored stone: straight, dissolving softly as it sinks into the dark sea
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 o = uF * (R.xy / max(-R.z, 0.05) - R0.xy / max(-R0.z, 0.05));
  float kD = clamp((dB + 0.15) / 7.0, 0.0, 1.0);
  vec2 off = vec2(o.x * uRes.y / uRes.x, -o.y) * kD;
  float soft = smoothstep(0.0, 45.0, dB);
  float sv = (0.0006 + rough * 0.2 + wind * 0.003 + 0.0075 * soft) * (0.25 + 0.75 * kD);
  float sh = (0.0004 + 0.0022 * soft) * uRes.y / uRes.x;
  vec4 m = texture2D(uRefl, uv + off) * 0.32
         + (texture2D(uRefl, uv + off + vec2(0.0, sv)) + texture2D(uRefl, uv + off - vec2(0.0, sv))) * 0.22
         + (texture2D(uRefl, uv + off + vec2(sh, 0.0)) + texture2D(uRefl, uv + off - vec2(sh, 0.0))) * 0.12;
  vec3 mLin = pow(max(m.rgb, vec3(0.0)), vec3(2.2));
  vec3 refl = skyR * (1.0 - m.a) + mLin;

  // Fresnel over a dark, shallow sea body
  float cosi = clamp(dot(-V, n), 0.0, 1.0);
  float F = 0.02 + 0.98 * pow(1.0 - cosi, 5.0);
  vec3 body = uAmb * vec3(0.05, 0.085, 0.1);
  float bed = 0.86 + 0.28 * vnoise(p * 0.25 + n.xz * 2.0);
  body *= mix(1.0, bed, exp(-fw * 3.0));
  vec3 col = mix(body, refl, F);

  // sun / moon glitter paths (narrow on calm water)
  float shg = 0.00008 + 0.0008 * wind + rough * rough * 1.5;
  float svg = shg * 25.0 + 0.002;
  vec2 dSun = vec2(R.x / max(-R.z, 0.05) - uSunDir.x / max(-uSunDir.z, 0.05), R.y - uSunDir.y);
  col += uSunCol * 0.45 * exp(-dSun.x * dSun.x / shg - dSun.y * dSun.y / svg);
  vec2 dMoon = vec2(R.x / max(-R.z, 0.05) - uMoonDir.x / max(-uMoonDir.z, 0.05), R.y - uMoonDir.y);
  col += uMoonCol * 0.3 * exp(-dMoon.x * dMoon.x / (shg * 0.8) - dMoon.y * dMoon.y / (svg * 0.8));

  // the water hugging the stone is a touch darker (its shadow / wet shade)
  col *= 1.0 - 0.2 * exp(-dB / 1.4);

  // light lying on the water: one soft line at the stone's foot running right,
  // broken into hair-fine horizontal glints, + a thin contact glow at the base
  vec3 sheenCol = uWarm * 0.55 + uHor * 0.5 + uMoonCol * 0.12;
  float along = rel.x;
  float reach = exp(-max(along, 0.0) / 24.0) * exp(min(along, 0.0) / 4.0) * (0.45 + 0.55 * smoothstep(-2.0, 1.5, along));
  float thin = exp(-rel.y * rel.y / 72.0);
  float brk = 0.5 + 0.5 * vnoise(vec2(p.x * 0.3 + t * 0.03, p.y * 1.4));
  col += sheenCol * reach * thin * brk * 0.42 * uBreath;
  col += sheenCol * 0.14 * exp(-dB / 0.5);

  // a faint silver-gold whisper just under the sea line
  float brk2 = 0.6 + 0.4 * vnoise(vec2(p.x * 0.004, dy * 900.0));
  col += (uWarm * 0.06 + uHor * 0.02) * exp(-dy * 260.0) * brk2 * uBreath;

  // distance haze into the sea line (light: keep the horizon crisp)
  col = mix(col, uHaze, (1.0 - exp(-dist * 0.0011)) * 0.35);

  gl_FragColor = vec4(displayOut(col), 1.0);
}
`;
