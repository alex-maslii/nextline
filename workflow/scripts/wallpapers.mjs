/**
 * Makes the wallpapers of the two lock screens: src/stage/wallpaper-iphone.webp and wallpaper-android.webp.
 *
 * Both pictures, in about a minute on an Apple M4 Pro:
 *   node workflow/scripts/wallpapers.mjs
 * A quick look, in a few seconds:
 *   SCALE=1 SAMPLES=32 node workflow/scripts/wallpapers.mjs some/folder
 *
 * They are our own pictures. Nothing comes from Apple, Google or the web. The script describes a scene for each phone,
 * folded silk and smooth stones, and follows the light through it, as a camera would see it (path tracing).
 * It runs on the graphics card, in the Google Chrome that also runs the browser tests.
 */
import { chromium } from '@playwright/test';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const folder = process.argv[2] ?? fileURLToPath(new URL('../../src/stage', import.meta.url));
const SCALE = Number(process.env.SCALE ?? 3); // three times the screen, as on a real phone
const LIMIT = 150_000; // bytes for each picture

/**
 * Each scene says how far the next surface is (far), which color it has (color), and which light comes from where (sky).
 * x runs from -0.5 to 0.5 across the screen, y goes up from its center, z comes toward the viewer.
 */
const TRACER = `#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
uniform sampler2D before; uniform int turn; uniform vec2 size; out vec4 sum;

uvec4 seed;
vec4 random() {
  seed = seed * 1664525u + 1013904223u;
  for (int i = 0; i < 2; i++) {
    seed.x += seed.y * seed.w; seed.y += seed.z * seed.x; seed.z += seed.x * seed.y; seed.w += seed.y * seed.z;
    seed ^= seed >> 16u;
  }
  return vec4(seed) / 4294967296.;
}
mat2 rot(float a) { float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
vec3 rgb(int hex) { return pow(vec3(hex >> 16 & 255, hex >> 8 & 255, hex & 255) / 255., vec3(2.2)); }
vec2 onCircle(float a) { return vec2(cos(6.2831853 * a), sin(6.2831853 * a)); }
vec3 onSphere(vec2 r) { float z = 1. - 2. * r.y; return vec3(sqrt(max(0., 1. - z * z)) * onCircle(r.x), z); }
float lamp(vec3 d, vec3 to, float from, float full) { return smoothstep(from, full, dot(d, normalize(to))); }
float glow(vec3 d, vec3 to, float narrow) { return pow(max(dot(d, normalize(to)), 0.), narrow); }

SCENE

vec3 normalAt(vec3 p) {
  const vec2 k = vec2(1, -1); const float e = 6e-4;
  return normalize(k.xyy * far(p + k.xyy * e) + k.yyx * far(p + k.yyx * e)
    + k.yxy * far(p + k.yxy * e) + k.xxx * far(p + k.xxx * e));
}
/** How far the ray goes until it meets something. -1: it leaves the scene. */
float hit(vec3 p, vec3 d, float t, float end) {
  for (int i = 0; i < 220; i++) {
    float m = far(p + d * t);
    if (abs(m) < 2e-4) return t;
    t += m;
    if (t > end || (d.z > 0. && p.z + d.z * t > TOP)) break;
  }
  return -1.;
}
void main() {
  // The same even pattern of points for every pixel, moved by a random step. This needs fewer turns than pure chance.
  seed = uvec4(gl_FragCoord.xy, 7, 11);
  vec4 even = fract(random() + float(turn) * vec4(.8566749, .7338919, .6287067, .5385973));
  seed = uvec4(gl_FragCoord.xy, turn, 23); random();
  vec4 r = random();
  vec2 at = (gl_FragCoord.xy + (even.zw - .5) * 1.4 - .5 * size) / size.x;
  vec3 p = vec3(LENS * sqrt(r.x) * onCircle(r.y), EYE);
  vec3 d = normalize(vec3(at * (EYE - FOCUS) / EYE, FOCUS) - p), left = vec3(1), light = vec3(0);
  for (int bounce = 0; bounce < 6; bounce++) {
    float t = hit(p, d, bounce == 0 ? EYE - TOP - .1 : .003, bounce == 0 ? 20. : 3.);
    if (t < 0.) { light += left * sky(d, p); break; }
    p += d * t;
    vec3 n = normalAt(p); if (dot(n, d) > 0.) n = -n;
    r = random(); vec2 way = bounce == 0 ? even.xy : r.xy;
    // A part of the light is mirrored, the rest takes on the color. At first, more rays than needed go to the mirror,
    // each with less weight. That gives less noise.
    float shine = GLOSS + (1. - GLOSS) * pow(1. - max(dot(n, -d), 0.), 5.) * (1. - ROUGH * .7);
    float share = bounce == 0 ? .4 : shine;
    if (r.z < share) {
      left *= shine / share;
      d = normalize(reflect(d, n) + onSphere(way) * ROUGH * sqrt(r.w));
      if (dot(d, n) < .02) d = normalize(d + n * (.05 - dot(d, n)));
    } else {
      left *= color(p) * (1. - shine) / (1. - share);
      d = normalize(n + onSphere(way) * .9999);
    }
    p += n * .002;
  }
  sum = texelFetch(before, ivec2(gl_FragCoord.xy), 0) + vec4(any(isnan(light)) ? vec3(0) : min(light, vec3(24)), 1);
}`;

