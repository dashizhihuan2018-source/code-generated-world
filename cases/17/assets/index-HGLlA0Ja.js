(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))f(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const x of l.addedNodes)x.tagName==="LINK"&&x.rel==="modulepreload"&&f(x)}).observe(document,{childList:!0,subtree:!0});function n(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function f(o){if(o.ep)return;o.ep=!0;const l=n(o);fetch(o.href,l)}})();const on=`// Shared by the scene and the frond bake: small maths, and where a frond sits in its atlas tile.

const TAU: f32 = 6.28318530718;

// The frond atlas is 2 x 2 tiles, a frond variant in each. A tile covers this much of a frond's own space,
// x across the fan (centred), y up from just under its root.
const TILE_W: f32 = 0.96;
const TILE_H: f32 = 0.96;
const TILE_Y0: f32 = -0.08;

fn hash21(p: vec2f) -> f32 {
  var q = fract(vec3f(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

fn hash31(p: vec3f) -> f32 {
  var q = fract(p * 0.1031);
  q += dot(q, q.zyx + 31.32);
  return fract((q.x + q.y) * q.z);
}

fn noise3(p: vec3f) -> f32 {
  let i = floor(p);
  let f = fract(p);
  let w = f * f * (3.0 - 2.0 * f);
  let a = mix(hash31(i), hash31(i + vec3f(1.0, 0.0, 0.0)), w.x);
  let b = mix(hash31(i + vec3f(0.0, 1.0, 0.0)), hash31(i + vec3f(1.0, 1.0, 0.0)), w.x);
  let c = mix(hash31(i + vec3f(0.0, 0.0, 1.0)), hash31(i + vec3f(1.0, 0.0, 1.0)), w.x);
  let d = mix(hash31(i + vec3f(0.0, 1.0, 1.0)), hash31(i + vec3f(1.0, 1.0, 1.0)), w.x);
  return mix(mix(a, b, w.y), mix(c, d, w.y), w.z);
}

fn smin(a: f32, b: f32, k: f32) -> f32 {
  let h = max(k - abs(a - b), 0.0) / k;
  return min(a, b) - h * h * k * 0.25;
}

fn rot2(p: vec2f, a: f32) -> vec2f {
  let c = cos(a);
  let s = sin(a);
  return vec2f(c * p.x + s * p.y, -s * p.x + c * p.y);
}

fn opU(a: vec2f, b: vec2f) -> vec2f {
  if (b.x < a.x) { return b; }
  return a;
}

fn sdEllipsoid(p: vec3f, r: vec3f) -> f32 {
  let k0 = length(p / r);
  let k1 = length(p / (r * r));
  return k0 * (k0 - 1.0) / max(k1, 1e-5);
}

// a rounded profile: dr and dy are the signed distances to the side and to the caps
fn sdRound2(dr: f32, dy: f32, r: f32) -> f32 {
  let q = vec2f(dr, dy) + r;
  return min(max(q.x, q.y), 0.0) + length(max(q, vec2f(0.0))) - r;
}

fn angWrap(a: f32) -> f32 {
  return a - TAU * round(a / TAU);
}

fn hash11(p: f32) -> f32 {
  var x = fract(p * 0.1031);
  x *= x + 33.33;
  x *= x + x;
  return fract(x);
}
`,Cn=`// Day 17 · Kelp. A soda cup with a lid and a straw, and a small sea in it.
// One fullscreen raymarch: the cup is a single clear solid (zero-thickness wall), water below WY, air above.
// A ray that enters the cup is bent at the wall, marched through the inside (sand, rock, kelp, fish, shell,
// straw, bubbles), mirrored under the water surface, and bent again on the way out.

struct Uniforms {
  res: vec2f,
  time: f32,
  fovTan: f32,
  camPos: vec3f,
  study: f32,   // 1: one plant alone on white, to hold against the reference
  camRight: vec3f,
  pad1: f32,
  camUp: vec3f,
  pixel: f32,  // 1: the low-res pixel look (?px): thin things keep a pixel's width, no noise
  camFwd: vec3f,
  pad3: f32,
  // from fish.ts. A fish is three: place and size / heading (x, z) and the sine and cosine of its pitch /
  // tail phase, bend into the turn, tail swing, which colours
  fish: array<vec4f, 9>,
  // how far each plant is pushed over (x, z): five bladderwrack, the hair algae, two clumps of milfoil
  sway: array<vec4f, 8>,
  // from straw.ts: the bubbles blown down the straw (place, radius; 0 is none), then how troubled the
  // surface is over them, whether there is a bubble at all, and where they come up (x, z)
  blown: array<vec4f, 160>,
  blow: vec4f,
  // x: how far the clam stands open. y: whether any sand hangs in the water. zw: how far the fish under the
  // the sand lies over on its side (cosine, sine)
  odd: vec4f,
  // sand in the water where that fish went through it: place, size (0 is none)
  puff: array<vec4f, 8>,
};
@group(0) @binding(0) var<uniform> u: Uniforms;
@group(0) @binding(1) var linearSamp: sampler;
@group(0) @binding(2) var frondGeo: texture_2d<f32>;  // r: distance to the outline, g: half thickness
@group(0) @binding(3) var frondCol: texture_2d<f32>;  // rgb: colour, a: bladder

// the cup
const H: f32 = 1.70;        // top of the cup body, the lid sits on it
const R0: f32 = 0.40;       // radius at the foot
const R1: f32 = 0.54;       // radius at the top
const LID_R: f32 = 0.575;
const WY: f32 = 1.40;       // water level
const IOR: f32 = 1.33;

const STRAW_R: f32 = 0.036;
const STRAW_BOT: f32 = 0.10;   // stuck in the sand
const STRAW_TOP: f32 = 2.38;

// everything that lives in the cup is modelled at 1 and drawn at this size
const SC: f32 = 0.5;

// normalize(0.45, 0.85, 0.35)
const SUN: vec3f = vec3f(0.4397, 0.8305, 0.3420);

// linear colours
const BG_LOW: vec3f = vec3f(0.944, 0.674, 0.604);
const BG_HIGH: vec3f = vec3f(0.985, 0.800, 0.730);
const WATER_ABS: vec3f = vec3f(0.42, 0.10, 0.08);
const WATER_SCATTER: vec3f = vec3f(0.22, 0.84, 0.90);

const ID_WALL: f32 = 1.0;
const ID_SURF: f32 = 2.0;
const ID_SAND: f32 = 3.0;
const ID_ROCK: f32 = 4.0;
const ID_SHELL: f32 = 5.0;
const ID_STRAW: f32 = 6.0;
const ID_FISH: f32 = 7.0;
const ID_BUBBLE: f32 = 8.0;
const ID_CLAM: f32 = 9.0;
const ID_KELP: f32 = 10.0;  // + stalk index

// bladderwrack: x, z, size, seed
const FUCUS_N: i32 = 5;
const FUCUS: array<vec4f, 5> = array<vec4f, 5>(
  vec4f(-0.20, -0.13, 1.30, 1.0),
  vec4f( 0.19, -0.15, 1.08, 2.3),
  vec4f( 0.24,  0.09, 0.85, 4.1),
  vec4f(-0.04,  0.25, 0.74, 5.6),
  vec4f( 0.03, -0.29, 0.66, 7.2),
);

struct VsOut {
  @builtin(position) pos: vec4f,
  @location(0) ndc: vec2f,
};

@vertex
fn vs(@builtin(vertex_index) vid: u32) -> VsOut {
  var p = array<vec2f, 3>(vec2f(-1.0, -1.0), vec2f(3.0, -1.0), vec2f(-1.0, 3.0));
  var o: VsOut;
  o.pos = vec4f(p[vid], 0.0, 1.0);
  o.ndc = p[vid];
  return o;
}

// ---------------------------------------------------------------- the cup

fn sdCup(p: vec3f) -> f32 {
  let rl = length(p.xz);
  let rb = mix(R0, R1, clamp(p.y / H, 0.0, 1.0));
  let body = sdRound2((rl - rb) * 0.9966, max(-p.y, p.y - H), 0.035);
  // the lid: a disc, a rolled edge, a raised step in the middle
  let disc = sdRound2(rl - LID_R, abs(p.y - (H + 0.008)) - 0.03, 0.02);
  let roll = length(vec2f(rl - (LID_R - 0.035), p.y - (H + 0.04))) - 0.024;
  let plateau = sdRound2(rl - 0.34, abs(p.y - (H + 0.045)) - 0.024, 0.02);
  let lid = smin(smin(disc, roll, 0.02), plateau, 0.03);
  return min(body, lid);
}

fn cupNormal(p: vec3f) -> vec3f {
  let e = vec2f(0.0012, -0.0012);
  return normalize(
    e.xyy * sdCup(p + e.xyy) + e.yyx * sdCup(p + e.yyx) +
    e.yxy * sdCup(p + e.yxy) + e.xxx * sdCup(p + e.xxx));
}

fn marchCup(ro: vec3f, rd: vec3f) -> f32 {
  var t = 0.0;
  for (var i = 0; i < 72; i++) {
    let d = sdCup(ro + rd * t);
    if (d < 0.0004) { return t; }
    t += d;
    if (t > 14.0) { break; }
  }
  return -1.0;
}

// The straw leans five degrees, its foot out from the middle. Everything about it is worked out in its own
// upright space: a turn about the point where it goes through the lid.
const STRAW_PIVOT: f32 = 1.73;
const STRAW_LEAN: vec2f = vec2f(0.966, -0.259);  // the way its foot goes
const STRAW_S: f32 = 0.08716;
const STRAW_C: f32 = 0.99619;

fn strawTurn(v: vec3f, s: f32) -> vec3f {
  let a = dot(v.xz, STRAW_LEAN);
  let b = v.xz - STRAW_LEAN * a;
  let a2 = STRAW_C * a + s * v.y;
  return vec3f(STRAW_LEAN.x * a2 + b.x, STRAW_C * v.y - s * a, STRAW_LEAN.y * a2 + b.y);
}

// a point, a direction into the straw's space, and a direction back out of it
fn strawLocal(p: vec3f) -> vec3f {
  return strawTurn(p - vec3f(0.0, STRAW_PIVOT, 0.0), STRAW_S) + vec3f(0.0, STRAW_PIVOT, 0.0);
}
fn strawDir(v: vec3f) -> vec3f { return strawTurn(v, STRAW_S); }
fn strawOut(v: vec3f) -> vec3f { return strawTurn(v, -STRAW_S); }

// the straw above the lid, analytic: a capped cylinder on its own axis
fn hitStrawTop(ro0: vec3f, rd0: vec3f) -> vec2f {
  let ro = strawLocal(ro0);
  let rd = strawDir(rd0);
  let y0 = H + 0.03;
  let a = dot(rd.xz, rd.xz);
  let b = dot(ro.xz, rd.xz);
  let c = dot(ro.xz, ro.xz) - STRAW_R * STRAW_R;
  let h = b * b - a * c;
  if (h < 0.0 || a < 1e-6) { return vec2f(-1.0, 0.0); }
  let t = (-b - sqrt(h)) / a;
  let y = ro.y + t * rd.y;
  if (t > 0.0 && y > y0 && y < STRAW_TOP) { return vec2f(t, 0.0); }
  if (rd.y < 0.0) {
    let tc = (STRAW_TOP - ro.y) / rd.y;
    let q = ro.xz + rd.xz * tc;
    if (tc > 0.0 && dot(q, q) < STRAW_R * STRAW_R) { return vec2f(tc, 1.0); }
  }
  return vec2f(-1.0, 0.0);
}

fn strawColor(p: vec3f) -> vec3f {
  let a = atan2(p.z, p.x) / TAU;
  let s = fract(p.y * 4.2 + a);
  let band = smoothstep(0.44, 0.5, s) - smoothstep(0.94, 1.0, s);
  return mix(vec3f(0.96, 0.95, 0.92), vec3f(0.93, 0.16, 0.24), band);
}

// ---------------------------------------------------------------- the light around it

fn backdrop(rd: vec3f) -> vec3f {
  return mix(BG_LOW, BG_HIGH, smoothstep(0.0, 0.7, rd.y));
}

// what the glass mirrors: the backdrop and tall light panels that stand on the floor and turn with the camera,
// so the cup keeps its streaks from every side
fn env(rd: vec3f) -> vec3f {
  var c = backdrop(rd);
  let fh = normalize(u.camFwd.xz);
  // azimuth from the direction back to the camera, positive to its right
  let az = atan2(rd.x * fh.y - rd.z * fh.x, -dot(rd.xz, fh));
  let el = asin(clamp(rd.y, -1.0, 1.0));
  let tall = smoothstep(-1.15, -0.95, el) * smoothstep(1.0, 0.85, el);
  let d1 = abs(angWrap(az + 1.25));
  c += vec3f(1.0, 0.98, 0.95) * 8.0 * smoothstep(0.24, 0.17, d1) * tall;
  let d2 = abs(angWrap(az - 1.62));
  c += vec3f(0.92, 0.97, 1.0) * 5.0 * smoothstep(0.085, 0.06, d2) * tall;
  c += vec3f(1.0) * 0.9 * smoothstep(1.15, 1.35, el);
  return c;
}

// Tileable water caustic, after Dave Hoskins
fn caustic(uv: vec2f, t: f32) -> f32 {
  let p = fract(uv) * TAU - 250.0;
  var i = p;
  var c = 1.0;
  let inten = 0.005;
  for (var n = 0; n < 5; n++) {
    let tt = t * (1.0 - (3.5 / f32(n + 1)));
    i = p + vec2f(cos(tt - i.x) + sin(tt + i.y), sin(tt - i.y) + cos(tt + i.x));
    c += 1.0 / length(vec2f(p.x / (sin(i.x + tt) / inten), p.y / (cos(i.y + tt) / inten)));
  }
  c /= 5.0;
  c = 1.17 - pow(c, 1.4);
  return pow(abs(c), 8.0);
}

fn causticRGB(uv: vec2f) -> vec3f {
  let t = u.time * 0.55 + 23.0;
  return vec3f(
    caustic(uv + vec2f(0.014, 0.004), t),
    caustic(uv, t),
    caustic(uv - vec2f(0.014, 0.004), t));
}

// ---------------------------------------------------------------- inside the cup

fn sandH(xz: vec2f) -> f32 {
  return 0.19
    + 0.030 * sin(xz.x * 7.0 + 0.6) * sin(xz.y * 6.0 + 1.9)
    + 0.010 * sin(xz.x * 17.0 - xz.y * 13.0)
    + 0.16 * dot(xz, xz);
}

// the stone and the shell sit on the sand (its height there worked out by hand), in their own unscaled space
fn rockLocal(p: vec3f) -> vec3f {
  return (p - vec3f(-0.17, 0.195 + 0.055 * SC, 0.10)) / SC;
}

fn sdRockQ(q: vec3f) -> f32 {
  var d = sdEllipsoid(q, vec3f(0.15, 0.105, 0.12));
  d = smin(d, sdEllipsoid(q - vec3f(0.115, -0.03, 0.05), vec3f(0.08, 0.06, 0.07)), 0.04);
  return d + (noise3(q * 13.0) - 0.5) * 0.014;
}

fn sdRock(p: vec3f) -> f32 {
  return sdRockQ(rockLocal(p)) * SC;
}

// Green hair algae (Cladophora) on the stone. Its threads are finer than a pixel, so it is not a surface
// but a haze: a density and a colour at each point, gathered along the ray. In the stone's own space.
const SLICK_ROOT: vec3f = vec3f(-0.02, 0.05, 0.0);
const SLICK_H: f32 = 1.25;
var<private> gJitter: f32 = 0.5;

// rgb: colour, a: density
fn slickAt(q0: vec3f) -> vec4f {
  var q = q0 - SLICK_ROOT;
  let v = q.y / SLICK_H; // 0 at the root, 1 at the tip
  if (v < 0.0 || v > 1.0) { return vec4f(0.0); }
  let t = u.time;
  // the water leans it, and a slow wave runs up it
  // held at the root: nothing moves where it grips the stone
  let free = smoothstep(0.0, 0.4, v);
  // and a fish going by pushes it over
  let push = u.sway[5].xy;
  q.x -= (0.06 + 0.07 * sin(t * 0.7) + push.x) * v * v + 0.02 * free * sin(v * 11.0 - t * 1.3);
  q.z -= (0.06 * cos(t * 0.55 + 1.0) + push.y) * v * v + 0.015 * free * sin(v * 13.0 - t * 1.1 + 2.0);
  // the outline: it covers the top of the stone, is widest a third of the way up and thins to a wisp
  let wide = 0.21 * (0.5 + 0.5 * smoothstep(0.0, 0.3, v)) * pow(1.0 - pow(v, 1.5), 0.7) + 0.012;
  // tongues: the edge is ragged, in long licks
  let rag = noise3(vec3f(q.x * 8.0, q.y * 2.6, q.z * 8.0) + 3.0);
  let rad = length(vec2f(q.x, q.z * 1.3)) / (wide * mix(0.5 + 1.0 * rag, 2.6 * rag * rag, smoothstep(0.45, 0.95, v)));
  if (rad > 1.0) { return vec4f(0.0); }
  let body = 1.0 - rad; // 0 at the edge, 1 on the axis
  // the threads: noise drawn out along the flow, frizzing across it
  let fz = vec2f(sin(q.y * 41.0 + q.x * 60.0 + q.z * 45.0), cos(q.y * 37.0 - q.x * 50.0 + q.z * 55.0)) * 0.006;
  let th = noise3(vec3f((q.x + fz.x) * 150.0, q.y * 7.0, (q.z + fz.y) * 150.0));
  // few threads at the edge, more further in, and low in the middle a thick dark heart
  let inside = smoothstep(0.0, 0.28, body);
  let need = mix(0.80, 0.56, inside);
  let thread = smoothstep(need, need + 0.05, th);
  let core = smoothstep(0.08, 0.4, body + (th - 0.5) * 0.3) * smoothstep(0.8, 0.35, v);
  let dens = thread + core * 1.6;
  var col = mix(vec3f(0.56, 0.66, 0.07), vec3f(0.15, 0.28, 0.03), inside);
  col = mix(col, vec3f(0.035, 0.13, 0.025), smoothstep(0.1, 0.8, core));
  col *= 0.6 + 0.7 * th;
  return vec4f(col, dens);
}

// what the tuft lays over a ray from o along rd up to tmax, all in the stone's space: colour (already
// weighted) and cover
fn slickRay(o: vec3f, rd: vec3f, tmax: f32) -> vec4f {
  // a ball squeezed round it
  let rr = vec3f(0.40, SLICK_H * 0.5 + 0.02, 0.32);
  let oc = (o - SLICK_ROOT - vec3f(0.04, SLICK_H * 0.5, 0.0)) / rr;
  let dr = rd / rr;
  let a = dot(dr, dr);
  let b = dot(oc, dr);
  let disc = b * b - a * (dot(oc, oc) - 1.0);
  if (disc < 0.0) { return vec4f(0.0); }
  let sq = sqrt(disc);
  let t0 = max((-b - sq) / a, 0.0);
  let t1 = min((-b + sq) / a, tmax);
  if (t1 <= t0) { return vec4f(0.0); }
  const N: i32 = 24;
  let dt = (t1 - t0) / f32(N);
  var col = vec3f(0.0);
  var cover = 0.0;
  for (var i = 0; i < N; i++) {
    let q = o + rd * (t0 + (f32(i) + gJitter) * dt);
    let sm = slickAt(q);
    if (sm.a <= 0.0) { continue; }
    let al = 1.0 - exp(-sm.a * 110.0 * dt);
    // lit from above, and through: the thin parts glow
    let lit = 0.62 + 0.55 * clamp((q.y - SLICK_ROOT.y) / SLICK_H, 0.0, 1.0);
    col += (1.0 - cover) * al * sm.rgb * lit;
    cover += (1.0 - cover) * al;
    if (cover > 0.97) { break; }
  }
  return vec4f(col, cover);
}

fn slick(ro: vec3f, rd: vec3f, tmax: f32) -> vec4f {
  return slickRay(rockLocal(ro), rd, tmax / SC);
}

fn shellLocal(p: vec3f) -> vec3f {
  return (p - vec3f(0.19, 0.207 + 0.038 * SC, 0.21)) / SC;
}

// a little turban shell: four shrinking beads along a tilted axis
fn sdShell(p: vec3f) -> f32 {
  let q = shellLocal(p);
  let ax = vec3f(0.799, 0.449, -0.400);
  var d = length(q) - 0.055;
  d = smin(d, length(q - ax * 0.050) - 0.040, 0.012);
  d = smin(d, length(q - ax * 0.088) - 0.027, 0.010);
  d = smin(d, length(q - ax * 0.114) - 0.016, 0.008);
  return d * SC;
}

// A clam on the sand, its mouth toward the wall and a little up. Local space: +x out of the mouth, y up,
// z along the hinge. u.odd.x: how far it stands open
const CLAM_AT: vec3f = vec3f(-0.19, 0.232, 0.27);
const CLAM_SC: f32 = 0.6;
const CLAM_R: vec3f = vec3f(0.095, 0.046, 0.105);
const CLAM_HINGE: f32 = -0.082;
const CLAM_GAPE: f32 = 0.6;

fn clamLocal(p: vec3f) -> vec3f {
  let d = p - CLAM_AT;
  return vec3f(dot(d, vec3f(-0.540, 0.342, 0.769)), dot(d, vec3f(0.197, 0.940, -0.280)), dot(d, vec3f(0.818, 0.0, 0.575))) / CLAM_SC;
}

// one valve: a hollow dome with a scalloped back, its flat side down
fn sdValve(q: vec3f) -> f32 {
  let fan = vec2f(q.x - CLAM_HINGE, q.z);
  let rib = 0.5 + 0.5 * cos(atan2(fan.y, fan.x) * 13.0);
  let outer = sdEllipsoid(q, CLAM_R) - 0.006 * rib * smoothstep(0.02, 0.12, length(fan));
  let inner = sdEllipsoid(q, CLAM_R * vec3f(0.88, 0.78, 0.88));
  return max(max(outer, -inner), -q.y);
}

// the point in the space of the upper valve (turned about the hinge by a)
fn clamTurn(q: vec3f, a: f32) -> vec3f {
  let h = rot2(vec2f(q.x - CLAM_HINGE, q.y), a);
  return vec3f(h.x + CLAM_HINGE, h.y, q.z);
}

// where its eyes are, in the space half way between the valves: they come forward as it opens
fn clamEye(m: vec3f) -> vec3f {
  return vec3f(m.x - 0.040 - 0.036 * u.odd.x, m.y, abs(m.z) - 0.036);
}

fn sdClam(p: vec3f) -> f32 {
  let q = clamLocal(p);
  let bound = length(q) - 0.15;
  if (bound > 0.06) { return bound * CLAM_SC; }
  let a = u.odd.x * CLAM_GAPE;
  var d = sdValve(vec3f(q.x, -q.y, q.z));
  d = min(d, sdValve(clamTurn(q, a)));
  // what lives in it, in the middle of the gap: a soft body and two eyes
  let m = clamTurn(q, a * 0.5);
  d = min(d, sdEllipsoid(m, vec3f(0.076, 0.008 + 0.020 * u.odd.x, 0.086)));
  d = min(d, length(clamEye(m)) - 0.022);
  return d * CLAM_SC * 0.8;
}

fn sdStrawIn(p0: vec3f) -> f32 {
  let p = strawLocal(p0);
  return sdRound2(length(p.xz) - STRAW_R, max(STRAW_BOT - p.y, p.y - (H + 0.09)), 0.004);
}

// Two fish, moved by fish.ts, and a third that lives under the sand (sandfish.ts). Local space: +x the
// nose, y up, z the side
const FISH_N: i32 = 3;

fn fishLocal(p: vec3f, i: i32) -> vec3f {
  let A = u.fish[i * 3];
  let B = u.fish[i * 3 + 1];
  let q = p - A.xyz;
  let x = dot(q.xz, B.xy);
  var l = vec3f(B.w * x + B.z * q.y, B.w * q.y - B.z * x, dot(q.xz, vec2f(-B.y, B.x)));
  return l / (SC * A.w);
}

struct Skin {
  alb: vec3f,
  gloss: f32,
  shin: f32,
  glow: f32,
};

// The flatfish that lives under the sand: sandy and freckled on top, pale underneath, and underneath is
// where its two eyes are, looking down through the base of the cup. The eyes are drawn straight down, so
// the same paint serves the slice seen through the base
fn flatSkin(q: vec3f) -> Skin {
  var s: Skin;
  let top = smoothstep(-0.006, 0.006, q.y);
  let rim = smoothstep(0.75, 1.0, length(q.xz / vec2f(0.105, 0.092)));
  let pale = mix(vec3f(1.0, 0.90, 0.72), vec3f(0.98, 0.76, 0.50), rim);
  let back = mix(vec3f(0.92, 0.62, 0.30), vec3f(0.98, 0.76, 0.48), rim);
  s.alb = mix(pale, mix(back, vec3f(0.52, 0.34, 0.22), smoothstep(0.58, 0.72, noise3(q * 62.0)) * 0.8), top);
  s.alb = mix(s.alb, vec3f(0.98, 0.78, 0.50), smoothstep(-0.10, -0.15, q.x));
  s.gloss = 0.5;
  s.shin = 50.0;
  s.glow = 0.0;
  let under = 1.0 - top;
  // cheeks, and a small mouth between them
  let ck = length(vec2f(q.x - 0.036, abs(q.z) - 0.058));
  s.alb = mix(s.alb, vec3f(1.0, 0.36, 0.42), under * smoothstep(0.020, 0.008, ck) * 0.75);
  let mo = vec2f(q.x - 0.020, q.z);
  let smile = abs(length(mo - vec2f(0.012, 0.0)) - 0.014);
  s.alb = mix(s.alb, vec3f(0.35, 0.16, 0.14), under * smoothstep(0.0035, 0.0015, smile) * step(mo.x, 0.003));
  // eyes
  let qe = vec2f(q.x - 0.050, abs(q.z) - 0.027);
  if (q.y < 0.004 && length(qe) < 0.0195) {
    let pd = vec2f(0.004, -0.003);
    s.alb = mix(vec3f(1.0), vec3f(0.03, 0.03, 0.05), smoothstep(0.0130, 0.0110, length(qe - pd)));
    let glint = smoothstep(0.0050, 0.0035, length(qe - pd - vec2f(0.005, 0.005)));
    s.alb = mix(s.alb, vec3f(1.0), glint);
    s.glow = glint * 0.6;
    s.gloss = 0.9;
    s.shin = 120.0;
  }
  return s;
}

// what a fish looks like at a place on it. hue: 0 the orange one, 1 the lilac, 2 the flat one
fn fishSkin(q: vec3f, hue: f32) -> Skin {
  if (hue > 1.5) { return flatSkin(q); }
  let lilac = min(hue, 1.0);
  let sandy = step(1.5, hue);
  let back = mix(mix(vec3f(1.0, 0.42, 0.10), vec3f(0.56, 0.44, 1.0), lilac), vec3f(0.92, 0.62, 0.30), sandy);
  let belly = mix(mix(vec3f(1.0, 0.70, 0.28), vec3f(0.86, 0.78, 1.0), lilac), vec3f(1.0, 0.88, 0.66), sandy);
  let fins = mix(mix(vec3f(1.0, 0.80, 0.35), vec3f(1.0, 0.66, 0.86), lilac), vec3f(0.98, 0.78, 0.50), sandy);
  var s: Skin;
  s.alb = mix(back, belly, smoothstep(0.03, -0.05, q.y));
  // the sandy one is freckled like the sand it lies in
  s.alb = mix(s.alb, vec3f(0.52, 0.34, 0.22), sandy * smoothstep(0.60, 0.72, noise3(q * 62.0)) * smoothstep(-0.03, 0.02, q.y) * 0.8);
  s.alb = mix(s.alb, fins, smoothstep(-0.07, -0.16, q.x));
  // cheeks
  let ck = length(vec3f(q.x - 0.03, q.y + 0.016, abs(q.z) - 0.045));
  s.alb = mix(s.alb, vec3f(1.0, 0.36, 0.42), smoothstep(0.022, 0.008, ck) * 0.75);
  s.gloss = 0.5;
  s.shin = 50.0;
  s.glow = 0.0;
  // eyes
  let qe = vec3f(q.x, q.y, abs(q.z)) - vec3f(0.045, 0.014, 0.037);
  if (length(qe) < 0.0205) {
    let pd = normalize(vec3f(0.45, 0.05, 1.0)) * 0.019;
    s.alb = mix(vec3f(1.0), vec3f(0.03, 0.03, 0.05), smoothstep(0.0135, 0.0115, length(qe - pd)));
    let glint = smoothstep(0.0055, 0.004, length(qe - pd - vec3f(0.004, 0.006, 0.0)));
    s.alb = mix(s.alb, vec3f(1.0), glint);
    s.glow = glint * 0.6;
    s.gloss = 0.9;
    s.shin = 120.0;
  }
  return s;
}

// C: tail phase, bend into the turn, how wide the tail swings
fn sdFish(q0: vec3f, C: vec4f) -> f32 {
  var q = q0;
  let bound = length(q) - 0.19;
  if (bound > 0.08) { return bound; }
  // the tail end swings, and the whole body curls into a turn
  q.z -= sin(C.x + q.x * 16.0) * 0.016 * C.z * smoothstep(0.03, -0.13, q.x)
       + C.y * q.x * q.x * select(0.5, 1.0, q.x < 0.0);
  var d = sdEllipsoid(q, vec3f(0.088, 0.066, 0.052));
  // tail: two lobes
  let tq = vec3f(q.x + 0.108, abs(q.y), q.z);
  let tl = vec3f(rot2(tq.xy - vec2f(-0.012, 0.026), -0.55), tq.z);
  d = smin(d, sdEllipsoid(tl, vec3f(0.044, 0.026, 0.008)), 0.03);
  // back fin
  d = smin(d, sdEllipsoid(q - vec3f(-0.012, 0.066, 0.0), vec3f(0.04, 0.026, 0.007)), 0.018);
  // side fins
  let sf = vec3f(q.x - 0.004, q.y + 0.026, abs(q.z) - 0.05);
  d = smin(d, sdEllipsoid(vec3f(rot2(sf.xz, 0.5), sf.y).xzy, vec3f(0.024, 0.012, 0.007)), 0.012);
  // eyes
  d = smin(d, length(vec3f(q.x - 0.045, q.y - 0.014, abs(q.z) - 0.037)) - 0.019, 0.006);
  return d * 0.8;
}

// The flat one: a disc with a frill of fin round it and a small fan of a tail, its eyes underneath. It
// swims by a wave running down its body, up and down, not side to side
fn sdFlat(q0: vec3f, C: vec4f) -> f32 {
  var q = q0;
  let bound = length(q) - 0.19;
  if (bound > 0.08) { return bound; }
  q.y -= sin(C.x + q.x * 16.0) * 0.011 * C.z * smoothstep(0.06, -0.13, q.x);
  q.z -= C.y * q.x * q.x * select(0.5, 1.0, q.x < 0.0);
  var d = sdEllipsoid(q, vec3f(0.098, 0.024, 0.072));
  // the frill
  d = smin(d, sdEllipsoid(q + vec3f(0.006, 0.0, 0.0), vec3f(0.106, 0.006, 0.094)), 0.016);
  // tail
  d = smin(d, sdEllipsoid(q + vec3f(0.128, 0.0, 0.0), vec3f(0.040, 0.006, 0.036)), 0.022);
  // eyes, underneath
  d = smin(d, length(vec3f(q.x - 0.050, q.y + 0.016, abs(q.z) - 0.027)) - 0.017, 0.006);
  return d * 0.7;
}

// Bladderwrack (Fucus vesiculosus). Three fronds fan out from one holdfast. A frond is flat, so its outline,
// its thickness (rib, bladders) and its colour are baked once into an atlas (bake.wgsl): here a frond is one
// texture read, pushed out of its plane by a soft bend. Modelled about 0.75 tall, rooted at the origin.
struct Fuc {
  d: f32,
  uv: vec2f,  // where in the atlas the nearest frond was read
};

// a rotation by a small angle without the trigonometry: good to a thousandth below one radian
fn rotS(p: vec2f, a: f32) -> vec2f {
  let a2 = a * a;
  let s = a * (1.0 - a2 * (0.1666667 - a2 * 0.0083333));
  let c = 1.0 - a2 * (0.5 - a2 * (0.0416667 - a2 * 0.0013889));
  return vec2f(c * p.x + s * p.y, -s * p.x + c * p.y);
}

fn fucus(p0: vec3f, seed: f32) -> Fuc {
  var o: Fuc;
  o.uv = vec2f(0.0);
  let bound = max(length(p0 - vec3f(0.0, 0.36, 0.0)) - 0.70, abs(p0.z) - 0.47);
  if (bound > 0.1) {
    o.d = bound;
    return o;
  }
  var p = p0;
  let t = u.time;
  // the water leans the whole plant, more the higher up
  let lean = p.y * p.y;
  p.x += sin(t * 0.8 + seed) * 0.07 * lean;
  p.z += cos(t * 0.6 + seed * 1.7) * 0.07 * lean;

  // the holdfast
  var d = sdEllipsoid(p, vec3f(0.04, 0.014, 0.04));
  for (var j = 0; j < 3; j++) {
    let fs = seed + f32(j) * 17.0;
    let ha = hash11(fs * 1.9 + 0.5);
    let hb = hash11(fs * 2.3 + 4.0);
    let hc = hash11(fs * 3.1 + 8.0);
    // where the frond points in the fan, how it is turned on itself, how big it is
    let size = select(0.78 + 0.2 * hc, 1.0, j == 1);
    var q = vec3f(rotS(p.xy, -((f32(j) - 1.0) * 0.52 + (ha - 0.5) * 0.3)), p.z);
    q = vec3f(rotS(q.xz, (hc - 0.5) * 0.9), q.y).xzy / size;
    // out of its plane: a twist, a curl that the water works on, a ripple across
    q.z -= (hc - 0.5) * 1.1 * q.x * q.y
         + ((hb - 0.5) * 0.5 + 0.10 * sin(t * 0.9 + fs)) * q.y * q.y
         + 0.012 * sin(q.y * 15.0 + fs) * q.x * 6.0;
    // far from the slab the frond lies in, the slab is answer enough
    let far = max(abs(q.x) - 0.44, max(max(q.y - 0.78, -0.05 - q.y), abs(q.z) - 0.04));
    if (far > 0.05) {
      d = min(d, far * size);
      continue;
    }
    // one of four variants, either way round
    let tile = floor(ha * 3.999);
    let x = q.x * select(-1.0, 1.0, hb > 0.5);
    let lo = vec2f(-TILE_W * 0.5 + 0.004, TILE_Y0 + 0.004);
    let hi = vec2f(TILE_W * 0.5 - 0.004, TILE_Y0 + TILE_H - 0.004);
    let c = clamp(vec2f(x, q.y), lo, hi);
    let beyond = length(vec2f(x, q.y) - c);
    let uv = (vec2f(tile % 2.0, floor(tile * 0.5)) + vec2f(c.x / TILE_W + 0.5, (c.y - TILE_Y0) / TILE_H)) * 0.5;
    let g = textureSampleLevel(frondGeo, linearSamp, uv, 0.0).xy;
    // the baked outline, pushed out to the thickness baked beside it
    let d2 = select(g.x, length(vec2f(beyond, max(g.x, 0.0))), beyond > 0.0);
    let dz = abs(q.z) - g.y;
    let df = (min(max(d2, dz), 0.0) + length(max(vec2f(d2, dz), vec2f(0.0))) - 0.002) * size;
    if (df < d) {
      d = df;
      o.uv = uv;
    }
  }
  o.d = d * 0.62;
  return o;
}

// into a plant's own space: unscaled, turned so its fan lies along the wall
fn fucusLocal(p: vec3f, i: i32) -> vec3f {
  let K = FUCUS[i];
  var q = (p - vec3f(K.x, sandH(K.xy) - 0.008, K.y)) / (SC * K.z);
  // a fish going by pushes it over, the top the most
  let up = max(q.y, 0.0);
  q = vec3f(q.x - u.sway[i].x * up * up, q.y, q.z - u.sway[i].y * up * up);
  let yaw = atan2(K.y, K.x) + 1.5708 + (hash11(K.w * 5.3) - 0.5) * 0.9;
  return vec3f(rot2(q.xz, yaw), q.y).xzy;
}

// Spiked water-milfoil (Myriophyllum spicatum): long thin stems with a whorl of four feathered leaves
// every few millimetres. The feathers are finer than a pixel and far too many to march.
const MF_N: i32 = 6;
// stems: root x, z, length, seed
const MF: array<vec4f, 6> = array<vec4f, 6>(
  vec4f(-0.310, -0.020, 1.02, 1.0),
  vec4f(-0.295, -0.045, 0.78, 2.0),
  vec4f(-0.325,  0.005, 0.56, 3.0),
  vec4f( 0.110,  0.310, 0.88, 4.0),
  vec4f( 0.135,  0.295, 0.62, 5.0),
  vec4f( 0.085,  0.320, 0.44, 6.0),
);
const MF_R: f32 = 0.068;   // how far a leaf reaches
const MF_GAP: f32 = 0.042;  // from whorl to whorl

struct MfStem {
  root: vec3f,
  lean: vec2f,  // sideways per unit of height
  bend: vec2f,  // sideways per unit of height squared: the droop and the water's push
  len: f32,
  seed: f32,
};

fn mfStem(K: vec4f, clump: i32) -> MfStem {
  var s: MfStem;
  s.root = vec3f(K.x, sandH(K.xy) - 0.01, K.y);
  // it ends where a whorl ends, so the last one is whole
  s.len = (ceil(K.z / MF_GAP + K.w * 0.37) - K.w * 0.37) * MF_GAP;
  s.seed = K.w;
  let hv = vec2f(hash11(K.w * 3.7 + 1.0), hash11(K.w * 5.1 + 2.0)) - 0.5;
  // toward the middle of the cup, each its own way
  s.lean = -normalize(K.xy) * 0.10 + hv * 0.26;
  let t = u.time;
  s.bend = (vec2f(hv.y, -hv.x) * 0.16 + vec2f(sin(t * 0.6 + K.w * 2.0), cos(t * 0.5 + K.w * 3.1)) * 0.06) / K.z
    + u.sway[6 + clump].xy;
  return s;
}

fn mfCentre(s: MfStem, h: f32) -> vec2f {
  return s.root.xz + s.lean * h + s.bend * h * h;
}

// one pair of leaves of a whorl, seen from the side. x: sideways from the stem, f: 0..1 up the whorl's
// cell, fac: how much of the leaf's length this view leaves. Returns cover and how far out along the leaf
fn mfLeaf(x: f32, f: f32, reach: f32, fac: f32, tilt: f32, px: f32) -> vec2f {
  let rn = x / (reach * max(fac, 0.08));
  if (rn > 1.0) { return vec2f(0.0); }
  let rt = rn * reach; // along the leaf itself
  // it leaves the stem a little above its node and arches out: e is the height over its rib
  let e = (f - 0.15) * MF_GAP - rt * (tilt - 0.3 * rn);
  // threads leave the rib forward on both sides, longest in the middle of the leaf
  let ext = 0.017 * sqrt(max(sin(3.1416 * pow(rn, 0.75)), 0.0));
  let w0 = 0.00055;
  let w = max(w0, px * 0.75);
  // never closer than can be told apart: a leaf seen end on keeps a few threads, it does not fill in
  let pg = max(reach / 8.0 * fac, w * 4.0);
  let dl = abs(fract((x - abs(e) * fac) / pg) - 0.5) * pg * 0.7;
  let thread = (1.0 - smoothstep(w * 0.5, w * 1.5, dl)) * (1.0 - smoothstep(ext * 0.85, ext, abs(e)));
  let rib = 1.0 - smoothstep(w * 0.8, w * 1.8, abs(e));
  // a thread thinner than a pixel fades, except in the pixel look, where it keeps its pixel
  return vec2f(max(thread, rib) * max(min(w0 / w * 4.0, 1.0), 0.8 * u.pixel) * mix(0.6, 1.0, fac), rn);
}

// what the milfoil lays over a ray up to tmax: colour (already weighted) and cover. No march: each stem
// is a card that turns to face the ray, and the turn of each whorl shortens its leaves as it would
fn milfoil(ro: vec3f, rd: vec3f, tmax: f32) -> vec4f {
  var col = vec3f(0.0);
  var cover = 0.0;
  let dxz = rd.xz;
  let dd = dot(dxz, dxz);
  if (dd < 1e-4) { return vec4f(0.0); }
  let view = atan2(dxz.y, dxz.x);
  for (var i = 0; i < MF_N; i++) {
    let K = MF[i];
    // a tall ball first: most rays pass every stem by
    let mid = vec3f(K.x, 0.2 + K.z * 0.5, K.y) - ro;
    let along = dot(mid, rd);
    let reachB = K.z * 0.5 + 0.2;
    if (dot(mid, mid) - along * along > reachB * reachB) { continue; }
    let s = mfStem(K, i / 3);
    // where the ray passes the stem nearest, seen from above
    var c = s.root.xz;
    var tS = dot(c - ro.xz, dxz) / dd;
    for (var k = 0; k < 2; k++) {
      c = mfCentre(s, clamp(ro.y + rd.y * tS - s.root.y, 0.0, s.len));
      tS = dot(c - ro.xz, dxz) / dd;
    }
    if (tS < 0.0 || tS > tmax) { continue; }
    let pS = ro + rd * tS;
    let h = pS.y - s.root.y;
    if (h < 0.0 || h > s.len) { continue; }
    let off = pS.xz - mfCentre(s, h);
    let x = length(off);
    let side = sign(dxz.x * off.y - dxz.y * off.x);
    if (x > MF_R * 1.3) { continue; }
    let px = length(pS - u.camPos) * 2.0 * u.fovTan / u.res.y;
    let up = h / s.len;

    // the stem
    let rs = 0.0030 * (1.0 - 0.5 * up);
    let rsE = max(rs, px * 0.6);
    let stem = (1.0 - smoothstep(rsE * 0.6, rsE * 1.4, x)) * max(min(rs / rsE * 1.5, 1.0), u.pixel);
    let stemCol = mix(vec3f(0.50, 0.30, 0.20), vec3f(0.74, 0.50, 0.36), up);

    // its whorl here: four leaves, two pairs at right angles, each whorl turned from the last
    let sv = h / MF_GAP + s.seed * 0.37;
    let cell = floor(sv);
    let hc = hash11(cell * 1.7 + s.seed * 9.1);
    // the lowest whorls have dropped, the youngest at the tip are short
    // no two leaves alike: each side of each whorl has its own length and lift
    let hs = hash11(cell * 3.3 + side * 1.9 + s.seed * 4.7);
    let tilt = 0.42 + 0.22 * hs;
    let reach = MF_R * (0.65 + 0.2 * hc + 0.15 * hs) * smoothstep(0.02, 0.14, h) * (0.35 + 0.65 * smoothstep(s.len, s.len - 0.16, h));
    let turn = cell * 0.9 + s.seed - view;
    let la = mfLeaf(x, fract(sv), reach, abs(sin(turn)), tilt, px);
    let lb = mfLeaf(x, fract(sv), reach * 0.9, abs(cos(turn)), tilt + 0.1, px);
    let leaf = 1.0 - (1.0 - la.x) * (1.0 - lb.x);
    let leafCol = mix(vec3f(0.24, 0.33, 0.06), vec3f(0.44, 0.50, 0.12), max(la.y, lb.y)) * (0.75 + 0.45 * up);

    col += (1.0 - cover) * stem * stemCol;
    cover += (1.0 - cover) * stem;
    col += (1.0 - cover) * leaf * leafCol;
    cover += (1.0 - cover) * leaf;
    if (cover > 0.98) { break; }
  }
  return vec4f(col, cover);
}

fn sdBubbles(p: vec3f) -> f32 {
  var d = 1e3;
  for (var i = 0; i < 2; i++) {
    let base = select(vec2f(-0.10, 0.20), vec2f(0.09, 0.06), i == 1);
    let speed = select(0.20, 0.34, i == 1);
    let gap = select(0.34, 0.21, i == 1);
    let hd = length(p.xz - base);
    if (hd > 0.1) {
      d = min(d, hd - 0.05);
      continue;
    }
    let yy = p.y - u.time * speed - f32(i) * 0.13;
    let cell = floor(yy / gap);
    let fy = yy - (cell + 0.5) * gap;
    let wob = vec2f(sin(cell * 2.1 + p.y * 7.0), cos(cell * 1.3 + p.y * 6.0)) * 0.014 * SC;
    let r = (0.010 + 0.010 * fract(sin(cell * 12.9898 + f32(i) * 4.1) * 43758.5453)) * SC;
    var db = length(vec3f(p.x - base.x - wob.x, fy, p.z - base.y - wob.y)) - r;
    db = max(db, max(0.26 - p.y, p.y - (WY - 0.03)));
    d = min(d, min(db * 0.8, 0.06));
  }
  return d;
}

// The bubbles blown down the straw. Too many to march and nothing solid about them: each is looked at once
// along the ray, where the ray passes it nearest, and laid over what is behind as a rim of light. A bubble
// is not a ball: the big ones are pressed flat by their own rise, flatter below than above, and all of them
// wobble. Returns colour (already weighted) and cover.
const BLOWN_N: i32 = 160;

fn blown(ro: vec3f, rd: vec3f, tmax: f32) -> vec4f {
  if (u.blow.y < 0.5) { return vec4f(0.0); }
  // the column they rise in, seen from above: most rays pass it by
  let oc = u.blow.zw - ro.xz;
  let dd = dot(rd.xz, rd.xz);
  let across = oc.x * rd.z - oc.y * rd.x;
  if (dd > 1e-5 && across * across > 0.30 * 0.30 * dd) { return vec4f(0.0); }
  var col = vec3f(0.0);
  var cover = 0.0;
  let hv = normalize(SUN - rd);
  for (var i = 0; i < BLOWN_N; i++) {
    let B = u.blown[i];
    if (B.w <= 0.0) { continue; }
    let c = B.xyz - ro;
    let along = dot(c, rd);
    if (along < 0.0 || along > tmax) { continue; }
    let off = dot(c, c) - along * along;
    if (off > B.w * B.w * 2.6) { continue; }
    // its shape now: wider than tall, more so the bigger, breathing
    let fi = f32(i);
    let big = clamp((B.w - 0.008) * 30.0, 0.0, 1.0);
    let flat = 0.03 + 0.20 * big + (0.04 + 0.05 * big) * sin(u.time * 13.0 + fi * 2.4);
    let wide = B.w * (1.0 + flat);
    let tall = B.w / (1.0 + flat);
    // the ray in a space where the bubble is a unit ball
    let sc = vec3f(1.0 / wide, 1.0 / tall, 1.0 / wide);
    let o = -c * sc;
    let d = rd * sc;
    let tn = -dot(o, d) / dot(d, d);
    var m = o + d * tn;
    // it rocks as it climbs, and its underside is flatter the bigger it is: a cap, not a ball
    m.y += dot(m.xz, vec2f(cos(fi * 1.9), sin(fi * 1.9))) * (0.10 + 0.30 * big) * sin(u.time * 8.0 + fi * 1.7);
    if (m.y < 0.0) { m.y *= 1.0 + 0.7 * big; }
    let rho = length(m);
    // never thinner than a pixel can show
    let px = along * 2.0 * u.fovTan / u.res.y;
    let grow = max(1.0, px * 0.8 / B.w);
    let rr = rho / grow;
    if (rr >= 1.0) { continue; }
    let seen = 1.0 / (grow * grow);
    // which way its skin faces where the ray meets it
    let n = normalize(m * sc - rd * sqrt(max(1.0 - rr * rr, 0.0)) * (1.0 / B.w));
    let up = m.y / max(rho, 1e-4);
    // Air under water is a mirror at a glance. Big enough to see: a dark skin round it, the sky as a bright
    // crescent in its crown, a glint. Smaller than that: a white speck
    let shows = smoothstep(1.5, 5.0, B.w / px);
    let rim = smoothstep(0.58, 0.92, rr);
    let edge = 1.0 - smoothstep(0.9, 1.0, rr);
    let crown = smoothstep(0.30, 0.62, rr) * (1.0 - smoothstep(0.66, 0.86, rr)) * smoothstep(0.05, 0.75, up);
    let belly = smoothstep(0.2, 0.7, rr) * smoothstep(0.1, 0.8, -up);
    var c3 = mix(vec3f(0.84, 0.97, 0.99), mix(vec3f(1.0), vec3f(0.33, 0.66, 0.76), shows), rim);
    c3 = mix(c3, vec3f(0.62, 0.86, 0.92), belly * 0.5 * shows);
    c3 = mix(c3, vec3f(1.0), crown * shows);
    c3 += vec3f(1.0) * pow(max(dot(n, hv), 0.0), 40.0) * 1.2;
    let body = mix(0.6, 0.30 + 0.20 * belly, shows);
    let al = min(body + 0.62 * rim + 0.7 * crown * shows, 0.94) * edge * mix(seen, max(seen, 0.7), u.pixel);
    col += (1.0 - cover) * al * c3;
    cover += (1.0 - cover) * al;
    if (cover > 0.97) { break; }
  }
  return vec4f(col, cover);
}

// Sand thrown up into the water: a few clouds of grains, gathered along the ray like the other hazes. A cloud
// is thick while it is small, thins as it spreads, and is gone by the time it is wide
fn sandPuff(ro: vec3f, rd: vec3f, tmax: f32) -> vec4f {
  if (u.odd.y < 0.5) { return vec4f(0.0); }
  var clear = 1.0;
  for (var i = 0; i < 8; i++) {
    let P = u.puff[i];
    if (P.w <= 0.0) { continue; }
    let m = ro + rd * clamp(dot(P.xyz - ro, rd), 0.0, tmax);
    let off = m - P.xyz;
    let d2 = dot(off, off) / (P.w * P.w);
    if (d2 > 4.0) { continue; }
    let thick = smoothstep(0.010, 0.03, P.w) * (1.0 - smoothstep(0.07, 0.14, P.w));
    // grains, not smoke
    let grain = smoothstep(0.42, 0.74, noise3(m * 170.0 + vec3f(0.0, u.time * 0.5, f32(i))));
    let wisp = noise3(m * 38.0 - vec3f(0.0, u.time * 0.25, f32(i) * 3.0));
    clear *= 1.0 - min(exp(-d2 * 1.5) * thick * (0.25 + 1.2 * grain) * (0.5 + wisp), 0.95);
  }
  return vec4f(vec3f(0.98, 0.84, 0.60) * (1.0 - clear), 1.0 - clear);
}

// everything in the cup that is a thing
fn mapObjs(p: vec3f) -> vec2f {
  var res = vec2f((p.y - sandH(p.xz)) * 0.8, ID_SAND);
  res = opU(res, vec2f(sdStrawIn(p), ID_STRAW));
  if (p.y < WY + 0.05) {
    res = opU(res, vec2f(sdRock(p), ID_ROCK));
    res = opU(res, vec2f(sdShell(p), ID_SHELL));
    res = opU(res, vec2f(sdClam(p), ID_CLAM));
    for (var i = 0; i < FISH_N; i++) {
      let A = u.fish[i * 3];
      if (A.w <= 0.0) { continue; }
      let ball = length(p - A.xyz) - 0.19 * SC * A.w;
      if (ball > 0.05) {
        res = opU(res, vec2f(ball, ID_FISH));
        continue;
      }
      let fq = fishLocal(p, i);
      var fd = 0.0;
      if (i == 2) { fd = sdFlat(fq, u.fish[i * 3 + 2]); } else { fd = sdFish(fq, u.fish[i * 3 + 2]); }
      res = opU(res, vec2f(fd * SC * A.w, ID_FISH));
    }
    res = opU(res, vec2f(sdBubbles(p), ID_BUBBLE));
    for (var i = 0; i < FUCUS_N; i++) {
      let K = FUCUS[i];
      let sz = SC * K.z;
      // a cheap ball round the plant first: turning the point into its space is not free
      let ball = length(p - vec3f(K.x, 0.20 + 0.36 * sz, K.y)) - 0.76 * sz;
      if (ball > 0.06) {
        res = opU(res, vec2f(ball, ID_KELP + f32(i)));
        continue;
      }
      res = opU(res, vec2f(fucus(fucusLocal(p, i), K.w).d * sz, ID_KELP + f32(i)));
    }
  }
  return res;
}

fn waterH(xz: vec2f) -> f32 {
  let t = u.time;
  var h = WY + 0.004 * sin(xz.x * 11.0 + t * 1.7) + 0.003 * sin(xz.y * 14.0 - t * 2.1 + xz.x * 5.0);
  // where bubbles break it: rings going out from the straw, and a chop across them
  if (u.blow.x > 0.002) {
    let r = length(xz - u.blow.zw);
    h += u.blow.x * exp(-r * 3.6) * (0.012 * sin(r * 46.0 - t * 11.0) + 0.013 * sin(xz.x * 31.0 + t * 9.0) * sin(xz.y * 29.0 - t * 10.0));
  }
  return h;
}

fn waterNormal(xz: vec2f) -> vec3f {
  let e = 0.01;
  let h = waterH(xz);
  return normalize(vec3f(h - waterH(xz + vec2f(e, 0.0)), e, h - waterH(xz + vec2f(0.0, e))));
}

// the things, the wall and the water surface. medium: 1 in water, 0 in air
fn mapIn(p: vec3f, medium: f32) -> vec2f {
  var res = vec2f(-sdCup(p), ID_WALL);
  let up = waterH(p.xz) - p.y;
  res = opU(res, vec2f(select(-up, up, medium > 0.5) * 0.9, ID_SURF));
  return opU(res, mapObjs(p));
}

fn marchIn(ro: vec3f, rd: vec3f, medium: f32) -> vec2f {
  var t = 0.0;
  for (var i = 0; i < 110; i++) {
    let h = mapIn(ro + rd * t, medium);
    if (h.x < 0.0006) { return vec2f(t, h.y); }
    t += h.x;
    if (t > 3.5) { break; }
  }
  return vec2f(t, ID_WALL);
}

fn nrmObjs(p: vec3f) -> vec3f {
  let e = vec2f(0.0007, -0.0007);
  return normalize(
    e.xyy * mapObjs(p + e.xyy).x + e.yyx * mapObjs(p + e.yyx).x +
    e.yxy * mapObjs(p + e.yxy).x + e.xxx * mapObjs(p + e.xxx).x);
}

fn shadowIn(ro: vec3f) -> f32 {
  var res = 1.0;
  var t = 0.01;
  for (var i = 0; i < 20; i++) {
    let p = ro + SUN * t;
    if (p.y > WY) { break; }
    let d = mapObjs(p).x;
    res = min(res, 9.0 * d / t);
    t += clamp(d, 0.008, 0.09);
    if (res < 0.02) { break; }
  }
  return clamp(res, 0.0, 1.0);
}

fn aoIn(p: vec3f, n: vec3f) -> f32 {
  var o = 0.0;
  var w = 1.0;
  for (var i = 1; i <= 4; i++) {
    let h = 0.016 * SC * f32(i);
    o += (h - mapObjs(p + n * h).x) * w;
    w *= 0.7;
  }
  return clamp(1.0 - 5.0 / SC * o, 0.0, 1.0);
}

// cut > 0.5: the sand seen in section against the wall, lit as the wall is, not as the bed
fn shadeIn(p: vec3f, rd: vec3f, id: f32, cut: f32, nCut: vec3f) -> vec3f {
  var n = nrmObjs(p);
  if (cut > 0.5) { n = nCut; }
  var alb = vec3f(0.8);
  var gloss = 0.1;
  var shin = 40.0;
  var glow = 0.0;
  var thin = vec3f(0.0);

  if (id < ID_SAND + 0.5) {
    let g = noise3(p * 110.0);
    let g2 = noise3(p * 36.0 + 7.0);
    alb = mix(vec3f(0.80, 0.62, 0.40), vec3f(0.95, 0.82, 0.60), g) * (0.88 + 0.24 * g2);
    alb = mix(alb, vec3f(1.0, 0.62, 0.55), smoothstep(0.83, 0.9, noise3(p * 190.0 + 3.0)) * 0.7);
    gloss = 0.25 * smoothstep(0.7, 0.9, g);
    shin = 90.0;
    if (cut > 0.5) {
      // layers, the way sand settles in a jar
      let depth = sandH(p.xz) - p.y;
      let band = 0.5 + 0.5 * sin(depth * 95.0 + 1.2 * sin(atan2(p.z, p.x) * 3.0) + g2 * 2.0);
      alb = mix(alb, vec3f(1.0, 0.80, 0.66), smoothstep(0.55, 0.9, band) * 0.6);
      alb *= 1.0 - 0.12 * smoothstep(0.0, 0.16, depth);
      // through the base: the flatfish that lies under the sand, its eyes against the glass
      let A = u.fish[6];
      if (nCut.y < -0.5 && A.w > 0.0) {
        let q = fishLocal(vec3f(p.x, A.y, p.z), 2);
        if (length(q) < 0.3) {
          let d = sdFlat(q, u.fish[8]) / 0.7;
          let there = smoothstep(0.20, 0.08, A.y);
          let skin = flatSkin(vec3f(q.x, -0.02, q.z));
          // the hollow it has pressed, then the fish itself, a few grains still on it
          alb *= 1.0 - 0.30 * there * smoothstep(0.035, 0.0, d);
          alb = mix(alb, skin.alb, there * smoothstep(0.003, -0.003, d) * (0.82 + 0.18 * smoothstep(0.75, 0.6, g)));
          glow = skin.glow * there * step(d, 0.0);
        }
      }
    }
  } else if (id < ID_ROCK + 0.5) {
    let q = rockLocal(p);
    let g = noise3(q * 26.0);
    alb = mix(vec3f(0.56, 0.54, 0.66), vec3f(0.74, 0.72, 0.80), g);
    // moss on top
    let moss = smoothstep(0.35, 0.8, n.y + (noise3(q * 40.0) - 0.5) * 0.7) * smoothstep(-0.03, 0.05, q.y);
    alb = mix(alb, vec3f(0.42, 0.72, 0.36), moss * 0.85);
    gloss = 0.15;
  } else if (id < ID_SHELL + 0.5) {
    let q = shellLocal(p);
    let ax = vec3f(0.799, 0.449, -0.400);
    let along = dot(q, ax);
    let side = q - ax * along;
    let ang = atan2(side.y, side.z - side.x);
    let stripe = 0.5 + 0.5 * sin(along * 150.0 + ang * 2.0);
    alb = mix(vec3f(1.0, 0.86, 0.80), vec3f(1.0, 0.52, 0.56), smoothstep(0.35, 0.75, stripe));
    gloss = 0.7;
    shin = 60.0;
  } else if (id < ID_STRAW + 0.5) {
    alb = strawColor(strawLocal(p));
    gloss = 0.6;
    shin = 70.0;
  } else if (id < ID_FISH + 0.5) {
    // whichever is nearest
    var fi = 0;
    var best = 1e9;
    for (var i = 0; i < FISH_N; i++) {
      let A = u.fish[i * 3];
      if (A.w <= 0.0) { continue; }
      let dd = length(p - A.xyz) / A.w;
      if (dd < best) {
        best = dd;
        fi = i;
      }
    }
    let skin = fishSkin(fishLocal(p, fi), u.fish[fi * 3 + 2].w);
    alb = skin.alb;
    gloss = skin.gloss;
    shin = skin.shin;
    glow = skin.glow;
  } else if (id < ID_BUBBLE + 0.5) {
    alb = vec3f(0.75, 0.97, 1.0);
    gloss = 1.4;
    shin = 90.0;
    glow = 0.35 + 0.9 * pow(1.0 - max(dot(n, -rd), 0.0), 2.0);
  } else if (id < ID_CLAM + 0.5) {
    let q = clamLocal(p);
    let a = u.odd.x * CLAM_GAPE;
    let m = clamTurn(q, a * 0.5);
    let qe = clamEye(m);
    // the valve this is on: above or below the middle of the gap
    var v = vec3f(q.x, -q.y, q.z);
    if (m.y > 0.0) { v = clamTurn(q, a); }
    if (length(qe) < 0.0235) {
      // an eye, looking out of the mouth
      let pd = normalize(vec3f(1.0, 0.22, -0.25)) * 0.022;
      alb = mix(vec3f(1.0), vec3f(0.03, 0.03, 0.05), smoothstep(0.0165, 0.0145, length(qe - pd)));
      let glint = smoothstep(0.0065, 0.005, length(qe - pd - vec3f(0.0, 0.008, 0.004)));
      alb = mix(alb, vec3f(1.0), glint);
      glow = glint * 0.6;
      gloss = 0.9;
      shin = 120.0;
    } else if (sdEllipsoid(m, vec3f(0.076, 0.008 + 0.020 * u.odd.x, 0.086)) < 0.004) {
      // the soft of it
      alb = vec3f(1.0, 0.56, 0.50);
      gloss = 0.5;
    } else {
      let fan = vec2f(v.x - CLAM_HINGE, v.z);
      let rib = 0.5 + 0.5 * cos(atan2(fan.y, fan.x) * 13.0);
      let ring = 0.5 + 0.5 * sin(length(fan) * 150.0);
      alb = mix(vec3f(0.80, 0.62, 0.98), vec3f(1.0, 0.90, 0.97), smoothstep(0.2, 0.75, rib));
      alb *= 0.93 + 0.07 * ring;
      // inside, and along the lip, mother of pearl
      let inner = sdEllipsoid(v, CLAM_R * vec3f(0.88, 0.78, 0.88));
      alb = mix(alb, vec3f(1.0, 0.90, 0.88), smoothstep(0.006, 0.0, inner));
      gloss = 0.7;
      shin = 60.0;
    }
  } else {
    let ki = i32(id - ID_KELP + 0.5);
    let K = FUCUS[ki];
    let q = fucusLocal(p, ki);
    let c = textureSampleLevel(frondCol, linearSamp, fucus(q, K.w).uv, 0.0);
    alb = c.rgb;
    gloss = mix(0.22, 0.9, c.a);
    shin = mix(30.0, 110.0, c.a);
    // a thin blade lets the light through
    thin = alb * vec3f(1.5, 1.15, 0.6) * mix(0.9, 0.35, c.a);
  }

  let ndl = dot(n, SUN);
  let wrap = clamp(ndl * 0.6 + 0.4, 0.0, 1.0);
  var sh = 1.0;
  var ao = 1.0;
  if (cut < 0.5) {
    sh = mix(0.3, 1.0, shadowIn(p + n * 0.004));
    ao = aoIn(p, n);
  }
  var sun = vec3f(1.0, 0.96, 0.88) * 1.15 * wrap * sh;
  if (cut > 0.5) {
    sun = vec3f(1.0, 0.96, 0.88) * (0.85 + 0.45 * wrap);
  } else if (p.y < WY) {
    let cuv = (p.xz + SUN.xz * ((WY - p.y) / SUN.y)) * 3.3;
    sun *= 0.5 + 1.9 * causticRGB(cuv);
  }
  let amb = mix(vec3f(0.30, 0.50, 0.58), vec3f(0.80, 0.97, 1.0), n.y * 0.5 + 0.5) * 0.46 * ao;
  var col = alb * (sun + amb + glow);
  col += thin * sun * (max(-ndl, 0.0) * 0.9 + 0.12) / max(wrap, 0.25);
  let hv = normalize(SUN - rd);
  col += gloss * pow(max(dot(n, hv), 0.0), shin) * sh;
  col += gloss * 0.22 * pow(1.0 - max(dot(n, -rd), 0.0), 3.0) * vec3f(0.8, 0.95, 1.0);
  return col;
}

// ---------------------------------------------------------------- outside the cup

fn cupShadow(fp: vec3f) -> f32 {
  var res = 1.0;
  var t = 0.03;
  for (var i = 0; i < 24; i++) {
    let p = fp + SUN * t;
    var d = sdCup(p);
    let ps = strawLocal(p);
    d = min(d, sdRound2(length(ps.xz) - STRAW_R, max(H - ps.y, ps.y - STRAW_TOP), 0.004));
    res = min(res, 7.0 * d / t);
    t += clamp(d, 0.02, 0.2);
    if (res < 0.005 || t > 3.4) { break; }
  }
  return clamp(res, 0.0, 1.0);
}

fn shadeFloor(fp: vec3f) -> vec3f {
  let r = length(fp.xz);
  var col = BG_LOW;
  if (r < 4.5) {
    let s = cupShadow(fp);
    // light that went through the water lands in the shadow: tinted, and gathered along its middle
    let axis = normalize(-SUN.xz);
    let along = dot(fp.xz, axis);
    let lat = fp.x * axis.y - fp.z * axis.x;
    let focus = exp(-lat * lat * 26.0) * smoothstep(0.15, 0.6, along) * smoothstep(1.5, 0.7, along);
    let ca = caustic(fp.xz * 2.6 + 3.0, u.time * 0.5 + 9.0);
    let through = vec3f(0.60, 0.74, 0.80) + vec3f(0.75, 1.0, 0.95) * (0.16 + 0.5 * ca) * focus;
    // Light that lands close to the cup came in low, through the sand, and the sand lets nothing through:
    // its shadow is plain. The water's colour starts where the light cleared the sand at the wall
    let reach = along - sqrt(max(R0 * R0 - lat * lat, 0.0));
    let wet = smoothstep(0.15, 0.27, reach * SUN.y / length(SUN.xz));
    col = mix(mix(BG_LOW * vec3f(0.86, 0.82, 0.86), through, wet), BG_LOW, s);
    col *= 1.0 - 0.4 * exp(-max(r - R0, 0.0) * 9.0);
  }
  return col;
}

fn shadeStrawOut(p0: vec3f, rd: vec3f, cap: f32) -> vec3f {
  let p = strawLocal(p0);
  var n = normalize(vec3f(p.x, 0.0, p.z));
  var alb = strawColor(p);
  if (cap > 0.5) {
    n = vec3f(0.0, 1.0, 0.0);
    alb = mix(alb * 0.25, alb, smoothstep(STRAW_R * 0.70, STRAW_R * 0.82, length(p.xz)));
  }
  n = strawOut(n);
  let wrap = clamp(dot(n, SUN) * 0.6 + 0.4, 0.0, 1.0);
  var col = alb * (vec3f(1.0, 0.96, 0.88) * 1.3 * wrap + vec3f(0.95, 0.80, 0.78) * 0.45);
  let hv = normalize(SUN - rd);
  col += 0.6 * pow(max(dot(n, hv), 0.0), 60.0);
  col += 0.3 * pow(1.0 - max(dot(n, -rd), 0.0), 3.0);
  return col;
}

// the floor, the backdrop and the top of the straw: all there is outside the cup
fn shadeOutside(ro: vec3f, rd: vec3f) -> vec3f {
  var col = backdrop(rd);
  var tHit = 1e5;
  // seen from under it the floor is not there: the cup stands on nothing, and its base shows
  if (rd.y < -0.0005 && ro.y > -0.02) {
    tHit = max(-ro.y / rd.y, 0.0);
    col = shadeFloor(ro + rd * tHit);
  }
  let ts = hitStrawTop(ro, rd);
  if (ts.x > 0.0 && ts.x < tHit) {
    col = shadeStrawOut(ro + rd * ts.x, rd, ts.y);
  }
  return col;
}

// ---------------------------------------------------------------- through the cup

fn traceCup(hit: vec3f, rd0: vec3f, n0: vec3f) -> vec3f {
  var medium = select(0.0, 1.0, hit.y < WY);
  var rd = rd0;
  if (medium > 0.5) { rd = refract(rd0, n0, 1.0 / IOR); }
  var p = hit - n0 * 0.006;
  var trans = vec3f(1.0);
  var col = vec3f(0.0);
  var fog = vec3f(0.0); // the water's own colour, gathered along the way
  var done = false;

  for (var b = 0; b < 5; b++) {
    let h = marchIn(p, rd, medium);
    let hp = p + rd * h.x;
    if (medium > 0.5) {
      // the hair algae and the milfoil hang in the water in front of whatever the leg ends on
      let sl = slick(p, rd, h.x);
      let mf = milfoil(p, rd, h.x);
      let bl = blown(p, rd, h.x);
      var haze = vec4f(sl.rgb + (1.0 - sl.a) * mf.rgb, 1.0 - (1.0 - sl.a) * (1.0 - mf.a));
      haze = vec4f(bl.rgb + (1.0 - bl.a) * haze.rgb, 1.0 - (1.0 - bl.a) * (1.0 - haze.a));
      let sp = sandPuff(p, rd, h.x);
      haze = vec4f(sp.rgb + (1.0 - sp.a) * haze.rgb, 1.0 - (1.0 - sp.a) * (1.0 - haze.a));
      col += trans * haze.rgb;
      fog += trans * (1.0 - exp(-h.x * 0.9)) * WATER_SCATTER * 0.7 * (1.0 - 0.6 * haze.a);
      trans *= exp(-WATER_ABS * h.x) * (1.0 - haze.a);
    }
    if (h.y < ID_WALL + 0.5) {
      let nOut = cupNormal(hp);
      var rdo = rd;
      if (medium > 0.5) {
        rdo = refract(rd, -nOut, IOR);
        if (dot(rdo, rdo) < 0.01) {
          // caught inside: the wall is a mirror from here
          rd = reflect(rd, -nOut);
          p = hp - nOut * 0.004;
          continue;
        }
      }
      var oc = shadeOutside(hp + nOut * 0.004, rdo);
      if (hp.y > H - 0.015) {
        // the lid is a little milky, more so at a glance
        let milk = mix(0.08, 0.34, pow(1.0 - abs(dot(nOut, rdo)), 2.0));
        oc = mix(oc, vec3f(0.97, 0.95, 0.95) * (0.78 + 0.35 * max(dot(nOut, SUN), 0.0)), milk);
      }
      col += trans * oc;
      done = true;
      break;
    } else if (h.y < ID_SURF + 0.5) {
      let ns = waterNormal(hp.xz);
      if (medium < 0.5) {
        let f = 0.02 + 0.98 * pow(1.0 - max(dot(-rd, ns), 0.0), 5.0);
        col += trans * f * env(reflect(rd, ns));
        trans *= 1.0 - f;
        rd = refract(rd, ns, 1.0 / IOR);
        medium = 1.0;
      } else {
        let r2 = refract(rd, -ns, IOR);
        if (dot(r2, r2) < 0.01) {
          rd = reflect(rd, -ns);
          trans *= 0.97;
        } else {
          rd = r2;
          medium = 0.0;
        }
      }
      p = hp + rd * 0.006;
      continue;
    } else {
      let cut = select(0.0, 1.0, b == 0 && h.x < 0.004 && h.y < ID_SAND + 0.5);
      col += trans * shadeIn(hp, rd, h.y, cut, n0);
      // things keep their colour: only a little of the haze lies over them
      fog *= 0.4;
      done = true;
      break;
    }
  }
  if (!done) { col += trans * WATER_SCATTER * 0.6; }
  return col + fog;
}

// one plant alone on white, lit flat from the front: the shot the reference was taken in
fn renderStudy(ro: vec3f, rd: vec3f) -> vec3f {
  let seed = u.pad1;
  var t = 0.0;
  var hit = false;
  for (var i = 0; i < 160; i++) {
    let d = fucus(ro + rd * t, seed).d;
    if (d < 0.0005) { hit = true; break; }
    t += d;
    if (t > 12.0) { break; }
  }
  if (!hit) { return vec3f(1.0); }
  let p = ro + rd * t;
  let e = vec2f(0.0008, -0.0008);
  let n = normalize(
    e.xyy * fucus(p + e.xyy, seed).d + e.yyx * fucus(p + e.yyx, seed).d +
    e.yxy * fucus(p + e.yxy, seed).d + e.xxx * fucus(p + e.xxx, seed).d);
  let c = textureSampleLevel(frondCol, linearSamp, fucus(p, seed).uv, 0.0);
  let alb = c.rgb;
  let L = normalize(vec3f(0.35, 0.6, 0.72));
  let ndl = dot(n, L);
  var col = alb * (1.0 * clamp(ndl * 0.6 + 0.4, 0.0, 1.0) + 0.45);
  // lit from behind as well, as on a light table
  col += alb * vec3f(1.5, 1.15, 0.6) * mix(0.9, 0.35, c.a) * 0.25;
  col += mix(0.22, 0.9, c.a) * pow(max(dot(n, normalize(L - rd)), 0.0), mix(30.0, 110.0, c.a));
  return col;
}

// the stone and its tuft alone on white
fn renderStudySlick(ro: vec3f, rd: vec3f) -> vec3f {
  var t = 0.0;
  var hit = false;
  for (var i = 0; i < 90; i++) {
    let d = sdRockQ(ro + rd * t);
    if (d < 0.0005) { hit = true; break; }
    t += d;
    if (t > 12.0) { break; }
  }
  var col = vec3f(1.0);
  if (hit) {
    let p = ro + rd * t;
    let e = vec2f(0.001, -0.001);
    let n = normalize(
      e.xyy * sdRockQ(p + e.xyy) + e.yyx * sdRockQ(p + e.yyx) +
      e.yxy * sdRockQ(p + e.yxy) + e.xxx * sdRockQ(p + e.xxx));
    let alb = mix(vec3f(0.56, 0.54, 0.66), vec3f(0.74, 0.72, 0.80), noise3(p * 26.0));
    col = alb * (0.45 + 0.75 * clamp(dot(n, normalize(vec3f(0.35, 0.6, 0.72))) * 0.6 + 0.4, 0.0, 1.0));
  }
  let sl = slickRay(ro, rd, select(100.0, t, hit));
  return col * (1.0 - sl.a) + sl.rgb * 1.25;
}

// the first clump of milfoil alone on white
fn renderStudyMilfoil(ro0: vec3f, rd: vec3f) -> vec3f {
  let ro = ro0 + vec3f(MF[0].x, 0.0, MF[0].y);
  let mf = milfoil(ro, rd, 100.0);
  return vec3f(1.0) * (1.0 - mf.a) + mf.rgb;
}

fn render(ro: vec3f, rd: vec3f) -> vec3f {
  let tc = marchCup(ro, rd);
  let ts = hitStrawTop(ro, rd);
  if (tc < 0.0 || (ts.x > 0.0 && ts.x < tc)) {
    return shadeOutside(ro, rd);
  }
  let p = ro + rd * tc;
  let n = cupNormal(p);
  let ndv = max(dot(n, -rd), 0.0);
  var f = 0.04 + 0.96 * pow(1.0 - ndv, 5.0);
  var inner = traceCup(p, rd, n);
  if (p.y > H - 0.015) {
    let milk = mix(0.08, 0.34, pow(1.0 - ndv, 2.0));
    inner = mix(inner, vec3f(0.97, 0.95, 0.95) * (0.78 + 0.35 * max(dot(n, SUN), 0.0)), milk);
    f = min(f * 1.5 + 0.015, 1.0);
  }
  let rr = reflect(rd, n);
  var col = inner * (1.0 - f) + env(rr) * f;
  col += pow(max(dot(rr, SUN), 0.0), 500.0) * 5.0;
  // the plastic thickens toward the outline
  col = mix(col, vec3f(1.0, 0.98, 0.97), pow(1.0 - ndv, 6.0) * 0.25);
  return col;
}

@fragment
fn fs(in: VsOut) -> @location(0) vec4f {
  let aspect = u.res.x / u.res.y;
  let rd = normalize(u.camFwd + u.camRight * (in.ndc.x * aspect * u.fovTan) + u.camUp * (in.ndc.y * u.fovTan));
  var col = vec3f(0.0);
  gJitter = fract(sin(dot(in.pos.xy, vec2f(12.9898, 78.233))) * 43758.5453);
  // in the pixel look the samples are not staggered at all: no grain, no pattern
  if (u.pixel > 0.5) { gJitter = 0.5; }
  if (u.study > 2.5) {
    col = renderStudyMilfoil(u.camPos, rd);
  } else if (u.study > 1.5) {
    col = renderStudySlick(u.camPos, rd);
  } else if (u.study > 0.5) {
    col = renderStudy(u.camPos, rd);
  } else {
    col = render(u.camPos, rd);
  }
  return vec4f(clamp(col, vec3f(0.0), vec3f(12.0)), 1.0);
}
`,In=`// The bladderwrack frond, drawn once into an atlas of four variants (lib.wgsl goes in front of this).
// A frond is a flat strap with a rib down its middle that forks in two, three times over, with air bladders in
// pairs beside the rib and two bare lobes at every tip. The forks are folded: at each one the point is mirrored
// onto one child, so a frond's eight tips cost four straps. Every branch has its own angle and length from a hash
// of its path; the angles and lengths are picked so that no branch grows back across a fold.
// Out: the distance to the outline and the half thickness there (geo), the colour and the bladders (col).

struct BakeVs {
  @builtin(position) pos: vec4f,
  @location(0) uv: vec2f,
};

@vertex
fn vs_bake(@builtin(vertex_index) vid: u32) -> BakeVs {
  var p = array<vec2f, 3>(vec2f(-1.0, -1.0), vec2f(3.0, -1.0), vec2f(-1.0, 3.0));
  var o: BakeVs;
  o.pos = vec4f(p[vid], 0.0, 1.0);
  o.uv = vec2f(p[vid].x * 0.5 + 0.5, 0.5 - p[vid].y * 0.5);
  return o;
}

struct Frond {
  d: f32,        // to the outline, in the frond's plane
  thick: f32,    // half thickness: the blade, its rib, a bladder's dome
  bladder: f32,  // 0 blade, 1 bladder
  lvl: f32,      // 0 at the root, 1 at the tips
  across: f32,   // -1..1 over the strap
  v: f32,        // the branch's own random
};

fn frond(q0: vec2f, seed: f32) -> Frond {
  var o: Frond;
  o.thick = 0.003;
  o.bladder = 0.0;
  o.lvl = 0.0;
  o.across = 0.0;
  o.v = 0.5;
  var q = q0;
  var bid = 1.0;
  var d = 1e3;
  for (var i = 0; i < 4; i++) {
    var h = hash11(seed * 3.3 + 1.0);
    var h2 = hash11(seed * 5.9 + 2.0);
    if (i > 0) {
      bid = bid * 2.0 + step(0.0, q.x);
      h = hash11(bid * 1.37 + seed * 13.1);
      h2 = hash11(bid * 2.71 + seed * 7.3 + 3.0);
      q.x = abs(q.x);
      // the fork: half its angle
      var ang = 0.39 + 0.08 * h;
      if (i == 2) { ang = 0.32 + 0.06 * h; }
      if (i == 3) { ang = 0.27 + 0.08 * h; }
      q = rot2(q, -ang);
    }
    var len = 0.185 + 0.05 * h2;
    if (i == 0) { len = 0.11 + 0.05 * h2; }
    if (i == 3) { len = 0.095 + 0.055 * h2; }
    // an uneven outline: the strap is never the same width twice
    var w = (0.040 + 0.006 * h) * (1.0 + 0.09 * sin(q.y * 29.0 + h * 20.0) + 0.06 * sin(q.y * 67.0 + h2 * 30.0));
    var ribH = 0.0032;
    // the first strap grows out of a thin stipe, the last two are narrow bare lobes
    if (i == 0) { w *= mix(0.22, 0.85, smoothstep(0.0, len, q.y)); }
    if (i == 3) {
      w *= 0.56 - 0.10 * smoothstep(0.0, len, q.y);
      ribH = 0.0015;
    }
    let yy = q.y - clamp(q.y, 0.0, len);
    var ds = length(vec2f(q.x, yy)) - w;
    var thick = 0.003 + ribH * exp(-q.x * q.x / 0.00005);
    var bl = 0.0;
    if (i == 1 || i == 2) {
      // bladders, in pairs up the strap, swelling past its edge. Each side of the rib has its own say:
      // a pair, a single one, or none, and no two the same size
      let gap = 0.084;
      let n = floor((len - 0.05) / gap);
      let k = clamp(round((q.y - 0.05) / gap), 0.0, max(n, 0.0));
      let hb = hash11(bid * 3.1 + k * 7.7 + seed + step(0.0, q.x) * 0.37);
      if (hb > 0.22) {
        let r = vec3f(w * 0.50, 0.036, 0.027) * (0.55 + 0.6 * hb);
        let bq = vec2f(abs(q.x) - w * 0.47, q.y - (0.05 + k * gap + (hb - 0.6) * 0.03));
        let e = length(bq / r.xy);
        bl = smoothstep(1.06, 0.86, e);
        thick = max(thick, r.z * sqrt(max(1.0 - e * e, 0.0)));
        ds = smin(ds, (e - 1.0) * min(r.x, r.y), 0.005);
      }
    }
    if (ds < d) {
      o.thick = thick;
      o.bladder = bl;
      o.lvl = (f32(i) + clamp(q.y / len, 0.0, 1.0)) / 4.0;
      o.across = q.x / w;
      o.v = h;
    }
    d = smin(d, ds, 0.014);
    q.y -= len;
  }
  o.d = d;
  return o;
}

// linear colours off the reference: red-brown where it is old and thick, mustard olive up the straps,
// yellow in the lobes, the bladders a greener, darker olive with a dark seam round each
fn frondColor(f: Frond, q: vec3f) -> vec3f {
  let n1 = noise3(q * 34.0);
  let n2 = noise3(q * 11.0 + 5.0);
  var blade = mix(vec3f(0.11, 0.035, 0.004), vec3f(0.22, 0.135, 0.009), smoothstep(0.06, 0.34, f.lvl + (n2 - 0.5) * 0.25));
  // rust where it is bruised
  blade = mix(blade, vec3f(0.30, 0.10, 0.006), smoothstep(0.62, 0.8, noise3(q * 7.0 + 11.0)) * 0.55);
  blade = mix(blade, vec3f(0.34, 0.245, 0.014), smoothstep(0.70, 0.95, f.lvl + (f.v - 0.5) * 0.12));
  blade *= 0.75 + 0.5 * n1;
  // the rib is darker, the margin thinner and lighter
  blade = mix(blade, blade * vec3f(0.6, 0.5, 0.45), exp(-f.across * f.across * 30.0) * 0.7);
  blade = mix(blade, blade * vec3f(1.5, 1.55, 2.0), smoothstep(0.5, 1.0, abs(f.across)) * 0.7);
  let olive = vec3f(0.165, 0.160, 0.014) * (0.7 + 0.6 * n1) * (0.8 + 0.45 * f.v);
  let col = mix(blade, olive, smoothstep(0.3, 0.8, f.bladder));
  let seam = 1.0 - abs(f.bladder * 2.0 - 1.0);
  return col * (1.0 - 0.32 * smoothstep(0.3, 1.0, seam));
}

struct BakeOut {
  @location(0) geo: vec4f,
  @location(1) col: vec4f,
};

@fragment
fn fs_bake(in: BakeVs) -> BakeOut {
  let t = in.uv * 2.0;
  let tile = floor(t);
  let f = fract(t);
  let q = vec2f((f.x - 0.5) * TILE_W, TILE_Y0 + f.y * TILE_H);
  let seed = 11.0 + (tile.x + tile.y * 2.0) * 17.0;
  let fr = frond(q, seed);
  var o: BakeOut;
  o.geo = vec4f(fr.d, fr.thick, 0.0, 1.0);
  o.col = vec4f(frondColor(fr, vec3f(q, seed)), fr.bladder);
  return o;
}
`,En=`// Bloom (bright pass at quarter size, separable blur) and the composite to the screen.

@group(0) @binding(0) var linearSamp: sampler;
@group(0) @binding(1) var srcTex: texture_2d<f32>;
@group(1) @binding(0) var bloomTex: texture_2d<f32>;

struct PostVsOut {
  @builtin(position) pos: vec4f,
  @location(0) uv: vec2f,
};

@vertex
fn vs_post(@builtin(vertex_index) vid: u32) -> PostVsOut {
  var p = array<vec2f, 3>(vec2f(-1.0, -1.0), vec2f(3.0, -1.0), vec2f(-1.0, 3.0));
  let ndc = p[vid];
  var out: PostVsOut;
  out.pos = vec4f(ndc, 0.0, 1.0);
  out.uv = vec2f(ndc.x * 0.5 + 0.5, 0.5 - ndc.y * 0.5);
  return out;
}

@fragment
fn fs_extract(in: PostVsOut) -> @location(0) vec4f {
  let texel = 1.0 / vec2f(textureDimensions(srcTex));
  let c0 = textureSampleLevel(srcTex, linearSamp, in.uv + vec2f(-texel.x, -texel.y), 0.0).rgb;
  let c1 = textureSampleLevel(srcTex, linearSamp, in.uv + vec2f( texel.x, -texel.y), 0.0).rgb;
  let c2 = textureSampleLevel(srcTex, linearSamp, in.uv + vec2f(-texel.x,  texel.y), 0.0).rgb;
  let c3 = textureSampleLevel(srcTex, linearSamp, in.uv + vec2f( texel.x,  texel.y), 0.0).rgb;
  let c = clamp((c0 + c1 + c2 + c3) * 0.25, vec3f(0.0), vec3f(12.0));
  let lum = dot(c, vec3f(0.2126, 0.7152, 0.0722));
  let thresh = 1.25;
  let knee = 0.35;
  let soft = clamp(lum - thresh + knee, 0.0, 2.0 * knee);
  let contrib = max((soft * soft) / (4.0 * knee + 1e-4), lum - thresh) / max(lum, 1e-4);
  return vec4f(min(c * contrib, vec3f(4.0)), 1.0);
}

fn blur1D(uv: vec2f, dir: vec2f) -> vec3f {
  let texel = dir / vec2f(textureDimensions(srcTex));
  var sum = textureSampleLevel(srcTex, linearSamp, uv, 0.0).rgb * 0.22702703;
  sum += textureSampleLevel(srcTex, linearSamp, uv + texel * 1.38461538, 0.0).rgb * 0.31621622;
  sum += textureSampleLevel(srcTex, linearSamp, uv - texel * 1.38461538, 0.0).rgb * 0.31621622;
  sum += textureSampleLevel(srcTex, linearSamp, uv + texel * 3.23076923, 0.0).rgb * 0.07027027;
  sum += textureSampleLevel(srcTex, linearSamp, uv - texel * 3.23076923, 0.0).rgb * 0.07027027;
  return sum;
}

@fragment
fn fs_blur_h(in: PostVsOut) -> @location(0) vec4f {
  return vec4f(blur1D(in.uv, vec2f(1.6, 0.0)), 1.0);
}

@fragment
fn fs_blur_v(in: PostVsOut) -> @location(0) vec4f {
  return vec4f(blur1D(in.uv, vec2f(0.0, 1.6)), 1.0);
}

// Khronos PBR Neutral without its toe: leaves pastels where they are, only rolls the highlights off
fn neutral(c0: vec3f) -> vec3f {
  let start = 0.86;
  let desat = 0.15;
  var c = c0;
  let peak = max(c.r, max(c.g, c.b));
  if (peak < start) { return c; }
  let d = 1.0 - start;
  let newPeak = 1.0 - d * d / (peak + d - start);
  c *= newPeak / peak;
  let g = 1.0 - 1.0 / (desat * (peak - newPeak) + 1.0);
  return mix(c, vec3f(newPeak), g);
}

@fragment
fn fs_composite(in: PostVsOut) -> @location(0) vec4f {
  let hdr = textureSampleLevel(srcTex, linearSamp, in.uv, 0.0).rgb;
  let bloom = textureSampleLevel(bloomTex, linearSamp, in.uv, 0.0).rgb;
  var col = hdr + bloom * 0.22;
  // a breath of vignette
  let v = in.uv - 0.5;
  col *= 1.0 - 0.22 * dot(v, v);
  col = neutral(col);
  col = pow(max(col, vec3f(0.0)), vec3f(1.0 / 2.2));
  // dither the soft gradients
  let n = fract(sin(dot(in.pos.xy, vec2f(12.9898, 78.233))) * 43758.5453);
  col += (n - 0.5) / 255.0;
  return vec4f(col, 1.0);
}

// The pixel look (?px) is the small frame scaled up hard-edged and nothing more. ?px&pal adds this: every
// pixel is given the nearest of a few colours. The colours are the scene's own: most were taken out of
// frames of it (ffmpeg's palettegen over the inside of the cup, a little more saturated than it is), the
// first sixteen by hand: the bladderwrack's ochres (or its bladders borrow the fish's orange), the room,
// the straw, the fish. With pal=dither a pixel is nudged by an ordered dither before the choice, so where
// a slope falls between two colours they weave, and where it does not the colour lies flat.
const PAL_N: i32 = 35;
const PAL = array<vec3f, 35>(
  vec3f(0.690, 0.541, 0.227),
  vec3f(0.824, 0.678, 0.333),
  vec3f(0.965, 0.827, 0.780),
  vec3f(0.886, 0.667, 0.651),
  vec3f(0.776, 0.859, 0.878),
  vec3f(1.000, 1.000, 1.000),
  vec3f(0.961, 0.914, 0.784),
  vec3f(0.937, 0.353, 0.439),
  vec3f(0.725, 0.235, 0.333),
  vec3f(0.961, 0.604, 0.227),
  vec3f(0.847, 0.439, 0.165),
  vec3f(0.976, 0.812, 0.549),
  vec3f(0.604, 0.549, 0.918),
  vec3f(0.824, 0.784, 0.973),
  vec3f(0.145, 0.133, 0.180),
  vec3f(0.941, 0.549, 0.604),
  vec3f(0.345, 0.357, 0.239),
  vec3f(0.420, 0.435, 0.298),
  vec3f(0.420, 0.541, 0.349),
  vec3f(0.498, 0.624, 0.400),
  vec3f(0.518, 0.694, 0.545),
  vec3f(0.549, 0.533, 0.333),
  vec3f(0.616, 0.671, 0.537),
  vec3f(0.635, 0.478, 0.424),
  vec3f(0.635, 0.745, 0.384),
  vec3f(0.635, 0.773, 0.565),
  vec3f(0.635, 0.863, 0.831),
  vec3f(0.694, 0.839, 0.608),
  vec3f(0.702, 0.753, 0.635),
  vec3f(0.725, 0.698, 0.576),
  vec3f(0.796, 0.886, 0.659),
  vec3f(0.839, 0.784, 0.667),
  vec3f(0.859, 0.965, 0.886),
  vec3f(0.863, 0.639, 0.596),
  vec3f(0.882, 0.992, 0.953),
);
const WEAVE: f32 = 0.07;

fn bayer4(p: vec2f) -> f32 {
  const M = array<f32, 16>(0.0, 8.0, 2.0, 10.0, 12.0, 4.0, 14.0, 6.0, 3.0, 11.0, 1.0, 9.0, 15.0, 7.0, 13.0, 5.0);
  let i = (u32(p.y) & 3u) * 4u + (u32(p.x) & 3u);
  return (M[i] + 0.5) / 16.0;
}

fn toPalette(in: PostVsOut, weave: f32) -> vec4f {
  let hdr = textureSampleLevel(srcTex, linearSamp, in.uv, 0.0).rgb;
  let bloom = textureSampleLevel(bloomTex, linearSamp, in.uv, 0.0).rgb;
  var col = neutral(hdr + bloom * 0.22);
  col = pow(max(col, vec3f(0.0)), vec3f(1.0 / 2.2));
  // a little more colour and bite than the soft frame has, as the palette was made
  col = mix(vec3f(dot(col, vec3f(0.299, 0.587, 0.114))), col, 1.35);
  col = (col - 0.5) * 1.06 + 0.5;
  col += (bayer4(in.pos.xy) - 0.5) * weave;
  var best = PAL[0];
  var near = 1e9;
  for (var i = 0; i < PAL_N; i++) {
    let d = col - PAL[i];
    let dd = dot(d, d);
    if (dd < near) {
      near = dd;
      best = PAL[i];
    }
  }
  return vec4f(best, 1.0);
}

// ?px&pal: the palette alone, every colour flat
@fragment
fn fs_composite_pal(in: PostVsOut) -> @location(0) vec4f {
  return toPalette(in, 0.0);
}

// ?px&pal=dither: and the weave between neighbouring colours
@fragment
fn fs_composite_dither(in: PostVsOut) -> @location(0) vec4f {
  return toPalette(in, WEAVE);
}
`,le=12,he=14,be=12,oe=le*he*be,X=1.04/le,ye=-.52,Ne=.18,D=le,K=le*he,Pn=18,Te=(a,t)=>.19+.03*Math.sin(a*7+.6)*Math.sin(t*6+1.9)+.01*Math.sin(a*17-t*13)+.16*(a*a+t*t),sn=a=>.4+.082*a;function On(){const a=new Float32Array(oe),t=new Float32Array(oe),n=new Float32Array(oe),f=new Float32Array(oe),o=new Float32Array(oe),l=new Float32Array(oe),x=new Float32Array(oe),b=new Float32Array(oe),m=new Uint8Array(oe),P=new Uint8Array(oe),k=new Float32Array(oe),q=new Float32Array(oe);for(let u=0;u<be;u++)for(let c=0;c<he;c++)for(let s=0;s<le;s++){const i=s+c*D+u*K,h=ye+(s+.5)*X,C=Ne+(c+.5)*X,O=ye+(u+.5)*X,B=Math.hypot(h,O);m[i]=C<Te(h,O)?1:0,P[i]=B>sn(C)-.02?2:B>sn(C)-.02-X?1:0,k[i]=h/(B||1),q[i]=O/(B||1)}const y=(u,c,s)=>u<0||c<0||s<0||u>=le||c>=he||s>=be||m[u+c*D+s*K]===1;function T(){for(let u=0;u<be;u++)for(let c=0;c<he;c++)for(let s=0;s<le;s++){const i=s+c*D+u*K;if(m[i]){a[i]=t[i]=n[i]=0;continue}if(P[i]){const h=a[i]*k[i]+n[i]*q[i];(h>0||P[i]===2)&&(a[i]-=h*k[i],n[i]-=h*q[i])}t[i]<0&&y(s,c-1,u)&&(t[i]=0),t[i]>0&&c===he-1&&(t[i]=0)}}function d(){for(let c=0;c<be;c++)for(let s=0;s<he;s++)for(let i=0;i<le;i++){const h=i+s*D+c*K;if(x[h]=0,m[h])continue;const C=y(i+1,s,c)?-a[h]:a[h+1],O=y(i-1,s,c)?-a[h]:a[h-1],B=y(i,s+1,c)?-t[h]:t[h+D],e=y(i,s-1,c)?-t[h]:t[h-D],p=y(i,s,c+1)?-n[h]:n[h+K],v=y(i,s,c-1)?-n[h]:n[h-K];b[h]=-.5*X*(C-O+B-e+p-v)}for(let c=0;c<Pn;c++)for(let s=0;s<be;s++)for(let i=0;i<he;i++)for(let h=0;h<le;h++){const C=h+i*D+s*K;if(m[C])continue;const O=x[C];x[C]=(b[C]+(y(h+1,i,s)?O:x[C+1])+(y(h-1,i,s)?O:x[C-1])+(y(h,i+1,s)?O:x[C+D])+(y(h,i-1,s)?O:x[C-D])+(y(h,i,s+1)?O:x[C+K])+(y(h,i,s-1)?O:x[C-K]))/6}const u=.5/X;for(let c=0;c<be;c++)for(let s=0;s<he;s++)for(let i=0;i<le;i++){const h=i+s*D+c*K;if(m[h])continue;const C=x[h];a[h]-=u*((y(i+1,s,c)?C:x[h+1])-(y(i-1,s,c)?C:x[h-1])),t[h]-=u*((y(i,s+1,c)?C:x[h+D])-(y(i,s-1,c)?C:x[h-D])),n[h]-=u*((y(i,s,c+1)?C:x[h+K])-(y(i,s,c-1)?C:x[h-K]))}}function E(){for(let u=0;u<be;u++)for(let c=0;c<he;c++)for(let s=0;s<le;s++){const i=s+c*D+u*K;if(!m[i])continue;let h=0,C=0,O=0,B=0;const e=(p,v,L)=>{if(y(p,v,L))return;const I=p+v*D+L*K;C+=f[I],O+=o[I],B+=l[I],h++};e(s+1,c,u),e(s-1,c,u),e(s,c+1,u),e(s,c-1,u),e(s,c,u+1),e(s,c,u-1),h&&(a[i]=C/h,t[i]=O/h,n[i]=B/h)}}const S=[0,0,0];function R(u,c,s,i,h,C){const O=Math.min(Math.max((i-ye)/X-.5,0),le-1.001),B=Math.min(Math.max((h-Ne)/X-.5,0),he-1.001),e=Math.min(Math.max((C-ye)/X-.5,0),be-1.001),p=Math.floor(O),v=Math.floor(B),L=Math.floor(e),I=O-p,z=B-v,A=e-L,M=p+v*D+L*K,J=H=>{const $=H[M]+(H[M+1]-H[M])*I,ae=H[M+D]+(H[M+D+1]-H[M+D])*I,Q=H[M+K]+(H[M+K+1]-H[M+K])*I,U=H[M+K+D]+(H[M+K+D+1]-H[M+K+D])*I,ne=$+(ae-$)*z,te=Q+(U-Q)*z;return ne+(te-ne)*A};return S[0]=J(u),S[1]=J(c),S[2]=J(s),S}function _(u){f.set(a),o.set(t),l.set(n),E(),f.set(a),o.set(t),l.set(n);for(let c=0;c<be;c++)for(let s=0;s<he;s++)for(let i=0;i<le;i++){const h=i+s*D+c*K;if(m[h])continue;const C=ye+(i+.5)*X,O=Ne+(s+.5)*X,B=ye+(c+.5)*X,e=R(f,o,l,C-f[h]*u,O-o[h]*u,B-l[h]*u);a[h]=e[0],t[h]=e[1],n[h]=e[2]}}return{step(u){T(),d(),_(u);const c=Math.exp(-.05*u);for(let s=0;s<oe;s++)a[s]*=c,t[s]*=c,n[s]*=c;T()},sample:(u,c,s)=>R(a,t,n,u,c,s),stir(u,c,s,i,h,C,O,B,e){const p=Math.ceil(O/X),v=Math.floor((u-ye)/X),L=Math.floor((c-Ne)/X),I=Math.floor((s-ye)/X);for(let z=I-p;z<=I+p;z++)for(let A=L-p;A<=L+p;A++)for(let M=v-p;M<=v+p;M++){if(y(M,A,z))continue;const J=ye+(M+.5)*X-u,H=Ne+(A+.5)*X-c,$=ye+(z+.5)*X-s,ae=1-(J*J+H*H+$*$)/(O*O);if(ae<=0)continue;const Q=M+A*D+z*K,U=1-Math.exp(-B*ae*ae*e);a[Q]+=(i-a[Q])*U,t[Q]+=(h-t[Q])*U,n[Q]+=(C-n[Q])*U}},stats(){let u=0,c=0,s=0,i=0;for(let h=0;h<oe;h++){if(m[h]||P[h]===2)continue;i++,u+=n[h]*k[h]-a[h]*q[h];const C=Math.hypot(a[h],t[h],n[h]);c+=C,s=Math.max(s,C)}return{turn:u/i,speed:c/i,most:s,wet:i}}}}const an=1.4,Sn=.22,Ae=160,rn=1.73,ln=[.966,-.259],cn=Math.tan(5*Math.PI/180),De=a=>[ln[0]*cn*(rn-a),ln[1]*cn*(rn-a)],se=De(Sn),Un=Ae*4+4;function Fn(a){const t=new Float32Array(Ae*4),n=new Float32Array(Ae),f=new Float32Array(Ae*2),o=new Float32Array(Ae);let l=0,x=0,b=0,m=0,P=1;const k=()=>(P=P*16807%2147483647,P/2147483647);return{breath:()=>l,step(q,y){m+=q,l+=((y?1:0)-l)*(1-Math.exp(-q*(y?6:3))),l>.02&&(a.stir(se[0],.36,se[1],0,.85*l,0,.15,12*l,q),a.stir(se[0],.62,se[1],0,.7*l,0,.16,9*l,q),a.stir(se[0],.9,se[1],0,.55*l,0,.17,6*l,q),x+=l*80*q);for(let T=0;T<Ae;T++){const d=T*4;if(t[d+3]===0){if(x<1)continue;x-=1;const C=k()*Math.PI*2,O=.045+k()*.03;t[d]=se[0]+Math.cos(C)*O,t[d+1]=Sn+k()*.04,t[d+2]=se[1]+Math.sin(C)*O;const B=k();t[d+3]=.007+.011*k()+.034*B*B*B,n[T]=k()*6.28;const e=.015+k()*.05;f[T*2]=Math.cos(C)*e,f[T*2+1]=Math.sin(C)*e,o[T]=0;continue}const E=t[d+3],S=a.sample(t[d],t[d+1],t[d+2]);if(o[T]>0){t[d]+=S[0]*q,t[d+2]+=S[2]*q,t[d+1]=an-E*.55,o[T]-=q,o[T]<=0&&(t[d+3]=0,b=Math.min(1,b+.04+E*3));continue}const R=.06+.9*E,_=m*(11-E*110)+n[T];t[d]+=(S[0]+f[T*2]+Math.cos(_)*R)*q,t[d+1]+=(.22+E*5+S[1]*.6)*q,t[d+2]+=(S[2]+f[T*2+1]+Math.sin(_*.83+1)*R)*q;const u=t[d]-se[0],c=t[d+2]-se[1],s=Math.hypot(u,c)||1e-4;s>.2&&(t[d]=se[0]+u/s*.2,t[d+2]=se[1]+c/s*.2);const i=Math.hypot(t[d],t[d+2])||1e-4,h=.4+.082*t[d+1]-.03-E;i>h&&(t[d]*=h/i,t[d+2]*=h/i),t[d+1]>an-E*.55&&(o[T]=.15+k()*.5)}x=Math.min(x,6),b*=Math.exp(-q*1.4)},write(q,y){q.set(t,y);let T=0;for(let d=0;d<Ae;d++)t[d*4+3]>0&&(T=1);q.set([b,T,se[0],se[1]],y+Ae*4)}}}const Qe=1.4,$e=.6,Nn=.7,fn=450,Wn=.5,Ve=(a,t,n,f,o)=>({x:a,z:t,top:n,cap:f,stiff:o,off:[0,0],vel:[0,0]}),Bn=[[-.2,-.13,1.3],[.19,-.15,1.08],[.24,.09,.85],[-.04,.25,.74],[.03,-.29,.66]],de=[...Bn.map(([a,t,n])=>Ve(a,t,.2+.75*Wn*n,.17,4.6-n)),Ve(-.18,.1,.87,.13,3),Ve(-.31,-.02,1.2,.075,2.6),Ve(.11,.31,1.05,.075,2.8)],Hn=[de[6],de[7]],zn=36,Dn=de.length*4;function Kn(a,t=7){let n=t>>>0;const f=()=>{n=n+1831565813>>>0;let e=n;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296},o=(e,p)=>e+(p-e)*f(),l=.085,x=(e,p,v)=>({p:e,v:[0,0,0],d:[1,0,0],tgt:[...e],speed:l,pace:l,tail:0,bend:0,size:p,hue:v,due:0}),b=[x([.17,.62,.02],1,0),x([-.08,.5,-.17],.8,1)],m=e=>{const p=Math.min(Math.max(e[1],Te(e[0],e[2])+.075),Qe-.13);let v=e[0],L=e[2];const I=Math.hypot(v,L)||1e-4,z=Math.min(I,.4+.082*p-.085);v*=z/I,L*=z/I;const A=De(p),M=Math.hypot(v-A[0],L-A[1])||1e-4;return M<.085&&(v=A[0]+(v-A[0])/M*.085,L=A[1]+(L-A[1])/M*.085),[v,p,L]},P=e=>{const p=o(0,Math.PI*2),v=o(.05,.11);return m([e.x+Math.cos(p)*v,o(.34,Math.min(e.top+.04,.98)),e.z+Math.sin(p)*v])},k=e=>{const p=Math.hypot(e.x,e.z),v=(p+.045)/p;return m([e.x*v,.2+(e.top-.2)*.5,e.z*v])},q=e=>m([e.x*.62,.2+(e.top-.2)*.6,e.z*.62]);let y="stroll",T=0,d=5,E=1,S=de[0],R=-1,_=[],u=0,c=1;const s=e=>{y=e,T=0;const p=b[E],v=b[1-E];if(e==="stroll"){d=o(7,11);for(const L of b)L.speed=l,L.due=0}else if(e==="hide"){let L=Math.floor(o(0,4));L===R&&(L=(L+1)%4),R=L,S=de[L],p.tgt=k(S),p.speed=.14;const I=Hn.reduce((z,A)=>Math.hypot(z.x-S.x,z.z-S.z)>Math.hypot(A.x-S.x,A.z-S.z)?z:A);v.tgt=m([I.x*.8,.72,I.z*.8]),v.speed=l}else if(e==="seek"){_=[];const L=[0,1,2,3,4].filter(I=>de[I]!==S).sort(()=>f()-.5);for(let I=0;I<1+Math.floor(o(0,2));I++)_.push(q(de[L[I]]));_.push(q(S)),v.tgt=_.shift(),v.speed=.105,u=0}else d=o(5.5,7.5),c=f()<.5?-1:1,p.speed=.25,v.speed=.22};d=4;function i(e){T+=e;const p=b[E],v=b[1-E],L=Math.hypot(p.p[0]-v.p[0],p.p[1]-v.p[1],p.p[2]-v.p[2]),I=z=>Math.hypot(z.tgt[0]-z.p[0],z.tgt[1]-z.p[1],z.tgt[2]-z.p[2])<.05;if(y==="stroll")b.forEach((z,A)=>{if(z.due-=e,z.due>0&&!I(z))return;z.due=o(3,6);const M=b[0];A===1&&f()<.6?z.tgt=m([M.tgt[0]+o(-.07,.07),M.tgt[1]+o(-.08,.08),M.tgt[2]+o(-.07,.07)]):z.tgt=P(de[Math.floor(o(0,de.length))])}),T>d&&s("hide");else if(y==="hide")(I(p)&&T>3||T>9)&&s("seek");else if(y==="seek"){const z=k(S),A=Math.hypot(S.x,S.z),M=.04*Math.max(0,Math.sin(T*1.3));p.tgt=[z[0]+-S.z/A*M,z[1]+.015*Math.sin(T*2.1),z[2]+S.x/A*M],p.speed=.05,I(v)&&(u+=e,u>.8&&(u=0,v.tgt=_.length?_.shift():[...p.p])),(L<.115||T>22)&&s("tag")}else{const z=Math.atan2(p.p[2],p.p[0])+c*.9,A=.225+.085*Math.sin(T*2.3);p.tgt=m([Math.cos(z)*A,.56+.2*Math.sin(T*1.1+1),Math.sin(z)*A]),v.tgt=[p.p[0]-p.d[0]*.09,p.p[1]-p.d[1]*.09,p.p[2]-p.d[2]*.09];const M=Math.min(1,Math.max(0,(d-T)/2));p.speed=.15+.1*M,v.speed=.14+.08*M,T>d&&(E=1-E,s("stroll"))}}function h(e,p,v){e.pace+=(e.speed-e.pace)*(1-Math.exp(-v*3));const L=[e.tgt[0]-e.p[0],e.tgt[1]-e.p[1],e.tgt[2]-e.p[2]],I=Math.hypot(L[0],L[1],L[2])||1e-4,z=e.pace*Math.min(1,I/.07)/I,A=[L[0]*z,L[1]*z,L[2]*z],M=De(e.p[1]),J=Math.hypot(e.p[0]-M[0],e.p[2]-M[1])||1e-4;if(J<.15){const Y=(e.p[0]-M[0])/J,ee=(e.p[2]-M[1])/J,fe=(.15-J)/.15,Ee=e.v[0]*-ee+e.v[2]*Y>=0?1:-1;A[0]+=Y*fe*.22-ee*Ee*fe*e.pace,A[2]+=ee*fe*.22+Y*Ee*fe*e.pace}const H=Math.hypot(e.p[0],e.p[2])||1e-4,$=e.p[0]/H,ae=e.p[2]/H,Q=.4+.082*e.p[1]-.13;if(H>Q){const Y=Math.min(1,(H-Q)/.05);A[0]-=$*Y*.2,A[2]-=ae*Y*.2}const U=Te(e.p[0],e.p[2])+.11;e.p[1]<U&&(A[1]+=Math.min(1,(U-e.p[1])/.04)*.12),e.p[1]>Qe-.18&&(A[1]-=Math.min(1,(e.p[1]-(Qe-.18))/.05)*.12);const ne=e.p[0]+.17,te=e.p[1]-.23,ce=e.p[2]-.1,qe=Math.hypot(ne,te,ce)||1e-4;if(qe<.15){const Y=(.15-qe)/.15*.25;A[0]+=ne/qe*Y,A[1]+=te/qe*Y,A[2]+=ce/qe*Y}const Ce=e.p[0]-p.p[0],ve=e.p[1]-p.p[1],ue=e.p[2]-p.p[2],we=Math.hypot(Ce,ve,ue)||1e-4;if(we<.1){const Y=(.1-we)/.1*.3;A[0]+=Ce/we*Y,A[1]+=ve/we*Y,A[2]+=ue/we*Y}const me=[A[0]-e.v[0],A[1]-e.v[1],A[2]-e.v[2]],xe=Math.hypot(me[0],me[1],me[2])||1e-4,Se=Math.min(1,(.18+e.pace*3.5)*v/xe);e.v=[e.v[0]+me[0]*Se,e.v[1]+me[1]*Se,e.v[2]+me[2]*Se];const _e=a.sample(e.p[0],e.p[1],e.p[2]),ze=Nn*v;e.p=m([e.p[0]+e.v[0]*v+_e[0]*ze,e.p[1]+e.v[1]*v+_e[1]*ze,e.p[2]+e.v[2]*v+_e[2]*ze]),a.stir(e.p[0],e.p[1],e.p[2],e.v[0]*$e,e.v[1]*$e,e.v[2]*$e,.13*e.size,6,v);const Me=Math.hypot(e.v[0],e.v[1],e.v[2]),Z=e.d;if(Me>.012){const Y=1-Math.exp(-v*7),ee=[Z[0]+(e.v[0]/Me-Z[0])*Y,Z[1]+(e.v[1]/Me*.7-Z[1])*Y,Z[2]+(e.v[2]/Me-Z[2])*Y],fe=Math.hypot(ee[0],ee[1],ee[2])||1;e.d=[ee[0]/fe,ee[1]/fe,ee[2]/fe]}const Ie=Math.hypot(Z[0],Z[2])||1,Ue=((e.d[0]-Z[0])*(-Z[2]/Ie)+(e.d[2]-Z[2])*(Z[0]/Ie))/v;e.bend+=(Math.max(-2,Math.min(2,Ue*.9))-e.bend)*(1-Math.exp(-v*6)),e.tail+=(3.5+62*Me)*v}const C=[.45,.75,1],O=[.2,.3,.5];function B(e){for(const p of de){let v=0,L=0;C.forEach((A,M)=>{const J=a.sample(p.x,.2+(p.top-.2)*A,p.z);v+=J[0]*O[M]*fn,L+=J[2]*O[M]*fn});const I=p.stiff*p.stiff,z=2*.22*p.stiff;p.vel[0]+=(v-I*p.off[0]-z*p.vel[0])*e,p.vel[1]+=(L-I*p.off[1]-z*p.vel[1])*e,p.off[0]+=p.vel[0]*e,p.off[1]+=p.vel[1]*e}}return{fishes:b,plants:de,phase:()=>y,scare(){for(const e of b){const p=Math.hypot(e.p[0],e.p[2])||1e-4;e.v=[e.v[0]+e.p[0]/p*.3,e.v[1]+.05,e.v[2]+e.p[2]/p*.3],e.pace=.26}},step(e){i(e),h(b[0],b[1],e),h(b[1],b[0],e),a.step(e),B(e)},write(e,p){b.forEach((v,L)=>{const I=p+L*12,z=Math.hypot(v.d[0],v.d[2])||1,A=Math.max(-.6,Math.min(.6,v.d[1]));e.set([v.p[0],v.p[1],v.p[2],v.size,v.d[0]/z,v.d[2]/z,A,Math.sqrt(1-A*A)],I);const M=Math.hypot(v.v[0],v.v[1],v.v[2]);e.set([v.tail,v.bend,.7+4*M,v.hue],I+8)}),de.forEach((v,L)=>{const I=Math.hypot(v.off[0],v.off[1]),z=v.cap/Math.sqrt(1+I*I);e.set([v.off[0]*z,v.off[1]*z,0,0],p+zn+L*4)})}}}const hn=[-.19,.232,.27];function Gn(a=null,t=3){let n=t;const f=()=>(n=n*16807%2147483647,n/2147483647),o=(k,q)=>k+(q-k)*f();let l=0,x=0,b=2,m=0,P=0;return{open:()=>l,step(k,q){if(P+=k,a!==null){l=a;return}q&&(m=Math.max(m,o(1.4,2.8))),m>0?(m-=k,x=0,b=o(.3,1.2)):(b-=k,b<=0&&(x===0?(x=.3,b=o(.8,1.6)):x<1?(x=1,b=o(4,8)):(x=0,b=o(2,4.5))));const y=x<l?m>0?45:4:1.8;l+=(x-l)*(1-Math.exp(-k*y))},value:()=>l*(1+.07*Math.sin(P*2.3))}}const pe=[-.03,.04,-.09],Oe=[-.1,-.04],dn=.45,pn=5.2,Yn=1.6,Vn=.8,vn=1.55,We=8,un=Math.hypot(pe[0]-Oe[0],pe[2]-Oe[1]),He=Math.atan2(pe[2]-Oe[1],pe[0]-Oe[0]),mn=(a,t,n)=>{const f=Math.min(1,Math.max(0,(n-a)/(t-a)));return f*f*(3-2*f)},xn=a=>{const t=He+a*Math.PI*2;return[Oe[0]+Math.cos(t)*un,pe[1]+Vn*Math.pow(Math.sin(Math.PI*Math.min(1,Math.max(0,a))),.75),Oe[1]+Math.sin(t)*un]};function jn(a){let t=-1,n=[...pe],f=[-Math.sin(He),0,Math.cos(He)],o=0,l=.4,x=0,b=!1;const m=new Float32Array(We*4),P=new Float32Array(We*3);let k=0,q=11;const y=()=>(q=q*16807%2147483647,q/2147483647-.5),T=(d,E,S,R)=>{for(let _=0;_<S;_++){const u=k++%We,c=d+y()*.05,s=E+y()*.05;m.set([c,Te(c,s)+.012,s,.012],u*4),P.set([y()*R,.16+(y()+.5)*.16,y()*R],u*3)}};return{home:pe,awake:()=>t>=0,place:()=>n,poke(d,E){return t>=0||Math.hypot(d-pe[0],E-pe[2])>.1?!1:(t=0,T(pe[0],pe[2],2,.1),!0)},step(d){let E=!1;if(t<0)o+=1.6*d,l+=(.4-l)*(1-Math.exp(-d*3));else{t+=d;const S=(t-dn)/pn,R=n;if(S<=0)o+=26*d,l=2.4;else if(S<1){n=xn(S);const _=xn(Math.min(1,S+.01)),u=Math.hypot(_[0]-n[0],_[1]-n[1],_[2]-n[2])||1e-4,c=mn(0,.03,S)*mn(1,.97,S);f=[(_[0]-n[0])/u,(_[1]-n[1])/u*c,(_[2]-n[2])/u];const s=Math.hypot(n[0]-R[0],n[1]-R[1],n[2]-R[2])/d;o+=(3.5+62*s)*d,l=.7+4*s,x+=(1.05-x)*(1-Math.exp(-d*4));const i=n[1]>Te(n[0],n[2]);i!==b&&(T(n[0],n[2],i?3:4,i?.16:.22),E=i,b=i),i&&a.stir(n[0],n[1],n[2],(n[0]-R[0])/d*.6,(n[1]-R[1])/d*.6,(n[2]-R[2])/d*.6,.13*vn,6,d)}else{n=[...pe],f=[-Math.sin(He),0,Math.cos(He)];const _=1-(t-dn-pn)/Yn;o+=(4+22*_)*d,l=.4+2*_,x*=Math.exp(-d*5),_<=0&&(t=-1)}}for(let S=0;S<We;S++){const R=S*4;if(m[R+3]===0)continue;const _=S*3,u=a.sample(m[R],m[R+1],m[R+2]),c=Math.exp(-d*2.4);P[_]*=c,P[_+1]=P[_+1]*c-.07*d,P[_+2]*=c,m[R]+=(P[_]+u[0]*.8)*d,m[R+1]=Math.max(m[R+1]+(P[_+1]+u[1]*.8)*d,Te(m[R],m[R+2])+.008),m[R+2]+=(P[_+2]+u[2]*.8)*d,m[R+3]+=.042*d,m[R+3]>.14&&(m[R+3]=0)}return E},write(d,E,S,R){const _=Math.hypot(f[0],f[2])||1,u=Math.max(-.92,Math.min(.92,f[1]));d.set([n[0],n[1],n[2],vn,f[0]/_,f[2]/_,u,Math.sqrt(1-u*u),o,x,l,2],E);let c=0;for(let s=0;s<We;s++)m[s*4+3]>0&&(c=1);d[S+1]=c,d.set(m,R)}}}const G=new URLSearchParams(location.search);G.has("clean")&&document.body.classList.add("clean");const V=document.querySelector("#c"),Mn=document.querySelector("#fallback"),Ke=(a,t)=>[a[0]-t[0],a[1]-t[1],a[2]-t[2]],yn=(a,t)=>[a[1]*t[2]-a[2]*t[1],a[2]*t[0]-a[0]*t[2],a[0]*t[1]-a[1]*t[0]],Re=a=>{const t=Math.hypot(a[0],a[1],a[2])||1;return[a[0]/t,a[1]/t,a[2]/t]},Pe=(a,t,n)=>Math.min(n,Math.max(t,a)),bn=-1.25,Le=Math.tan(30*Math.PI/360),ge=G.has("study"),kn=G.get("study")==="slick",An=G.get("study")==="milfoil",wn=G.get("px")?Number(G.get("px")):2,Be=!ge&&wn>=2?wn:0,gn=G.get("pal"),je=[0,Number(G.get("ty")??(An?.7:kn?.3:ge?.38:1.12)),0],N={yaw:Number(G.get("yaw")??(ge?0:.35)),pitch:Number(G.get("pitch")??(ge?0:.44)),dist:Number(G.get("dist")??(ge?1.9:6.4)),vyaw:0,vpitch:0,spin:G.has("still")||ge?0:1};function Xe(a){const t=N.dist*Math.max(1,.52/a),n=Math.cos(N.pitch),f=[je[0]+Math.sin(N.yaw)*n*t,je[1]+Math.sin(N.pitch)*t,je[2]+Math.cos(N.yaw)*n*t],o=Re(Ke(je,f)),l=Re(yn(o,[0,1,0])),x=yn(l,o);return{pos:f,fwd:o,right:l,up:x}}function Je(a,t){const n=V.getBoundingClientRect(),f=n.width/n.height,o=Xe(f),l=((a-n.left)/n.width*2-1)*f*Le,x=(1-(t-n.top)/n.height*2)*Le,b=Re([o.fwd[0]+o.right[0]*l+o.up[0]*x,o.fwd[1]+o.right[1]*l+o.up[1]*x,o.fwd[2]+o.right[2]*l+o.up[2]*x]),m=o.pos,P=.385+.082*m[1],k=.082*b[1],q=b[0]*b[0]+b[2]*b[2]-k*k,y=m[0]*b[0]+m[2]*b[2]-P*k,T=m[0]*m[0]+m[2]*m[2]-P*P,d=y*y-q*T;if(q<=0||d<=0)return null;let E=(-y-Math.sqrt(d))/q,S=(-y+Math.sqrt(d))/q;if(Math.abs(b[1])>1e-5){const _=(.24-m[1])/b[1],u=(1.4-m[1])/b[1];E=Math.max(E,Math.min(_,u)),S=Math.min(S,Math.max(_,u))}else if(m[1]<.24||m[1]>1.4)return null;if(S-E<.02||S<0)return null;const R=_=>[m[0]+b[0]*_,m[1]+b[1]*_,m[2]+b[2]*_];return{from:R(E),to:R(S)}}function en(a,t){const n=V.getBoundingClientRect(),f=n.width/n.height,o=Xe(f),l=((a-n.left)/n.width*2-1)*f*Le,x=(1-(t-n.top)/n.height*2)*Le;return{o:o.pos,d:Re([o.fwd[0]+o.right[0]*l+o.up[0]*x,o.fwd[1]+o.right[1]*l+o.up[1]*x,o.fwd[2]+o.right[2]*l+o.up[2]*x])}}function _n(a,t,n,f){const o=Ke(f,n),l=Ke(a,n),x=t[0]*o[0]+t[1]*o[1]+t[2]*o[2],b=o[0]*o[0]+o[1]*o[1]+o[2]*o[2],m=t[0]*l[0]+t[1]*l[1]+t[2]*l[2],P=o[0]*l[0]+o[1]*l[1]+o[2]*l[2],k=b-x*x,q=Pe(k>1e-6?(P-x*m)/k:0,0,1),y=Math.max(0,x*q-m);return Math.hypot(l[0]+t[0]*y-o[0]*q,l[1]+t[1]*y-o[1]*q,l[2]+t[2]*y-o[2]*q)}function Tn(a,t){const{o:n,d:f}=en(a,t),o=.4+.082*n[1],l=.082*f[1],x=f[0]*f[0]+f[2]*f[2]-l*l,b=n[0]*f[0]+n[2]*f[2]-o*l,m=n[0]*n[0]+n[2]*n[2]-o*o,P=b*b-x*m;if(x<=0||P<=0)return null;const k=(-b-Math.sqrt(P))/x;let q=k,y=(-b+Math.sqrt(P))/x;if(Math.abs(f[1])>1e-5){const _=-n[1]/f[1],u=(1.4-n[1])/f[1];q=Math.max(q,Math.min(_,u)),y=Math.min(y,Math.max(_,u))}else if(n[1]<0||n[1]>1.4)return null;if(y-q<.001||y<0)return null;const T=[n[0]+f[0]*q,n[1]+f[1]*q,n[2]+f[2]*q],d=q===k?Re([T[0],-.082*Math.hypot(T[0],T[2]),T[2]]):[0,f[1]<0?1:-1,0],E=1/1.33,S=-(d[0]*f[0]+d[1]*f[1]+d[2]*f[2]),R=E*S-Math.sqrt(Math.max(0,1-E*E*(1-S*S)));return{o:T,d:Re([E*f[0]+R*d[0],E*f[1]+R*d[1],E*f[2]+R*d[2]])}}function Ze(a,t){const n=Tn(a,t);if(!n)return null;const f=[...n.o];for(let o=0;o<90;o++){if(f[1]<Te(f[0],f[2]))return[f[0],f[2]];if(f[1]>1.41||Math.hypot(f[0],f[2])>.42+.082*f[1])return null;f[0]+=n.d[0]*.02,f[1]+=n.d[1]*.02,f[2]+=n.d[2]*.02}return null}function qn(a,t){const{o:n,d:f}=en(a,t),o=De(1.45),l=De(2.4);return _n(n,f,[o[0],1.45,o[1]],[l[0],2.4,l[1]])<.08}async function Xn(){const a=()=>{Mn.hidden=!1};if(!navigator.gpu)return a();const t=await navigator.gpu.requestAdapter({powerPreference:"high-performance"});if(!t)return a();const n=await t.requestDevice(),f=V.getContext("webgpu");if(!f)return a();const o=navigator.gpu.getPreferredCanvasFormat();f.configure({device:n,format:o,alphaMode:"opaque"});const l="rgba16float",x=n.createSampler({magFilter:"linear",minFilter:"linear"}),b=20+zn+Dn,m=b+Un,P=m+4,k=new Float32Array(P+32),q=n.createBuffer({size:k.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),y=1024,T=GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING,d=n.createTexture({size:[y,y],format:l,usage:T}),E=n.createTexture({size:[y,y],format:l,usage:T});{const r=n.createShaderModule({code:on+In}),g=await n.createRenderPipelineAsync({layout:"auto",vertex:{module:r,entryPoint:"vs_bake"},fragment:{module:r,entryPoint:"fs_bake",targets:[{format:l},{format:l}]},primitive:{topology:"triangle-list"}}),F=n.createCommandEncoder(),w=F.beginRenderPass({colorAttachments:[d,E].map(W=>({view:W.createView(),loadOp:"clear",storeOp:"store"}))});w.setPipeline(g),w.draw(3),w.end(),n.queue.submit([F.finish()])}const S=n.createShaderModule({code:on+Cn}),R=await n.createRenderPipelineAsync({layout:"auto",vertex:{module:S,entryPoint:"vs"},fragment:{module:S,entryPoint:"fs",targets:[{format:l}]},primitive:{topology:"triangle-list"}}),_=n.createBindGroup({layout:R.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:q}},{binding:1,resource:x},{binding:2,resource:d.createView()},{binding:3,resource:E.createView()}]}),u=n.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,texture:{}}]}),c=n.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}}]}),s=n.createShaderModule({code:En}),i=(r,g,F=!1)=>n.createRenderPipelineAsync({layout:n.createPipelineLayout({bindGroupLayouts:F?[u,c]:[u]}),vertex:{module:s,entryPoint:"vs_post"},fragment:{module:s,entryPoint:r,targets:[{format:g}]},primitive:{topology:"triangle-list"}}),[h,C,O,B]=await Promise.all([i("fs_extract",l),i("fs_blur_h",l),i("fs_blur_v",l),i(Be>0&&gn!==null?gn==="dither"?"fs_composite_dither":"fs_composite_pal":"fs_composite",o,!0)]);let e=null,p=null,v=null,L,I,z,A,M;const J=Number(G.get("dpr")??2);Be>0&&(V.style.imageRendering="pixelated");function H(){const r=Be>0?1/Be:Math.min(window.devicePixelRatio||1,J),g=Math.max(1,Math.floor(window.innerWidth*r)),F=Math.max(1,Math.floor(window.innerHeight*r));if(V.width===g&&V.height===F&&e)return;V.width=g,V.height=F,e?.destroy(),p?.destroy(),v?.destroy();const w=GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING,W=Math.max(1,g>>2),j=Math.max(1,F>>2);e=n.createTexture({size:[g,F],format:l,usage:w}),p=n.createTexture({size:[W,j],format:l,usage:w}),v=n.createTexture({size:[W,j],format:l,usage:w}),M={scene:e.createView(),a:p.createView(),b:v.createView()};const re=ie=>n.createBindGroup({layout:u,entries:[{binding:0,resource:x},{binding:1,resource:ie}]});L=re(M.scene),I=re(M.a),z=re(M.b),A=n.createBindGroup({layout:c,entries:[{binding:0,resource:M.a}]})}window.addEventListener("resize",H),H();const $=new Map;let ae=0,Q=0,U=null,ne=null,te=-1,ce=null;V.addEventListener("pointermove",r=>{ce={x:r.clientX,y:r.clientY},V.classList.toggle("on-straw",te>=0||!ge&&$.size===0&&qn(r.clientX,r.clientY))}),V.addEventListener("pointerleave",()=>{ce=null}),V.addEventListener("pointerdown",r=>{V.setPointerCapture(r.pointerId);const g=$.size===0&&!ge;te=g&&qn(r.clientX,r.clientY)?r.pointerId:-1,U=g&&te<0&&Je(r.clientX,r.clientY)?{id:r.pointerId,x:r.clientX,y:r.clientY,x0:r.clientX,y0:r.clientY,at:performance.now(),was:null}:null,$.set(r.pointerId,{x:r.clientX,y:r.clientY}),ce={x:r.clientX,y:r.clientY},ae=0,(U||te>=0)&&(N.vyaw=N.vpitch=0);const F=g&&te<0?Ze(r.clientX,r.clientY):null;F&&xe.poke(F[0],F[1])}),V.addEventListener("pointermove",r=>{const g=$.get(r.pointerId);if(!g)return;const F=r.clientX-g.x,w=r.clientY-g.y;if(g.x=r.clientX,g.y=r.clientY,te!==r.pointerId){if(U&&U.id===r.pointerId)U.x=r.clientX,U.y=r.clientY;else if($.size===1)N.vyaw=-F*.006,N.vpitch=w*.005,N.yaw+=N.vyaw,N.pitch=Pe(N.pitch+N.vpitch,bn,1.35);else if($.size===2){const[W,j]=[...$.values()],re=Math.hypot(W.x-j.x,W.y-j.y);ae>0&&(N.dist=Pe(N.dist*(ae/re),3.2,9)),ae=re}}Q=0});const qe=r=>{if($.delete(r.pointerId),ae=0,U?.id===r.pointerId){const g=r.type==="pointerup"&&performance.now()-U.at<350&&Math.hypot(r.clientX-U.x0,r.clientY-U.y0)<8?Je(U.x,U.y):null;if(g){const F=Re(Ke(g.to,g.from));ne={at:[.15,.4,.65].map(w=>[g.from[0]+(g.to[0]-g.from[0])*w,g.from[1]+(g.to[1]-g.from[1])*w,g.from[2]+(g.to[2]-g.from[2])*w]),dir:F,left:.16},ue.scare()}U=null}te===r.pointerId&&(te=-1),r.pointerType!=="mouse"&&(ce=null)};V.addEventListener("pointerup",qe),V.addEventListener("pointercancel",qe),V.addEventListener("wheel",r=>{r.preventDefault(),N.dist=Pe(N.dist*Math.exp(r.deltaY*.0012),3.2,9)},{passive:!1});let Ce=Number(G.get("t")??0);const ve=On(),ue=Kn(ve),we=Fn(ve),me=Gn(G.has("clam")?G.get("clam")==="shut"?0:1:null),xe=jn(ve);for(let r=0;r<Math.min(Ce,60)*60;r++)ue.step(1/60);let Se=G.has("stir")?-1.5:99,_e=G.get("blow")==="on",ze=G.has("blow")&&!_e?-1.5:99,Me=!1,Z=G.has("poke")?Number(G.get("poke"))||1:-1;const Ie=1.7;function Ue(r){if(Ce+=r,Q+=r,Se<2.5){Se+=r;const w=Se*5;if(Se>0)for(const W of[.45,.75,1.05])ve.stir(Math.cos(w)*.22,W,Math.sin(w)*.22,-Math.sin(w)*.5,0,Math.cos(w)*.5,.2,8,r)}if(ne){for(const w of ne.at)ve.stir(w[0],w[1],w[2],ne.dir[0]*Ie,ne.dir[1]*Ie,ne.dir[2]*Ie,.24,30,r);(ne.left-=r)<=0&&(ne=null)}if(U){Q=0;const w=Je(U.x,U.y),W=w&&[.2,.45].map(j=>[w.from[0]+(w.to[0]-w.from[0])*j,w.from[1]+(w.to[1]-w.from[1])*j,w.from[2]+(w.to[2]-w.from[2])*j]);W&&U.was&&W.forEach((j,re)=>{const ie=U.was[re],ke=[(j[0]-ie[0])/r,(j[1]-ie[1])/r,(j[2]-ie[2])/r],Ge=Math.hypot(ke[0],ke[1],ke[2]);if(Ge<.01)return;const Fe=Math.min(1,1.2/Ge);ve.stir(j[0],j[1],j[2],ke[0]*Fe,ke[1]*Fe,ke[2]*Fe,.16,14,r)}),U.was=W}ze<3&&(ze+=r);const g=te>=0||_e||ze>0&&ze<3;g&&(Q=0),g&&!Me&&ue.scare(),Me=g,ue.step(r),we.step(r,g);let F=g;if(ce){const w=Tn(ce.x,ce.y)??en(ce.x,ce.y);F||=_n(w.o,w.d,hn,hn)<.13}if(me.step(r,F),U){const w=Ze(U.x,U.y);w&&xe.poke(w[0],w[1])}if(Z>=0&&(Z-=r)<0&&xe.poke(xe.home[0],xe.home[2]),xe.step(r)&&ue.scare(),$.size===0){N.yaw+=N.vyaw,N.pitch=Pe(N.pitch+N.vpitch,bn,1.35);const w=Math.exp(-r*5);N.vyaw*=w,N.vpitch*=w,N.yaw+=N.spin*.1*r*Pe((Q-1.5)/2,0,1)}}function Y(){H();const r=V.width,g=V.height,{pos:F,fwd:w,right:W,up:j}=Xe(r/g);k.set([r,g,Ce,Le],0),k.set(F,4),k[7]=An?3:kn?2:ge?1:0,k[11]=Number(G.get("seed")??1),k.set(W,8),k.set(j,12),k[15]=Be>0?1:0,k.set(w,16),ue.write(k,20),we.write(k,b),k[m]=me.value(),xe.write(k,44,m,P),n.queue.writeBuffer(q,0,k);const re=n.createCommandEncoder(),ie=(ke,Ge,Fe)=>{const Ye=re.beginRenderPass({colorAttachments:[{view:ke,loadOp:"clear",storeOp:"store",clearValue:[0,0,0,1]}]});Ye.setPipeline(Ge),Fe.forEach((Ln,Rn)=>Ye.setBindGroup(Rn,Ln)),Ye.draw(3),Ye.end()};ie(M.scene,R,[_]),ie(M.a,h,[L]),ie(M.b,C,[I]),ie(M.a,O,[z]),ie(f.getCurrentTexture().createView(),B,[L,A]),n.queue.submit([re.finish()])}const ee=G.has("fps")?document.body.appendChild(document.createElement("div")):null;ee&&(ee.style.cssText="position:fixed;right:12px;top:12px;font:600 14px ui-monospace,monospace;color:#1c1c1c");let fe=0,Ee=performance.now(),nn=performance.now();function tn(r){ee&&++fe&&r-Ee>500&&(ee.textContent=`${Math.round(fe*1e3/(r-Ee))} fps · ${V.width}×${V.height}`,fe=0,Ee=r);const g=Math.min((r-nn)/1e3,.05);nn=r,Ue(g),Y(),requestAnimationFrame(tn)}requestAnimationFrame(tn),window.__soda={cam:N,fish:ue,water:ve,straw:we,clam:me,sandFish:xe,sandUnder:Ze,screen(r){const g=V.getBoundingClientRect(),F=g.width/g.height,w=Xe(F),W=Ke(r,w.pos),j=W[0]*w.fwd[0]+W[1]*w.fwd[1]+W[2]*w.fwd[2],re=(W[0]*w.right[0]+W[1]*w.right[1]+W[2]*w.right[2])/(j*Le*F),ie=(W[0]*w.up[0]+W[1]*w.up[1]+W[2]*w.up[2])/(j*Le);return[g.left+(re*.5+.5)*g.width,g.top+(.5-ie*.5)*g.height]},blow(r){_e=r},run(r){for(let g=0;g<Math.round(r*60);g++)Ue(1/60);Y()},async bench(r=20){await n.queue.onSubmittedWorkDone();const g=performance.now();for(let F=0;F<r;F++)Ue(1/60),Y(),await n.queue.onSubmittedWorkDone();return(performance.now()-g)/r}}}Xn().catch(a=>{console.warn(a),Mn.hidden=!1});
