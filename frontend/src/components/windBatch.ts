// The whole print, then all its fragments in one pass. A negative tile size
// means still attached: adjacent tiles must meet without translucent seams.
const vertex = `#version 300 es
layout(location=0) in vec2 corner;
layout(location=1) in vec4 tile;
layout(location=2) in vec4 pose;
uniform vec2 viewport;
out vec2 uv;
out vec3 edge;
flat out float opacity;
void main() {
  float size = length(pose.zw);
  vec2 local = (corner - .5) * (tile.z > 0. ? 1. + 1. / size : 1.);
  vec2 p = pose.xy + mat2(pose.z, pose.w, -pose.w, pose.z) * local;
  gl_Position = vec4((2. * p / viewport - 1.) * vec2(1., -1.), 0., 1.);
  uv = tile.xy + (local + .5) * abs(tile.z);
  edge = tile.z > 0. ? vec3(local * size, .5 * (size + 1.)) : vec3(0., 0., 1.);
  opacity = tile.w;
}`;

const fragment = `#version 300 es
precision highp float;
uniform sampler2D cover;
in vec2 uv;
in vec3 edge;
flat in float opacity;
uniform float sheen;
out vec4 color;
void main() {
  vec4 ink = texture(cover, uv);
  ink.rgb = mix(ink.rgb, vec3(ink.a), sheen * (1. - abs(uv.x - uv.y)));
  vec2 coverage = clamp(edge.z - abs(edge.xy), 0., 1.);
  color = ink * (opacity * coverage.x * coverage.y);
}`;

export type WindBatch = ReturnType<typeof finishBatch>;

// The first wind is prepared after the cover appears. Let the browser
// present frames while the driver links the program, as in the night sky.
export function warmWindBatch(canvas: HTMLCanvasElement, ready: (batch: WindBatch | null) => void) {
  const gl = canvas.getContext('webgl2', { depth: false, stencil: false, antialias: false, premultipliedAlpha: true });
  if (!gl || gl.isContextLost()) return ready(null);
  const parallel = gl.getExtension('KHR_parallel_shader_compile');
  const program = gl.createProgram();
  if (!program) return ready(null);
  for (const [type, code] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type);
    if (!shader) { gl.deleteProgram(program); return ready(null); }
    gl.shaderSource(shader, code);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  let frame = requestAnimationFrame(check);
  function check() {
    if (!gl || !program || gl.isContextLost()) return;
    if (parallel && !gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR)) {
      frame = requestAnimationFrame(check);
      return;
    }
    frame = 0;
    if (gl.getProgramParameter(program, gl.LINK_STATUS)) ready(finishBatch(gl, program));
    else {
      gl.deleteProgram(program);
      ready(null);
    }
  }
  return () => {
    if (!frame) return;
    cancelAnimationFrame(frame);
    gl.deleteProgram(program);
  };
}

function finishBatch(gl: WebGL2RenderingContext, program: WebGLProgram) {
  const { canvas } = gl;
  gl.useProgram(program);
  const viewport = gl.getUniformLocation(program, 'viewport');
  const sheen = gl.getUniformLocation(program, 'sheen');
  const quad = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, quad);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  for (const i of [1, 2]) {
    gl.enableVertexAttribArray(i);
    gl.vertexAttribPointer(i, 4, gl.FLOAT, false, 32, (i - 1) * 16);
    gl.vertexAttribDivisor(i, 1);
  }
  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  return {
    lost: () => gl.isContextLost(),
    prepare(snap: HTMLCanvasElement, width: number, height: number, count: number) {
      if (gl.isContextLost()) return null;
      if (canvas.width !== width) canvas.width = width;
      if (canvas.height !== height) canvas.height = height;
      gl.viewport(0, 0, width, height);
      gl.uniform2f(viewport, width, height);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, snap);
      const data = new Float32Array(count * 8);
      gl.bufferData(gl.ARRAY_BUFFER, data.byteLength, gl.STREAM_DRAW);
      return { data, draw(n: number, light = 0) {
        gl.clear(gl.COLOR_BUFFER_BIT);
        if (!n) return;
        gl.uniform1f(sheen, light);
        gl.bufferSubData(gl.ARRAY_BUFFER, 0, data, 0, n * 8);
        gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, n);
      } };
    },
    dispose() {
      gl.deleteTexture(texture);
      gl.deleteBuffer(buffer);
      gl.deleteBuffer(quad);
      gl.deleteProgram(program);
    },
  };
}