/** One triangle that covers the whole picture. */
const PAGE = `#version 300 es
void main() { gl_Position = vec4(gl_VertexID == 1 ? 3 : -1, gl_VertexID == 2 ? 3 : -1, 0, 1); }`;
const SHEET = `#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
uniform sampler2D before; out vec4 color;`;
/** From light to color. */
const DEVELOP = `${SHEET} uniform float exposure;
void main() {
  vec4 a = texelFetch(before, ivec2(gl_FragCoord.xy), 0); vec3 c = 1. - exp(-a.rgb / a.a * exposure);
  color = vec4(mix(12.92 * c, 1.055 * pow(max(c, 1e-6), vec3(1. / 2.4)) - .055, step(.0031308, c)), 1);
}`;
/** Takes out the noise that is left, but keeps the edges. Runs four times, each time over a wider area. */
const SMOOTH = `${SHEET} uniform int gap; uniform float strict;
void main() {
  ivec2 q = ivec2(gl_FragCoord.xy), end = textureSize(before, 0) - 1;
  vec3 me = texelFetch(before, q, 0).rgb, low = vec3(9), high = vec3(-9); vec4 all = vec4(0);
  if (gap == 1) { // a single bright or dark point gets the color of its neighbors
    for (int i = 0; i < 9; i++) if (i != 4) {
      vec3 c = texelFetch(before, clamp(q + ivec2(i % 3 - 1, i / 3 - 1), ivec2(0), end), 0).rgb;
      low = min(low, c); high = max(high, c);
    }
    me = clamp(me, low, high);
  }
  for (int y = -2; y <= 2; y++) for (int x = -2; x <= 2; x++) {
    vec3 c = texelFetch(before, clamp(q + ivec2(x, y) * gap, ivec2(0), end), 0).rgb;
    all += vec4(c, 1) * exp(-float(x * x + y * y) * .35 - dot(c - me, c - me) * strict);
  }
  color = vec4(all.rgb / all.a, 1);
}`;
/** A very fine, even grain, weaker than one step of color. It hides the steps in the soft parts. */
const GRAIN = `${SHEET}
float noise(uvec2 q) {
  uint n = q.x * 1597334673u ^ q.y * 3812015801u;
  n = (n ^ (n >> 15)) * 2246822519u; n = (n ^ (n >> 13)) * 3266489917u;
  return float(n ^ (n >> 16)) / 4294967296.;
}
void main() {
  uvec2 q = uvec2(gl_FragCoord.xy);
  color = texelFetch(before, ivec2(q), 0) + (noise(q) + noise(q + 7919u) - 1.) * .4 / 255.;
}`;

const pictures = [
  {
    name: 'wallpaper-iphone', width: 402, height: 874, samples: 160, exposure: 1.3,
    // One large silk cloth. Its folds lean over, so each one has a sharp edge and a soft side. A warm lamp stands at the
    // upper right, a violet light comes from below, a blue one from the left. The light fades toward the clock.
    scene: `
const float EYE = 6., TOP = .3, LENS = .16, FOCUS = .1, GLOSS = .09, ROUGH = .36;
float far(vec3 p) {
  vec2 q = rot(-1.) * p.xy; float u = q.x, v = q.y + 1.55 * p.z;
  float w = v + .3 * sin(2.2 * u + 1.7) + .07 * sin(3.1 * u + 1.9 * v + 1.);
  float wave = 6.2832 * (2.1 * w + .22 * sin(2.6 * w + .8)) + 1.6, high = .12 * (.75 + .25 * sin(1.3 * u + 2. * v));
  float height = high * (sin(wave) + .22 * sin(2. * wave + .9)) + .012 * sin(9. * v + 3. * u);
  return (p.z - height) * .27;
}
vec3 color(vec3 p) {
  float low = smoothstep(.6, -.95, p.y + .35 * p.x);
  vec3 cold = mix(rgb(0x0D45E6), rgb(0x7A45F5), smoothstep(.1, .7, low));
  return mix(cold, rgb(0xFFA06C), smoothstep(.5, 1., low + .35 * p.x) * .92);
}
vec3 sky(vec3 d, vec3 p) {
  float lit = smoothstep(.92, -.08, p.y) * (.12 + .88 * smoothstep(-1.12, -.8, p.y));
  return vec3(.010, .020, .075) * (.4 + .6 * lit)
    + vec3(7., 4.6, 3.3) * lit * lamp(d, vec3(.72, .5, .42), .45, .97)
    + vec3(1.2, .28, .9) * (.15 + .85 * lit) * glow(d, vec3(-.35, -.85, .35), 2.5)
    + vec3(.04, .26, 1.3) * (.3 + .7 * lit) * glow(d, vec3(-.85, .25, .4), 2.5);
}`,
  },
  {
    name: 'wallpaper-android', width: 412, height: 915, samples: 160, exposure: 1,
    // Five smooth stones, one above the other, on dark blue ground. A soft lamp stands at the upper left.
    scene: `
const float EYE = 5., TOP = .72, LENS = .10, FOCUS = .46, GLOSS = .05, ROUGH = .36;
int which;
void stone(vec3 p, int id, vec3 at, float radius, vec3 bumps, vec3 turns, float high, inout float best) {
  if (length(p - at) - radius * 1.17 > best) return;
  vec2 q = p.xy - at.xy; float a = atan(q.y, q.x), r = radius * (1. + dot(bumps, cos(vec3(2, 3, 4) * a + turns)));
  vec2 e = vec2(length(q) / r, abs(p.z - at.z) / high), k = pow(e, vec2(1.7)); // a flat ball: x^2.7 + z^2.7 = 1
  float m = (dot(k, e) - 1.) / (2.7 * length(k / vec2(r, high)) + 1e-4);
  if (m < best) { best = m; which = id; }
}
float far(vec3 p) {
  float best = p.z; which = 0;
  stone(p, 1, vec3(.30, .62, .06), .62, vec3(.09, .05, .02), vec3(.8, 2., 0.), .11, best);
  stone(p, 2, vec3(-.34, .06, .17), .50, vec3(.12, .05, .02), vec3(2., .4, 1.), .12, best);
  stone(p, 3, vec3(.30, -.30, .28), .40, vec3(.10, .05, .02), vec3(-.6, 1., 1.), .12, best);
  stone(p, 4, vec3(-.22, -.66, .39), .42, vec3(.12, .05, .02), vec3(1.4, 2.4, 0.), .12, best);
  stone(p, 5, vec3(.34, -1.02, .50), .56, vec3(.10, .05, .02), vec3(.4, .8, 0.), .13, best);
  return best * .8;
}
vec3 fade(vec3 p, vec2 middle, int dark, int light) {
  return mix(rgb(dark), rgb(light), smoothstep(-.5, .5, dot(p.xy - middle, vec2(-.7, .7))));
}
vec3 color(vec3 p) {
  far(p);
  if (which == 1) return fade(p, vec2(.30, .62), 0x0D2F92, 0x2459D8);
  if (which == 2) return fade(p, vec2(-.34, .06), 0x4660F0, 0x93A6FF);
  if (which == 3) return fade(p, vec2(.30, -.30), 0xE8785A, 0xFFBE94);
  if (which == 4) return fade(p, vec2(-.22, -.66), 0x04606C, 0x17A3A3);
  if (which == 5) return fade(p, vec2(.34, -1.02), 0x0D3196, 0x2C66EA);
  return rgb(0x0B2456);
}
vec3 sky(vec3 d, vec3 p) {
  float lit = (.14 + .86 * smoothstep(.94, .04, p.y)) * (.35 + .65 * smoothstep(-1.15, -.75, p.y));
  return vec3(.13, .19, .42) * (.45 + .55 * d.z)
    + vec3(7.4, 6.5, 5.8) * lit * lamp(d, vec3(-.58, .60, .56), .70, .98)
    + vec3(.25, .22, .75) * lit * glow(d, vec3(.8, -.4, .45), 2.);
}`,
  },
];

/** Runs in the browser. Adds up one turn of light after the other, then saves the picture at the best quality that fits. */
async function paint({ shaders, w, h, samples, exposure, limit }) {
  const canvas = Object.assign(document.createElement('canvas'), { width: w, height: h });
  const gl = canvas.getContext('webgl2', { preserveDrawingBuffer: true, antialias: false });
  if (!gl?.getExtension('EXT_color_buffer_float')) throw new Error('This browser lacks EXT_color_buffer_float.');
  const program = (source) => {
    const p = gl.createProgram();
    for (const [type, text] of [[gl.VERTEX_SHADER, shaders.page], [gl.FRAGMENT_SHADER, source]]) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, text); gl.compileShader(shader); gl.attachShader(p, shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader));
    }
    gl.linkProgram(p); gl.useProgram(p); return (name) => gl.getUniformLocation(p, name);
  };
  const sheets = [0, 1].map(() => {
    const texture = gl.createTexture(), frame = gl.createFramebuffer();
    gl.bindTexture(gl.TEXTURE_2D, texture); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA32F, w, h);
    for (const filter of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, filter, gl.NEAREST);
    gl.bindFramebuffer(gl.FRAMEBUFFER, frame);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    return { texture, frame };
  });
  gl.viewport(0, 0, w, h);
  let turn = 0;
  const draw = (to = sheets[(turn + 1) % 2].frame) => {
    gl.bindFramebuffer(gl.FRAMEBUFFER, to); gl.bindTexture(gl.TEXTURE_2D, sheets[turn % 2].texture);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  const trace = program(shaders.tracer); gl.uniform2f(trace('size'), w, h);
  for (; turn < samples; turn++) {
    gl.uniform1i(trace('turn'), turn); draw();
    if (turn % 2 === 0) continue;
    gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.FLOAT, new Float32Array(4)); // waits until the graphics card is done
    await new Promise((next) => setTimeout(next));
  }
  gl.uniform1f(program(shaders.develop)('exposure'), exposure); draw(); turn++;
  const smooth = program(shaders.smooth);
  for (const [gap, strict] of [[1, 60], [2, 150], [4, 500], [8, 1500]]) {
    gl.uniform1i(smooth('gap'), gap); gl.uniform1f(smooth('strict'), strict); draw(); turn++;
  }
  program(shaders.grain); draw(null);
  for (let quality = 95; quality >= 60; quality--) {
    const file = canvas.toDataURL('image/webp', quality / 100).split(',')[1];
    if (file.length * 0.75 <= limit) return { quality, file };
  }
  throw new Error(`Even at quality 60, the picture is larger than ${limit} bytes.`);
}

mkdirSync(folder, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage();
for (const { name, width, height, samples, exposure, scene } of pictures) {
  const w = Math.round(width * SCALE), h = Math.round(height * SCALE), start = Date.now();
  const shaders = { page: PAGE, tracer: TRACER.replace('SCENE', scene), develop: DEVELOP, smooth: SMOOTH, grain: GRAIN };
  const turns = Number(process.env.SAMPLES ?? samples);
  const { quality, file } = await page.evaluate(paint, { shaders, w, h, samples: turns, exposure, limit: LIMIT });
  const picture = Buffer.from(file, 'base64');
  writeFileSync(join(folder, `${name}.webp`), picture);
  const seconds = Math.round((Date.now() - start) / 1000);
  console.log(`${name}.webp: ${w} x ${h}, ${Math.round(picture.length / 1000)} KB, quality ${quality}, ${seconds} s`);
}
await browser.close();
