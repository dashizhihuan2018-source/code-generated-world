(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=`// Shared geometry, 3D fluid grid mapping, floor puddle grid, bath bomb & particle structs for Day 30 · Dissolve.
// Modern rounded translucent jelly-plastic pill bathtub centered at (0, 0, 0), resting on floor y = 0.
// Length X: [-1.10, +1.10] (2.20m), Width Z: [-0.55, +0.55] (1.10m), Height Y: [0.00, 0.72] (0.72m).

const NX: u32 = 128u;
const NY: u32 = 48u;
const NZ: u32 = 64u;
const GRID_TOTAL: u32 = 393216u; // 128 * 48 * 64

// High-res 2D surface marbling grid (256 x 128) for crisp swirled bath art!
const SNX: u32 = 256u;
const SNZ: u32 = 128u;
const SURF_TOTAL: u32 = 32768u; // 256 * 128

// Pre-baked 512 x 256 world-space chromatic water caustics + foam shadow map
// Domain extends +SUN_DIR.xz so slanted sunlight onto the deep bottom-right steel bowl never edge-clamps!
const CAUSTIC_W: u32 = 512u;
const CAUSTIC_H: u32 = 256u;
const CAUSTIC_MIN: vec2f = vec2f(-1.14, -0.60);
const CAUSTIC_SIZE: vec2f = vec2f(2.68, 1.44);

// 2D floor puddle simulation grid (128 x 128) surrounding the bathtub for overflow spills!
const PNX: u32 = 128u;
const PNZ: u32 = 128u;
const PUDDLE_TOTAL: u32 = 16384u; // 128 * 128
const PMIN: vec2f = vec2f(-2.45, -1.75);
const PMAX: vec2f = vec2f( 2.45,  1.75);
const PSIZE: vec2f = vec2f(4.90, 3.50);

// 1D live colored-liquid advection buffer along the clear spiral drain tube!
const TUBE_FLUID_N: u32 = 512u;
const TUBE_PTS_N: u32 = 128u;
const TUBE_OUTER_R: f32 = 0.042;
const TUBE_INNER_R: f32 = 0.031;

const MAX_BOMBS: u32 = 16u;
const P_COUNT: u32 = 131072u;
const P_MASK: u32 = 131071u;

// Fluid grid world bounds tightly enclosing the inner pill tub cavity
const BMIN: vec3f = vec3f(-1.12, 0.02, -0.58);
const BMAX: vec3f = vec3f( 1.12, 0.74,  0.58);
const BSIZE: vec3f = vec3f(2.24, 0.72, 1.16);

// Rounded jelly-plastic pill-tub architectural dimensions
const TUB_HALF_SEG: f32 = 0.56;    // Straight segment half-length along X
const TUB_MID_R: f32 = 0.514;      // Wall centerline pill radius
const TUB_WALL_R: f32 = 0.029;     // Plush rounded jelly wall half-thickness (5.8 cm rolled lip!)
const TUB_OUTER_R: f32 = 0.543;    // TUB_MID_R + TUB_WALL_R
const TUB_WALL: f32 = 0.058;       // Full wall thickness (2 * TUB_WALL_R)
const TUB_INNER_R: f32 = 0.485;    // TUB_MID_R - TUB_WALL_R
const TUB_TOP_Y: f32 = 0.72;       // Very top crest of rounded rolled lip
const TUB_RIM_CY: f32 = 0.691;     // Centerline height of top lip (TUB_TOP_Y - TUB_WALL_R)
const TUB_FLOOR_MID_Y: f32 = 0.029;// Centerline height of flat bottom (= TUB_WALL_R so base rests on y = 0)
const TUB_FLOOR_THICK: f32 = 0.058;// Inner floor surface y (= 2 * TUB_WALL_R)
const TUB_BOWL_FILLET: f32 = 0.25; // Generous plush curved lower bowl fillet!

// Faucet spout, inline tap valve, tub drain & studio floor drain (golvbrunn) positions
const TAP_SPOUT_POS: vec3f = vec3f(0.84, 0.85, 0.0);
const TAP_VALVE_POS: vec3f = vec3f(0.84, 1.08, 0.0);
const DRAIN_POS: vec3f = vec3f(-0.62, 0.059, 0.0);
const FLOOR_DRAIN_POS: vec2f = vec2f(1.06, 0.74);
const FLOOR_DRAIN_R: f32 = 0.105;

fn gridIdx(x: u32, y: u32, z: u32) -> u32 {
  return x + y * NX + z * (NX * NY);
}

fn waveIdx(x: u32, z: u32) -> u32 {
  return x + z * NX;
}

fn surfIdx(x: u32, z: u32) -> u32 {
  return x + z * SNX;
}

fn puddleIdx(x: u32, z: u32) -> u32 {
  return x + z * PNX;
}

fn cellToWorld(p: vec3f) -> vec3f {
  return BMIN + (p / vec3f(f32(NX), f32(NY), f32(NZ))) * BSIZE;
}

fn worldToCell(w: vec3f) -> vec3f {
  return ((w - BMIN) / BSIZE) * vec3f(f32(NX), f32(NY), f32(NZ));
}

// 2D stadium / pill signed distance in XZ plane (0 at perimeter, negative inside)
fn sdPillXZ(xz: vec2f, halfSeg: f32, rad: f32) -> f32 {
  let q = vec2f(max(abs(xz.x) - halfSeg, 0.0), xz.y);
  return length(q) - rad;
}

// Exact C1-smooth open rounded jelly-plastic pill bathtub shell SDF!
// Constructed from a smooth 2D profile (flat floor -> generous quarter-circle bowl -> vertical wall -> rolled half-round lip)
// thickened uniformly by TUB_WALL_R so every edge, shoulder, and rim is buttery smooth and glossy!
fn sdGlassTub(p: vec3f) -> f32 {
  let u = sdPillXZ(p.xz, TUB_HALF_SEG, TUB_MID_R);
  let y = p.y;
  let k = TUB_BOWL_FILLET;
  let fy = TUB_FLOOR_MID_Y;

  // 1. Flat floor centerline segment: u <= -k, y = fy
  let dFloor = length(vec2f(max(u + k, 0.0), y - fy));

  // 2. Quarter-circle lower bowl arc centered at (-k, fy + k) with radius k (theta in [-PI/2, 0])
  let ac = vec2f(-k, fy + k);
  let rel = vec2f(u, y) - ac;
  let theta = clamp(atan2(rel.y, rel.x), -1.5707963, 0.0);
  let arcPt = ac + vec2f(cos(theta), sin(theta)) * k;
  let dArc = length(vec2f(u, y) - arcPt);

  // 3. Vertical wall centerline segment: u = 0, y in [fy + k, TUB_RIM_CY]
  let dWall = length(vec2f(u, y - clamp(y, fy + k, TUB_RIM_CY)));

  return min(dFloor, min(dArc, dWall)) - TUB_WALL_R;
}

// Smooth outer volume enclosed by the tub exterior (for bounds/hit tests)
fn sdOuterTubVolume(p: vec3f) -> f32 {
  let dXZ = sdPillXZ(p.xz, TUB_HALF_SEG, TUB_OUTER_R);
  let k = TUB_BOWL_FILLET + TUB_WALL_R;
  let dWall = dXZ + k;
  let dBot = k - p.y;
  var d = length(max(vec2f(dWall, dBot), vec2f(0.0))) + min(max(dWall, dBot), 0.0) - k;
  d = max(d, -p.y);
  d = max(d, p.y - TUB_TOP_Y);
  return d;
}

// Exact matching inner cavity SDF: negative strictly INSIDE the water-holding jelly bowl!
fn sdInnerCavity(p: vec3f) -> f32 {
  let dXZ = sdPillXZ(p.xz, TUB_HALF_SEG, TUB_INNER_R);
  let k = TUB_BOWL_FILLET - TUB_WALL_R;
  let dWall = dXZ + k;
  let dBot = (TUB_FLOOR_THICK + k) - p.y;
  let dBowl = length(max(vec2f(dWall, dBot), vec2f(0.0))) + min(max(dWall, dBot), 0.0) - k;
  return max(dBowl, TUB_FLOOR_THICK - p.y);
}

fn isFluidCell(w: vec3f) -> bool {
  return sdInnerCavity(w) < -0.004 && w.y < TUB_TOP_Y - 0.006;
}

// Fast deterministic hashes & noise
fn hash13(p3: vec3u) -> f32 {
  var p = p3 * vec3u(374761393u, 668265263u, 2147483647u);
  var h = p.x ^ p.y ^ p.z;
  h = (h ^ (h >> 13u)) * 1274126177u;
  h = h ^ (h >> 16u);
  return f32(h & 0x00ffffffu) * (1.0 / 16777216.0);
}

fn hash33(p: vec3u) -> vec3f {
  var q = p * vec3u(1597334677u, 3812015801u, 2798796415u);
  q = (q.x ^ q.y ^ q.z) * vec3u(1597334677u, 3812015801u, 2798796415u);
  return vec3f(q & vec3u(0x00ffffffu)) * (1.0 / 16777216.0);
}

fn valueNoise3(p: vec3f) -> f32 {
  let i = floor(p);
  let f = fract(p);
  let u = f * f * (3.0 - 2.0 * f);
  let b = vec3u(vec3i(i) + vec3i(2048));
  let n000 = hash13(b + vec3u(0u, 0u, 0u));
  let n100 = hash13(b + vec3u(1u, 0u, 0u));
  let n010 = hash13(b + vec3u(0u, 1u, 0u));
  let n110 = hash13(b + vec3u(1u, 1u, 0u));
  let n001 = hash13(b + vec3u(0u, 0u, 1u));
  let n101 = hash13(b + vec3u(1u, 0u, 1u));
  let n011 = hash13(b + vec3u(0u, 1u, 1u));
  let n111 = hash13(b + vec3u(1u, 1u, 1u));
  let nx00 = mix(n000, n100, u.x);
  let nx10 = mix(n010, n110, u.x);
  let nx01 = mix(n001, n101, u.x);
  let nx11 = mix(n011, n111, u.x);
  return mix(mix(nx00, nx10, u.y), mix(nx01, nx11, u.y), u.z);
}

fn intersectBox(ro: vec3f, invRd: vec3f, bmin: vec3f, bmax: vec3f) -> vec2f {
  let t0 = (bmin - ro) * invRd;
  let t1 = (bmax - ro) * invRd;
  let tmin = min(t0, t1);
  let tmax = max(t0, t1);
  return vec2f(max(max(tmin.x, tmin.y), tmin.z), min(min(tmax.x, tmax.y), tmax.z));
}

// Active bath bomb struct (80 bytes, 16 slots): 3-color swirled pressed-powder sphere with full 3D orientation!
struct Bomb {
  posRad: vec4f,    // xyz world pos, w = current radius (0 = inactive)
  colorA: vec4f,    // rgb primary body color, w = initial radius
  colorB: vec4f,    // rgb ribbon stripe 1 color, w = fizzRate
  colorC: vec4f,    // rgb ribbon stripe 2 color, w = spinPhase (0..1)
  quat: vec4f,      // xyzw unit orientation quaternion (random 3D angle & tumbling!)
};

// Inverse unit-quaternion rotation (conjugate = (-q.xyz, q.w)) into bomb-local 3D space
fn bombLocal(rel: vec3f, q: vec4f) -> vec3f {
  let qi = -q.xyz;
  let t = 2.0 * cross(qi, rel);
  return rel + q.w * t + cross(qi, t);
}

// Exact 3D pressed-powder color map at a world offset \`rel\` from bomb center!
// Shared by BOTH the 3D rendered bomb AND the fluid/surface dye shaders so colors dissolve
// directly from whichever stripe or inner core of the tumbling ball is touching the water!
fn evalBombColorSrgb(b: Bomb, bi: u32, rel: vec3f) -> vec3f {
  let initRad = max(b.colorA.w, 0.01);
  let q = bombLocal(rel, b.quat);

  let warp = (valueNoise3(q * 28.0 + vec3f(f32(bi) * 4.3)) - 0.5) * 0.28
           + (valueNoise3(q * 72.0) - 0.5) * 0.10;
  let yn = q.y / initRad + warp;
  let rn = length(q) / initRad;

  var srgb = b.colorA.rgb;
  let bandB = smoothstep(0.06, 0.14, yn) * (1.0 - smoothstep(0.24, 0.34, yn));
  let bandC = smoothstep(-0.10, -0.02, yn) * (1.0 - smoothstep(0.06, 0.14, yn));
  let bandLowB = smoothstep(-0.62, -0.54, yn) * (1.0 - smoothstep(-0.46, -0.38, yn));
  let bandLowC = smoothstep(-0.74, -0.66, yn) * (1.0 - smoothstep(-0.60, -0.53, yn));

  srgb = mix(srgb, b.colorB.rgb, clamp(bandB + bandLowB, 0.0, 1.0));
  srgb = mix(srgb, b.colorC.rgb, clamp(bandC + bandLowC, 0.0, 1.0));

  // Hidden swirled colorful inner core exposed as outer layers physically carve away!
  let coreWarp = (valueNoise3(q * 34.0 + vec3f(f32(bi) * 9.1, 2.7, 1.4)) - 0.5) * 0.18;
  let coreMask = smoothstep(0.62, 0.44, rn + coreWarp);
  let coreSwirl = smoothstep(0.32, 0.68, valueNoise3(q * 48.0 + vec3f(3.1, f32(bi) * 5.2, 7.4)));
  let coreCol = mix(b.colorB.rgb, b.colorC.rgb, coreSwirl);
  return mix(srgb, coreCol, coreMask);
}

// GPU Particle struct (32 bytes, 131,072 particles)
// kind: 0 = twinkling mica glitter flake, 1 = effervescent fizz bubble, 2 = soft surface bath foam, 3 = splash droplet
struct Particle {
  posSize: vec4f,   // xyz world pos, w = size (<= 0 dead)
  velLife: vec4f,   // xyz vel, w = packed (bits 0..7 R, 8..15 G, 16..23 B, 24..25 kind, 26..31 life/phase)
};

// Store color + kind + life in two fields cleanly using bitcast<f32>(u32) in velLife.w?
// Even cleaner: use explicit u32 in Particle struct!
struct GpuParticle {
  pos: vec3f,
  size: f32,
  vel: vec3f,
  packed: u32, // 0..1 kind (0=glitter,1=bubble,2=foam,3=splash), 2..13 life(0..4095), 14..19 R(0..63), 20..25 G(0..63), 26..31 B(0..63)
};

fn packMeta(kind: u32, life: u32, col: vec3f) -> u32 {
  let r = u32(clamp(col.r, 0.0, 1.0) * 63.0);
  let g = u32(clamp(col.g, 0.0, 1.0) * 63.0);
  let b = u32(clamp(col.b, 0.0, 1.0) * 63.0);
  return (kind & 3u)
    | ((life & 4095u) << 2u)
    | ((r & 63u) << 14u)
    | ((g & 63u) << 20u)
    | ((b & 63u) << 26u);
}

fn metaKind(m: u32) -> u32 { return m & 3u; }
fn metaLife(m: u32) -> u32 { return (m >> 2u) & 4095u; }
fn metaColor(m: u32) -> vec3f {
  return vec3f(
    f32((m >> 14u) & 63u) * (1.0 / 63.0),
    f32((m >> 20u) & 63u) * (1.0 / 63.0),
    f32((m >> 26u) & 63u) * (1.0 / 63.0)
  );
}
`,t=`// 3D WebGPU Eulerian Navier-Stokes Fluid + 2D Surface Waves + 2D Floor Puddle Overflow + 131K Micro-Particles
// Grid: 128 x 48 x 64 inside the rounded jelly-plastic pill bathtub + 128 x 128 surrounding studio floor puddle grid!

struct SimUniforms {
  waterMeta: vec4f,    // x = waterLevel, y = tapOn (0..1), z = drainOn (0..1), w = dt
  timeMeta: vec4f,     // x = time, y = frame, z = pumpStrength, w = bombCount
  handPos: vec4f,      // xyz hand swirl pos in water, w = handActive (0/1)
  handVel: vec4f,      // xyz hand swirl velocity, w = splashEvent (0/1)
  splashPos: vec4f,    // xyz splash impact pos, w = splashRadius
  overflowMeta: vec4f, // x = globalOverflow (0..1), y = spillDirX, z = spillDirZ, w = sloshSpill (0..1)
};

struct Counters {
  particleHead: atomic<u32>,
  pad0: u32,
  pad1: u32,
  pad2: u32,
};

@group(0) @binding(0) var<uniform> sim: SimUniforms;
@group(0) @binding(1) var<storage, read> velSrc: array<vec4f>;
@group(0) @binding(2) var<storage, read_write> velDst: array<vec4f>;
@group(0) @binding(3) var<storage, read> dyeSrc: array<vec4f>;
@group(0) @binding(4) var<storage, read_write> dyeDst: array<vec4f>;
@group(0) @binding(5) var<storage, read_write> divBuf: array<f32>;
@group(0) @binding(6) var<storage, read> pressSrc: array<f32>;
@group(0) @binding(7) var<storage, read_write> pressDst: array<f32>;
@group(0) @binding(8) var<storage, read> waveSrc: array<vec2f>;
@group(0) @binding(9) var<storage, read_write> waveDst: array<vec2f>;
@group(0) @binding(10) var<storage, read> bombs: array<Bomb, 16>;
@group(0) @binding(11) var<storage, read_write> particles: array<GpuParticle>;
@group(0) @binding(12) var<storage, read_write> counters: Counters;
@group(0) @binding(13) var<storage, read> surfDyeSrc: array<vec4f>;
@group(0) @binding(14) var<storage, read_write> surfDyeDst: array<vec4f>;
@group(0) @binding(15) var<storage, read> puddleSrc: array<vec4f>;
@group(0) @binding(16) var<storage, read_write> puddleDst: array<vec4f>;
@group(0) @binding(17) var<storage, read> tubeFluidSrc: array<vec4f>;
@group(0) @binding(18) var<storage, read_write> tubeFluidDst: array<vec4f>;
@group(0) @binding(19) var causticTexOut: texture_storage_2d<rgba8unorm, write>;

const EMPTY_FLUSH_Y: f32 = TUB_FLOOR_THICK + 0.022;

fn clampCell(p: vec3i) -> vec3u {
  return vec3u(clamp(p, vec3i(0), vec3i(i32(NX) - 1, i32(NY) - 1, i32(NZ) - 1)));
}

fn sampleVel(c: vec3f) -> vec3f {
  let q = clamp(c - vec3f(0.5), vec3f(0.0), vec3f(f32(NX) - 1.001, f32(NY) - 1.001, f32(NZ) - 1.001));
  let i = vec3i(floor(q));
  let f = fract(q);
  let i0 = vec3u(i);
  let i1 = clampCell(i + vec3i(1));

  let v000 = velSrc[gridIdx(i0.x, i0.y, i0.z)].xyz;
  let v100 = velSrc[gridIdx(i1.x, i0.y, i0.z)].xyz;
  let v010 = velSrc[gridIdx(i0.x, i1.y, i0.z)].xyz;
  let v110 = velSrc[gridIdx(i1.x, i1.y, i0.z)].xyz;
  let v001 = velSrc[gridIdx(i0.x, i0.y, i1.z)].xyz;
  let v101 = velSrc[gridIdx(i1.x, i0.y, i1.z)].xyz;
  let v011 = velSrc[gridIdx(i0.x, i1.y, i1.z)].xyz;
  let v111 = velSrc[gridIdx(i1.x, i1.y, i1.z)].xyz;

  let x00 = mix(v000, v100, f.x);
  let x10 = mix(v010, v110, f.x);
  let x01 = mix(v001, v101, f.x);
  let x11 = mix(v011, v111, f.x);
  return mix(mix(x00, x10, f.y), mix(x01, x11, f.y), f.z);
}

fn sampleDye(c: vec3f) -> vec4f {
  let q = clamp(c - vec3f(0.5), vec3f(0.0), vec3f(f32(NX) - 1.001, f32(NY) - 1.001, f32(NZ) - 1.001));
  let i = vec3i(floor(q));
  let f = fract(q);
  let i0 = vec3u(i);
  let i1 = clampCell(i + vec3i(1));

  let d000 = dyeSrc[gridIdx(i0.x, i0.y, i0.z)];
  let d100 = dyeSrc[gridIdx(i1.x, i0.y, i0.z)];
  let d010 = dyeSrc[gridIdx(i0.x, i1.y, i0.z)];
  let d110 = dyeSrc[gridIdx(i1.x, i1.y, i0.z)];
  let d001 = dyeSrc[gridIdx(i0.x, i0.y, i1.z)];
  let d101 = dyeSrc[gridIdx(i1.x, i0.y, i1.z)];
  let d011 = dyeSrc[gridIdx(i0.x, i1.y, i1.z)];
  let d111 = dyeSrc[gridIdx(i1.x, i1.y, i1.z)];

  let x00 = mix(d000, d100, f.x);
  let x10 = mix(d010, d110, f.x);
  let x01 = mix(d001, d101, f.x);
  let x11 = mix(d011, d111, f.x);
  return mix(mix(x00, x10, f.y), mix(x01, x11, f.y), f.z);
}

fn sampleSurfDye(uv: vec2f) -> vec4f {
  let q = clamp(uv - vec2f(0.5), vec2f(0.0), vec2f(f32(SNX) - 1.001, f32(SNZ) - 1.001));
  let i = vec2u(floor(q));
  let f = fract(q);
  let i1 = min(i + vec2u(1u), vec2u(SNX - 1u, SNZ - 1u));
  let d00 = surfDyeSrc[surfIdx(i.x, i.y)];
  let d10 = surfDyeSrc[surfIdx(i1.x, i.y)];
  let d01 = surfDyeSrc[surfIdx(i.x, i1.y)];
  let d11 = surfDyeSrc[surfIdx(i1.x, i1.y)];
  return mix(mix(d00, d10, f.x), mix(d01, d11, f.x), f.y);
}

fn worldToSurf(xz: vec2f) -> vec2f {
  return vec2f(
    ((xz.x - BMIN.x) / BSIZE.x) * f32(SNX),
    ((xz.y - BMIN.z) / BSIZE.z) * f32(SNZ)
  );
}

fn sampleWaveSrc(xz: vec2f) -> f32 {
  let uC = ((xz.x - BMIN.x) / BSIZE.x) * f32(NX) - 0.5;
  let vC = ((xz.y - BMIN.z) / BSIZE.z) * f32(NZ) - 0.5;
  let q = clamp(vec2f(uC, vC), vec2f(0.0), vec2f(f32(NX) - 1.001, f32(NZ) - 1.001));
  let i = vec2u(floor(q));
  let f = fract(q);
  let i1 = min(i + vec2u(1u), vec2u(NX - 1u, NZ - 1u));
  let h00 = waveSrc[waveIdx(i.x, i.y)].x;
  let h10 = waveSrc[waveIdx(i1.x, i.y)].x;
  let h01 = waveSrc[waveIdx(i.x, i1.y)].x;
  let h11 = waveSrc[waveIdx(i1.x, i1.y)].x;
  return mix(mix(h00, h10, f.x), mix(h01, h11, f.x), f.y);
}

fn spawnPart(pos: vec3f, vel: vec3f, kind: u32, size: f32, life: u32, col: vec3f) {
  let slot = atomicAdd(&counters.particleHead, 1u) & P_MASK;
  particles[slot] = GpuParticle(pos, size, vel, packMeta(kind, life, col));
}

// -----------------------------------------------------------------------------
// 1. Velocity Advection + External Forces (Vertical Tap Jet, Pump, Drain Vortex, Bombs, Hand Slosh)
// -----------------------------------------------------------------------------
@compute @workgroup_size(4, 4, 4)
fn step_velocity(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= NX || gid.y >= NY || gid.z >= NZ) { return; }

  let idx = gridIdx(gid.x, gid.y, gid.z);
  let cf = vec3f(gid) + vec3f(0.5);
  let w = cellToWorld(cf);
  let waterY = sim.waterMeta.x;
  let dt = clamp(sim.waterMeta.w, 0.004, 0.025);

  let inTub = isFluidCell(w);
  if (!inTub || w.y > waterY + 0.02 || waterY <= EMPTY_FLUSH_Y) {
    velDst[idx] = vec4f(0.0);
    return;
  }

  // Semi-Lagrangian RK2 advection
  let v0 = velSrc[idx].xyz;
  let midW = w - v0 * (0.5 * dt);
  let vMid = sampleVel(worldToCell(midW));
  let backW = w - vMid * dt;
  var v = sampleVel(worldToCell(backW));

  v *= exp(-0.42 * dt);

  let tapOn = sim.waterMeta.y;
  let drainOn = sim.waterMeta.z;
  let time = sim.timeMeta.x;
  let pump = sim.timeMeta.z;

  // A. Gentle circulation flow along the curved pill tub
  if (pump > 0.01 && waterY > 0.14) {
    let dir = vec3f(-w.z * 0.42, 0.0, w.x * 0.14);
    let edgeMask = smoothstep(0.02, 0.14, -sdInnerCavity(w));
    v += dir * (pump * 0.65 * edgeMask * dt);
  }

  // B. Straight vertical faucet plunge jet directly beneath TAP_SPOUT_POS!
  if (tapOn > 0.05 && waterY > 0.08) {
    let impact = vec3f(TAP_SPOUT_POS.x, min(waterY - 0.02, 0.66), TAP_SPOUT_POS.z);
    let dTap = length(w - impact);
    if (dTap < 0.24) {
      let f = pow(1.0 - dTap / 0.24, 1.6) * tapOn;
      let swirlZ = 0.22 + 0.10 * sin(time * 1.4);
      v += vec3f(-0.78, -1.78, swirlZ) * (f * 3.8 * dt);
    }
  }

  // C. Active drain suction: strong basin-wide pull slides colored regions (pink -> blue -> pink) sequentially into the left drain!
  if (drainOn > 0.05 && waterY > 0.065) {
    let relD = w - DRAIN_POS;
    let rXZ = length(relD.xz);
    let d3 = length(relD);
    let toDrainXZ = -vec3f(relD.x, 0.0, relD.z) / max(rXZ, 0.05);
    v += toDrainXZ * (0.78 * drainOn * dt);
    if (d3 < 0.62) {
      let fall = pow(1.0 - d3 / 0.62, 1.35) * drainOn;
      let toDrain = -relD / max(d3, 0.03);
      let tang = vec3f(-relD.z, 0.0, relD.x) / max(rXZ, 0.03);
      v += (toDrain * 1.65 + tang * 1.15 + vec3f(0.0, -1.10, 0.0)) * (fall * 3.4 * dt);
    }
  }

  // D. Fizzing bath bombs inside the tub
  let nBombs = u32(sim.timeMeta.w + 0.5);
  for (var bi: u32 = 0u; bi < nBombs; bi = bi + 1u) {
    let b = bombs[bi];
    let rad = b.posRad.w;
    if (rad <= 0.002) { continue; }
    let bp = b.posRad.xyz;
    if (bp.y - rad > waterY + 0.02 || sdPillXZ(bp.xz, TUB_HALF_SEG, TUB_INNER_R) > 0.02) { continue; }
    let rel = w - bp;
    let dist = length(rel);
    let zone = rad + 0.22;
    if (dist < zone) {
      let fall = pow(1.0 - dist / zone, 1.4) * abs(b.colorB.w);
      let ang = time * 1.4 + f32(bi) * 2.1;
      let out = rel / max(dist, 0.02);
      // Organic radial effervescent plume + gentle downward/wandering convection (no artificial pinwheel swirl!)
      let drift = vec3f(cos(ang) * 0.36, -0.52 + 0.28 * sin(time * 1.8 + f32(bi)), sin(ang) * 0.36);
      v += (out * 0.62 + drift) * (fall * 2.15 * dt);
    }
  }

  // E. Responsive interactive hand swirl/slosh when dragging inside the bath!
  if (sim.handPos.w > 0.5) {
    let dH = length(w - sim.handPos.xyz);
    if (dH < 0.28) {
      let fall = pow(1.0 - dH / 0.28, 1.35);
      v += sim.handVel.xyz * (fall * 12.0 * dt);
    }
  }

  let spd = length(v);
  if (spd > 3.2) {
    v *= 3.2 / spd;
  }

  velDst[idx] = vec4f(v, 1.0);
}

// -----------------------------------------------------------------------------
// 2. Divergence
// -----------------------------------------------------------------------------
@compute @workgroup_size(4, 4, 4)
fn compute_divergence(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= NX || gid.y >= NY || gid.z >= NZ) { return; }
  let idx = gridIdx(gid.x, gid.y, gid.z);
  let w = cellToWorld(vec3f(gid) + vec3f(0.5));
  if (!isFluidCell(w) || w.y > sim.waterMeta.x + 0.02 || sim.waterMeta.x <= EMPTY_FLUSH_Y) {
    divBuf[idx] = 0.0;
    return;
  }

  let c = vec3i(gid);
  let vL = velSrc[gridIdx(clampCell(c + vec3i(-1, 0, 0)).x, gid.y, gid.z)];
  let vR = velSrc[gridIdx(clampCell(c + vec3i( 1, 0, 0)).x, gid.y, gid.z)];
  let vD = velSrc[gridIdx(gid.x, clampCell(c + vec3i(0, -1, 0)).y, gid.z)];
  let vU = velSrc[gridIdx(gid.x, clampCell(c + vec3i(0,  1, 0)).y, gid.z)];
  let vB = velSrc[gridIdx(gid.x, gid.y, clampCell(c + vec3i(0, 0, -1)).z)];
  let vF = velSrc[gridIdx(gid.x, gid.y, clampCell(c + vec3i(0, 0,  1)).z)];

  let uL = select(0.0, vL.x, vL.w > 0.5);
  let uR = select(0.0, vR.x, vR.w > 0.5);
  let uD = select(0.0, vD.y, vD.w > 0.5);
  let uU = select(0.0, vU.y, vU.w > 0.5);
  let uB = select(0.0, vB.z, vB.w > 0.5);
  let uF = select(0.0, vF.z, vF.w > 0.5);

  divBuf[idx] = 0.5 * ((uR - uL) + (uU - uD) + (uF - uB));
}

// -----------------------------------------------------------------------------
// 3. Jacobi Pressure Projection
// -----------------------------------------------------------------------------
@compute @workgroup_size(4, 4, 4)
fn jacobi_pressure(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= NX || gid.y >= NY || gid.z >= NZ) { return; }
  let idx = gridIdx(gid.x, gid.y, gid.z);
  let w = cellToWorld(vec3f(gid) + vec3f(0.5));
  if (!isFluidCell(w) || w.y > sim.waterMeta.x + 0.02 || sim.waterMeta.x <= EMPTY_FLUSH_Y) {
    pressDst[idx] = 0.0;
    return;
  }

  let c = vec3i(gid);
  let pC = pressSrc[idx];

  let iL = gridIdx(clampCell(c + vec3i(-1, 0, 0)).x, gid.y, gid.z);
  let iR = gridIdx(clampCell(c + vec3i( 1, 0, 0)).x, gid.y, gid.z);
  let iD = gridIdx(gid.x, clampCell(c + vec3i(0, -1, 0)).y, gid.z);
  let iU = gridIdx(gid.x, clampCell(c + vec3i(0,  1, 0)).y, gid.z);
  let iB = gridIdx(gid.x, gid.y, clampCell(c + vec3i(0, 0, -1)).z);
  let iF = gridIdx(gid.x, gid.y, clampCell(c + vec3i(0, 0,  1)).z);

  let pL = select(pC, pressSrc[iL], velSrc[iL].w > 0.5);
  let pR = select(pC, pressSrc[iR], velSrc[iR].w > 0.5);
  let pD = select(pC, pressSrc[iD], velSrc[iD].w > 0.5);
  let pU = select(0.0, pressSrc[iU], velSrc[iU].w > 0.5);
  let pB = select(pC, pressSrc[iB], velSrc[iB].w > 0.5);
  let pF = select(pC, pressSrc[iF], velSrc[iF].w > 0.5);

  pressDst[idx] = (pL + pR + pD + pU + pB + pF - divBuf[idx]) * (1.0 / 6.0);
}

// -----------------------------------------------------------------------------
// 4. Subtract Pressure Gradient
// -----------------------------------------------------------------------------
@compute @workgroup_size(4, 4, 4)
fn project_velocity(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= NX || gid.y >= NY || gid.z >= NZ) { return; }
  let idx = gridIdx(gid.x, gid.y, gid.z);
  let vIn = velSrc[idx];
  if (vIn.w < 0.5) {
    velDst[idx] = vec4f(0.0);
    return;
  }

  let c = vec3i(gid);
  let pC = pressSrc[idx];
  let iL = gridIdx(clampCell(c + vec3i(-1, 0, 0)).x, gid.y, gid.z);
  let iR = gridIdx(clampCell(c + vec3i( 1, 0, 0)).x, gid.y, gid.z);
  let iD = gridIdx(gid.x, clampCell(c + vec3i(0, -1, 0)).y, gid.z);
  let iU = gridIdx(gid.x, clampCell(c + vec3i(0,  1, 0)).y, gid.z);
  let iB = gridIdx(gid.x, gid.y, clampCell(c + vec3i(0, 0, -1)).z);
  let iF = gridIdx(gid.x, gid.y, clampCell(c + vec3i(0, 0,  1)).z);

  let pL = select(pC, pressSrc[iL], velSrc[iL].w > 0.5);
  let pR = select(pC, pressSrc[iR], velSrc[iR].w > 0.5);
  let pD = select(pC, pressSrc[iD], velSrc[iD].w > 0.5);
  let pU = select(0.0, pressSrc[iU], velSrc[iU].w > 0.5);
  let pB = select(pC, pressSrc[iB], velSrc[iB].w > 0.5);
  let pF = select(pC, pressSrc[iF], velSrc[iF].w > 0.5);

  let grad = 0.5 * vec3f(pR - pL, pU - pD, pF - pB);
  velDst[idx] = vec4f(vIn.xyz - grad, 1.0);
}

// -----------------------------------------------------------------------------
// 5. Advect 3D Dye + Bath Bomb Dissolution Plumes + Fresh Tap Dilution + Drain Flush
// -----------------------------------------------------------------------------
@compute @workgroup_size(4, 4, 4)
fn advect_dye(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= NX || gid.y >= NY || gid.z >= NZ) { return; }
  let idx = gridIdx(gid.x, gid.y, gid.z);
  let cf = vec3f(gid) + vec3f(0.5);
  let w = cellToWorld(cf);
  let waterY = sim.waterMeta.x;
  let dt = clamp(sim.waterMeta.w, 0.004, 0.025);

  if (!isFluidCell(w) || w.y > waterY + 0.02 || waterY <= EMPTY_FLUSH_Y) {
    dyeDst[idx] = vec4f(0.0);
    return;
  }

  let v0 = velSrc[idx].xyz;
  let midW = w - v0 * (0.5 * dt);
  let vMid = sampleVel(worldToCell(midW));
  let backW = w - vMid * dt;
  var d = sampleDye(worldToCell(backW));

  let tapOn = sim.waterMeta.y;
  let drainOn = sim.waterMeta.z;
  let time = sim.timeMeta.x;

  // Fresh clear water pouring vertically from the ceiling supply pipe dilutes dye cleanly as tub fills
  if (tapOn > 0.05) {
    let impact = vec3f(TAP_SPOUT_POS.x, min(waterY - 0.02, 0.66), TAP_SPOUT_POS.z);
    let dTap = length(w - impact);
    if (dTap < 0.26) {
      let clearMask = pow(1.0 - dTap / 0.26, 1.4) * tapOn;
      d *= exp(-3.8 * clearMask * dt);
    }
    // Gentle fresh-water dilution across the basin while refilling!
    d *= exp(-0.14 * tapOn * dt);
  }

  if (drainOn > 0.05) {
    let dDrain = length(w - DRAIN_POS);
    if (dDrain < 0.055) {
      // Only sink right inside the open drain hole so vivid left-side bath colors flow intact into the spiral tube!
      d *= exp(-0.55 * drainOn * dt);
    }
    let shallowFlush = smoothstep(EMPTY_FLUSH_Y + 0.032, EMPTY_FLUSH_Y, waterY);
    d *= exp(-(0.06 + 5.5 * shallowFlush) * drainOn * dt);
  }

  // Bath bomb dissolution -> swirling 3-color pigment plumes (only for bombs inside the tub!)
  let nBombs = u32(sim.timeMeta.w + 0.5);
  for (var bi: u32 = 0u; bi < nBombs; bi = bi + 1u) {
    let b = bombs[bi];
    let rad = b.posRad.w;
    if (rad <= 0.003) { continue; }
    let bp = b.posRad.xyz;
    if (bp.y - rad > waterY + 0.01 || sdPillXZ(bp.xz, TUB_HALF_SEG, TUB_INNER_R) > 0.02) { continue; }

    let rel = w - bp;
    let dist = length(rel);
    let shell = rad + 0.072;
    if (dist < shell) {
      // Sample the EXACT color on the 3D tumbling bath bomb surface facing this underwater point!
      let contactRel = (rel / max(dist, 0.001)) * rad;
      let contactY = bp.y + contactRel.y;
      if (contactY <= waterY + 0.02) {
        let turb = valueNoise3(w * 12.0 + vec3f(time * 1.1, -time * 1.5, f32(bi) * 5.7));
        let col = evalBombColorSrgb(b, bi, contactRel);

        let fall = smoothstep(shell, max(0.0, rad - 0.02), dist);
        let isFoam = b.colorB.w < 0.0;
        let fRate = abs(b.colorB.w);
        // Foam bombs release only a delicate silky pearl tint underwater so vivid colors beneath stay clear!
        let dyeGain = select(6.2, 1.15, isFoam);
        let inject = fall * fRate * (1.2 + 1.1 * turb) * dyeGain * dt;

        let newDens = min(3.2, d.a + inject);
        let newRgb = d.rgb + col * inject;
        if (newDens > 2.4) {
          let s = 2.4 / newDens;
          d = vec4f(newRgb * s, 2.4);
        } else {
          d = vec4f(newRgb, newDens);
        }
      }
    }
  }

  d *= exp(-0.008 * dt);
  dyeDst[idx] = d;
}

// -----------------------------------------------------------------------------
// 5b. High-Res 256 x 128 Marbled Surface Pigment & Creamy Froth Advection
// -----------------------------------------------------------------------------
@compute @workgroup_size(8, 8)
fn advect_surf_dye(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= SNX || gid.y >= SNZ) { return; }
  let x = gid.x;
  let z = gid.y;
  let idx = surfIdx(x, z);

  let wx = BMIN.x + ((f32(x) + 0.5) / f32(SNX)) * BSIZE.x;
  let wz = BMIN.z + ((f32(z) + 0.5) / f32(SNZ)) * BSIZE.z;
  let waterY = sim.waterMeta.x;
  let dPill = sdPillXZ(vec2f(wx, wz), TUB_HALF_SEG, TUB_INNER_R - 0.004);

  if (dPill > 0.0 || waterY <= EMPTY_FLUSH_Y) {
    surfDyeDst[idx] = vec4f(0.0);
    return;
  }

  let dt = clamp(sim.waterMeta.w, 0.004, 0.025);
  let time = sim.timeMeta.x;
  let sampleY = max(0.08, waterY - 0.028);

  let nBombs = u32(sim.timeMeta.w + 0.5);
  var surfPush = vec2f(0.0);
  if (sim.waterMeta.z > 0.05) {
    // Pull surface marbling & foam smoothly toward the open drain across the whole tub!
    let toDr = DRAIN_POS.xz - vec2f(wx, wz);
    let drLen = max(length(toDr), 0.04);
    let pullStr = (0.28 + 0.72 * smoothstep(1.6, 0.10, drLen)) * sim.waterMeta.z;
    surfPush += (toDr / drLen) * pullStr * 0.55;
  }
  for (var bi: u32 = 0u; bi < nBombs; bi = bi + 1u) {
    let b = bombs[bi];
    let rad = b.posRad.w;
    if (rad <= 0.004 || abs(b.posRad.y - waterY) > rad + 0.10 || sdPillXZ(b.posRad.xz, TUB_HALF_SEG, TUB_INNER_R) > 0.02) { continue; }
    let rel = vec2f(wx - b.posRad.x, wz - b.posRad.z);
    let dist = length(rel);
    let isFoam = b.colorB.w < 0.0;
    let pushR = select(0.42, 0.62, isFoam);
    if (dist > 0.005 && dist < pushR) {
      let fall = pow(1.0 - dist / pushR, 1.5) * abs(b.colorB.w);
      surfPush += (rel / dist) * (fall * select(0.34, 0.52, isFoam));
    }
  }

  let v0 = sampleVel(worldToCell(vec3f(wx, sampleY, wz))).xz + surfPush;
  let midXZ = vec2f(wx, wz) - v0 * (0.5 * dt);
  let vMid = sampleVel(worldToCell(vec3f(midXZ.x, sampleY, midXZ.y))).xz + surfPush;
  let backXZ = vec2f(wx, wz) - vMid * dt;
  var sd = sampleSurfDye(worldToSurf(backXZ));

  // Gentle pillowy 3D foam mound spreading (for sd.a > 1.0) so foam billows smoothly into cozy clouds!
  let xL = select(x - 1u, x, x == 0u);
  let xR = select(x + 1u, x, x >= SNX - 1u);
  let zD = select(z - 1u, z, z == 0u);
  let zU = select(z + 1u, z, z >= SNZ - 1u);
  let nL = surfDyeSrc[surfIdx(xL, z)];
  let nR = surfDyeSrc[surfIdx(xR, z)];
  let nD = surfDyeSrc[surfIdx(x, zD)];
  let nU = surfDyeSrc[surfIdx(x, zU)];
  let maxN = max(max(nL.a, nR.a), max(nD.a, nU.a));
  if (maxN > 1.04 || sd.a > 1.04) {
    let avgN = (nL + nR + nD + nU) * 0.25;
    // Diffuse excess foam pile smoothly outward so lush Cloud Foam billows all the way to & over the rim!
    let spreadK = clamp(4.2 * dt, 0.0, 0.18);
    let foamExcess = max(0.0, avgN.a - 1.0);
    let curExcess = max(0.0, sd.a - 1.0);
    if (foamExcess > curExcess) {
      let addH = (foamExcess - curExcess) * spreadK * 1.65;
      let avgCol = avgN.rgb / max(avgN.a, 0.001);
      let prevCol = select(avgCol, sd.rgb / max(sd.a, 0.001), sd.a > 0.005);
      let newA = min(4.2, sd.a + addH);
      let mixCol = mix(prevCol, avgCol, clamp(addH / max(newA, 0.01) * 2.0, 0.0, 0.85));
      sd = vec4f(mixCol * newA, newA);
    }
  }

  // Vertical tap plunges fresh clear water & whips up extra fluffy foam if foam is already present!
  if (sim.waterMeta.y > 0.05) {
    let dTap = length(vec2f(wx, wz) - TAP_SPOUT_POS.xz);
    if (dTap < 0.19) {
      let clearT = pow(1.0 - dTap / 0.19, 1.4) * sim.waterMeta.y;
      if (sd.a <= 1.05) {
        sd *= exp(-3.8 * clearT * dt);
      } else {
        // Running water whips up fluffy bubble foam even more!
        let whip = clearT * 0.45 * dt;
        let newA = min(3.2, sd.a + whip);
        sd = vec4f((sd.rgb / max(sd.a, 0.001)) * newA, newA);
      }
      if (dTap < 0.075) {
        let foamRing = smoothstep(0.075, 0.015, dTap) * sim.waterMeta.y;
        let fNoise = 0.55 + 0.45 * valueNoise3(vec3f(wx * 42.0, time * 5.0, wz * 42.0));
        let addF = foamRing * fNoise * 1.4 * dt;
        let capA = max(1.0, sd.a);
        let newA = min(capA, sd.a + addF);
        sd = vec4f(sd.rgb + vec3f(0.98, 0.99, 1.0) * (newA - sd.a), newA);
      }
    }
    // Gently dilute old thin surface marbling as fresh water fills in (while keeping 3D bubble clouds buoyant!)
    if (sd.a <= 1.05) {
      sd *= exp(-0.16 * sim.waterMeta.y * dt);
    }
  }

  if (sim.waterMeta.z > 0.05) {
    let dDr = length(vec2f(wx - DRAIN_POS.x, wz - DRAIN_POS.z));
    if (dDr < 0.075) {
      sd *= exp(-1.2 * sim.waterMeta.z * dt);
    }
    let shallowFlush = smoothstep(EMPTY_FLUSH_Y + 0.034, EMPTY_FLUSH_Y, waterY);
    sd *= exp(-(0.08 + 6.0 * shallowFlush) * sim.waterMeta.z * dt);
  }

  // Bath bombs paint marbled ribbons (a <= 1.0); Cloud Foam bombs (fizzRate < 0) billow thick 3D foam (a up to 3.2)!
  for (var bi: u32 = 0u; bi < nBombs; bi = bi + 1u) {
    let b = bombs[bi];
    let rad = b.posRad.w;
    if (rad <= 0.004) { continue; }
    if (abs(b.posRad.y - waterY) > rad + 0.12 || sdPillXZ(b.posRad.xz, TUB_HALF_SEG, TUB_INNER_R) > 0.02) { continue; }

    let rel = vec2f(wx - b.posRad.x, wz - b.posRad.z);
    let dist = length(rel);
    let isFoam = b.colorB.w < 0.0;
    let fRate = abs(b.colorB.w);

    if (isFoam) {
      let outerF = rad + 0.28;
      if (dist < outerF) {
        let puffN = 0.65 + 0.35 * valueNoise3(vec3f(wx * 14.0, time * 1.8, wz * 14.0));
        let ring = smoothstep(outerF, max(0.0, rad * 0.35), dist);
        let addFoam = ring * fRate * puffN * 6.8 * dt;
        let prevCol = select(vec3f(0.98, 0.99, 1.0), sd.rgb / max(sd.a, 0.001), sd.a > 0.02);
        // Keep cloud foam snowy warm-white while letting existing bath colors softly kiss it!
        let snowCol = mix(vec3f(0.99, 0.99, 1.0), b.colorB.rgb, 0.10);
        let newA = min(4.2, sd.a + addFoam);
        let blended = mix(prevCol, snowCol, clamp(addFoam / max(newA, 0.15) * 1.45, 0.0, 0.88));
        sd = vec4f(blended * newA, newA);
      }
      continue;
    }

    let outer = rad + 0.088;
    if (dist < outer) {
      // Exact 3D point on the tumbling bath bomb touching the waterline on the side facing (wx, wz) — NO fake spirals!
      let dy = clamp(waterY - b.posRad.y, -rad * 0.96, rad * 0.96);
      let rRing = sqrt(max(0.0001, rad * rad - dy * dy));
      let dirXZ = rel / max(dist, 0.001);
      let contactRel = vec3f(dirXZ.x * rRing, dy, dirXZ.y * rRing);

      // Soft fizz effervescence right along the dissolving waterline edge
      let microN = valueNoise3(vec3f(wx * 26.0, time * 1.4, wz * 26.0));
      let ballCol = evalBombColorSrgb(b, bi, contactRel);
      let fizzLighten = smoothstep(0.62, 0.94, microN) * 0.24;
      let col = mix(ballCol, vec3f(0.98, 0.98, 0.99), fizzLighten);

      let ring = smoothstep(outer, max(0.0, rad - 0.015), dist);
      let amt = clamp(ring * fRate * (0.78 + 0.44 * microN) * 6.2 * dt, 0.0, 0.85);
      let prevCol = select(col, sd.rgb / max(sd.a, 0.001), sd.a > 0.003);
      // Preserve thick 3D foam height (> 1.0) while gently tinting it with pastel bath colors!
      let newA = select(min(1.0, sd.a + amt), sd.a, sd.a > 1.0);
      let tintStrength = select(clamp(amt / max(newA, 0.004) * 1.55, 0.0, 1.0), clamp(amt * 0.45, 0.0, 0.35), sd.a > 1.0);
      let blended = mix(prevCol, col, tintStrength);
      sd = vec4f(blended * newA, newA);
    }
  }

  // Gentle natural decay: thin marbling fades very slowly, 3D foam clouds linger luxuriously!
  if (sd.a > 1.0) {
    let nextA = max(1.0, sd.a - 0.012 * dt);
    sd = vec4f((sd.rgb / max(sd.a, 0.001)) * nextA, nextA);
  } else {
    sd *= exp(-0.016 * dt);
  }
  surfDyeDst[idx] = sd;
}

// -----------------------------------------------------------------------------
// 6. 2D Water Surface Heightfield Ripples & Slosh Waves (128 x 64)
// -----------------------------------------------------------------------------
@compute @workgroup_size(8, 8)
fn step_waves(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= NX || gid.y >= NZ) { return; }
  let x = gid.x;
  let z = gid.y;
  let idx = waveIdx(x, z);

  let wx = BMIN.x + ((f32(x) + 0.5) / f32(NX)) * BSIZE.x;
  let wz = BMIN.z + ((f32(z) + 0.5) / f32(NZ)) * BSIZE.z;
  let waterY = sim.waterMeta.x;
  let dPill = sdPillXZ(vec2f(wx, wz), TUB_HALF_SEG, TUB_INNER_R - 0.006);

  if (dPill > 0.0 || waterY <= EMPTY_FLUSH_Y) {
    waveDst[idx] = vec2f(0.0);
    return;
  }

  let cur = waveSrc[idx];
  var h = cur.x;
  var vh = cur.y;

  let xL = select(x - 1u, x, x == 0u);
  let xR = select(x + 1u, x, x >= NX - 1u);
  let zD = select(z - 1u, z, z == 0u);
  let zU = select(z + 1u, z, z >= NZ - 1u);

  let lap = (waveSrc[waveIdx(xL, z)].x + waveSrc[waveIdx(xR, z)].x
           + waveSrc[waveIdx(x, zD)].x + waveSrc[waveIdx(x, zU)].x) * 0.25 - h;

  let dt = clamp(sim.waterMeta.w, 0.004, 0.02);
  let time = sim.timeMeta.x;

  vh += lap * 50.0 * dt;
  vh *= exp(-1.55 * dt);

  // Vertical tap splash ripples right at TAP_SPOUT_POS.xz
  if (sim.waterMeta.y > 0.05) {
    let dTap = length(vec2f(wx, wz) - TAP_SPOUT_POS.xz);
    if (dTap < 0.085) {
      let pulse = sin(time * 24.0) * 0.6 + sin(time * 37.0 + dTap * 30.0) * 0.4;
      vh += (1.0 - dTap / 0.085) * pulse * sim.waterMeta.y * 0.85 * dt;
    }
  }

  // Drain vortex dimple
  if (sim.waterMeta.z > 0.05) {
    let dDr = length(vec2f(wx - DRAIN_POS.x, wz - DRAIN_POS.z));
    if (dDr < 0.16) {
      let dip = pow(1.0 - dDr / 0.16, 2.0);
      h = mix(h, -0.022 * dip * sim.waterMeta.z, 3.5 * dt);
    }
  }

  // Splash impact when a new bath bomb plops in
  if (sim.handVel.w > 0.5) {
    let dSp = length(vec2f(wx - sim.splashPos.x, wz - sim.splashPos.z));
    let sr = max(0.06, sim.splashPos.w);
    if (dSp < sr) {
      vh -= pow(1.0 - dSp / sr, 1.5) * 1.65;
    }
  }

  // Bath bomb fizzing micro-ripples
  let nBombs = u32(sim.timeMeta.w + 0.5);
  for (var bi: u32 = 0u; bi < nBombs; bi = bi + 1u) {
    let b = bombs[bi];
    let rad = b.posRad.w;
    if (rad <= 0.004 || sdPillXZ(b.posRad.xz, TUB_HALF_SEG, TUB_INNER_R) > 0.02) { continue; }
    if (abs(b.posRad.y - waterY) < rad + 0.08) {
      let dB = length(vec2f(wx - b.posRad.x, wz - b.posRad.z));
      if (dB < rad + 0.04) {
        let fizz = sin(time * 19.0 + f32(bi) * 4.3 + dB * 45.0);
        vh += (1.0 - dB / (rad + 0.04)) * fizz * 0.18 * abs(b.colorB.w) * dt;
      }
    }
  }

  // Strong directional hand slosh wake (builds real bow-wave crest ahead of hand & trough behind!)
  if (sim.handPos.w > 0.5) {
    let relH = vec2f(wx - sim.handPos.x, wz - sim.handPos.z);
    let dH = length(relH);
    let hSpd = length(sim.handVel.xz);
    if (dH < 0.18 && hSpd > 0.02) {
      let fall = 1.0 - dH / 0.18;
      let moveDir = sim.handVel.xz / max(hSpd, 0.001);
      let ahead = dot(relH, moveDir) / max(dH, 0.02);
      // Pushes water up ahead of the hand and carves a trough behind!
      vh += fall * (ahead * 1.55 - 0.35) * min(3.0, hSpd) * 6.5 * dt;
    }
  }

  h += vh * dt;
  h = clamp(h, -0.095, 0.095);
  h *= smoothstep(0.004, -0.024, dPill);
  waveDst[idx] = vec2f(h, vh);
}

// Studio wet-room floor topography: subtle organic micro-relief + gentle slope (golvfall) toward the floor drain!
fn floorTopo(xz: vec2f) -> f32 {
  let micro = valueNoise3(vec3f(xz.x * 2.4, 1.7, xz.y * 2.4)) * 0.080
            + valueNoise3(vec3f(xz.x * 5.8, 4.1, xz.y * 5.8)) * 0.032;
  let dDrain = length(xz - FLOOR_DRAIN_POS);
  let slope = smoothstep(0.06, 2.25, dDrain) * 0.28 - smoothstep(0.42, 0.04, dDrain) * 0.15;
  return micro + slope;
}

// -----------------------------------------------------------------------------
// 6b. 2D Studio Floor Puddle Overflow Simulation (128 x 128)
//     Organic shallow-water spreading with wet-room fall into the floor drain (golvbrunn)!
// -----------------------------------------------------------------------------
@compute @workgroup_size(8, 8)
fn step_puddle(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= PNX || gid.y >= PNZ) { return; }
  let x = gid.x;
  let z = gid.y;
  let idx = puddleIdx(x, z);

  let wx = PMIN.x + ((f32(x) + 0.5) / f32(PNX)) * PSIZE.x;
  let wz = PMIN.y + ((f32(z) + 0.5) / f32(PNZ)) * PSIZE.y;
  let xz = vec2f(wx, wz);

  let dOuter = sdPillXZ(xz, TUB_HALF_SEG, TUB_OUTER_R);
  // Only strictly under the flat floor contact pad (inset by rounded lower bowl fillet!) stays dry
  let padLimit = -0.22;
  if (dOuter < padLimit) {
    puddleDst[idx] = vec4f(0.0);
    return;
  }

  let cur = puddleSrc[idx];
  let xL = select(x - 1u, x, x == 0u);
  let xR = select(x + 1u, x, x >= PNX - 1u);
  let zD = select(z - 1u, z, z == 0u);
  let zU = select(z + 1u, z, z >= PNZ - 1u);

  let pL = puddleSrc[puddleIdx(xL, z)];
  let pR = puddleSrc[puddleIdx(xR, z)];
  let pD = puddleSrc[puddleIdx(x, zD)];
  let pU = puddleSrc[puddleIdx(x, zU)];

  let dt = clamp(sim.waterMeta.w, 0.004, 0.025);
  let time = sim.timeMeta.x;

  let eW = PSIZE.x / f32(PNX);
  let eZ = PSIZE.y / f32(PNZ);
  let h0 = floorTopo(xz);
  let hL = floorTopo(vec2f(wx - eW, wz));
  let hR = floorTopo(vec2f(wx + eW, wz));
  let hD = floorTopo(vec2f(wx, wz - eZ));
  let hU = floorTopo(vec2f(wx, wz + eZ));

  // Separate flat floor water depth (0..1) from overflowed 3D pure-white foam mounds (> 1.0)!
  let wCur = min(cur.a, 1.0);
  let wL = min(pL.a, 1.0);
  let wR = min(pR.a, 1.0);
  let wD = min(pD.a, 1.0);
  let wU = min(pU.a, 1.0);

  // Capillary surface tension holds delicate splashes, while deeper floods stream cleanly down the golvfall to the drain!
  let sMin = 0.058;
  let fL = max(0.0, (wL + hL) - (wCur + h0) - 0.004) * smoothstep(sMin * 0.55, sMin * 1.40, wL);
  let fR = max(0.0, (wR + hR) - (wCur + h0) - 0.004) * smoothstep(sMin * 0.55, sMin * 1.40, wR);
  let fD = max(0.0, (wD + hD) - (wCur + h0) - 0.004) * smoothstep(sMin * 0.55, sMin * 1.40, wD);
  let fU = max(0.0, (wU + hU) - (wCur + h0) - 0.004) * smoothstep(sMin * 0.55, sMin * 1.40, wU);

  let oL = select(0.0, max(0.0, (wCur + h0) - (wL + hL) - 0.004), sdPillXZ(vec2f(wx - eW, wz), TUB_HALF_SEG, TUB_OUTER_R) >= padLimit) * smoothstep(sMin * 0.55, sMin * 1.40, wCur);
  let oR = select(0.0, max(0.0, (wCur + h0) - (wR + hR) - 0.004), sdPillXZ(vec2f(wx + eW, wz), TUB_HALF_SEG, TUB_OUTER_R) >= padLimit) * smoothstep(sMin * 0.55, sMin * 1.40, wCur);
  let oD = select(0.0, max(0.0, (wCur + h0) - (wD + hD) - 0.004), sdPillXZ(vec2f(wx, wz - eZ), TUB_HALF_SEG, TUB_OUTER_R) >= padLimit) * smoothstep(sMin * 0.55, sMin * 1.40, wCur);
  let oU = select(0.0, max(0.0, (wCur + h0) - (wU + hU) - 0.004), sdPillXZ(vec2f(wx, wz + eZ), TUB_HALF_SEG, TUB_OUTER_R) >= padLimit) * smoothstep(sMin * 0.55, sMin * 1.40, wCur);

  let spreadRate = clamp(5.4 * dt, 0.0, 0.18);
  let inDepth = (fL + fR + fD + fU) * spreadRate;
  let outDepth = min(wCur * 0.80, (oL + oR + oD + oU) * spreadRate);

  let cL = pL.rgb / max(pL.a, 0.001);
  let cR = pR.rgb / max(pR.a, 0.001);
  let cD = pD.rgb / max(pD.a, 0.001);
  let cU = pU.rgb / max(pU.a, 0.001);
  let cCur = cur.rgb / max(cur.a, 0.001);

  let inRgb = (cL * fL + cR * fR + cD * fD + cU * fU) * spreadRate;
  var nextA = max(0.0, wCur - outDepth + inDepth);
  var nextRgb = max(vec3f(0.0), cCur * (wCur - outDepth) + inRgb);

  // Pillowy pure-white 3D foam spreading on the studio floor (encoded in puddle.a > 1.0)!
  let fCur = max(0.0, cur.a - 1.0);
  let avgNF = (max(0.0, pL.a - 1.0) + max(0.0, pR.a - 1.0) + max(0.0, pD.a - 1.0) + max(0.0, pU.a - 1.0)) * 0.25;
  var nextFoam = fCur;
  if (avgNF > fCur) {
    nextFoam = min(2.2, fCur + (avgNF - fCur) * clamp(3.6 * dt, 0.0, 0.16) * 1.65);
  }

  // Nearest tub perimeter unit outward normal & corresponding inside-rim water point
  let spineX = clamp(wx, -TUB_HALF_SEG, TUB_HALF_SEG);
  let outVec = vec2f(wx - spineX, wz);
  let outLen = max(length(outVec), 0.001);
  let outDir = outVec / outLen;
  let rimInXZ = vec2f(spineX, 0.0) + outDir * (TUB_INNER_R - 0.075);

  let globalOverflow = sim.overflowMeta.x;
  let sloshSpill = sim.overflowMeta.w;
  let spillDir = sim.overflowMeta.yz;

  // Inject real colored bathwater onto the floor when overflowing or sloshing over the rim!
  if ((globalOverflow > 0.01 || sloshSpill > 0.01) && dOuter >= -0.06 && dOuter < 0.40) {
    let surfColSample = sampleSurfDye(worldToSurf(rimInXZ));
    // Also grab deeper 3D water dye near the rim so spilled puddles carry rich vivid bath colors!
    let deepSample = sampleDye(worldToCell(vec3f(rimInXZ.x, max(0.18, sim.waterMeta.x * 0.62), rimInXZ.y)));
    let clearBathTint = vec3f(0.68, 0.86, 0.94);
    var bathCol = clearBathTint;
    if (deepSample.a > 0.03) {
      bathCol = mix(bathCol, deepSample.rgb / max(deepSample.a, 0.001), clamp(deepSample.a * 0.95, 0.0, 0.92));
    }
    if (surfColSample.a > 0.03) {
      bathCol = mix(bathCol, surfColSample.rgb / max(surfColSample.a, 0.001), clamp(surfColSample.a * 1.1, 0.0, 0.85));
    }

    var inject = 0.0;

    // 1. Overfill / too-many-bombs displacement spill in organic localized streams!
    if (globalOverflow > 0.01 && dOuter < 0.19) {
      let rimBand = smoothstep(0.19, 0.0, dOuter);
      let streamRaw = valueNoise3(vec3f(outDir.x * 4.2 + time * 0.15, 2.0, outDir.y * 4.2 - time * 0.12));
      let streamMod = pow(smoothstep(0.32, 0.82, streamRaw), 1.8);
      inject += globalOverflow * rimBand * streamMod * 0.88 * dt;
    }

    // 2. Vigorous hand-slosh splash arcing out onto the studio floor on the side pushed toward!
    if (sloshSpill > 0.01) {
      let align = pow(max(0.0, dot(outDir, spillDir)), 2.8);
      let waveRim = max(0.0, sampleWaveSrc(rimInXZ));
      let splashZone = smoothstep(0.40, 0.10, dOuter) * smoothstep(-0.04, 0.05, dOuter);
      let blobN = smoothstep(0.25, 0.78, valueNoise3(vec3f(wx * 5.2, time * 1.6, wz * 5.2)));
      inject += sloshSpill * (align * 0.95 + smoothstep(0.02, 0.075, waveRim) * 0.55) * splashZone * blobN * 2.2 * dt;
    }

    if (inject > 0.0001) {
      nextA = min(1.0, nextA + inject);
      nextRgb = nextRgb + bathCol * inject;
    }
  }

  // If a bath bomb hopped onto the floor & sits in wet water, let it bleed vivid colorful swirls into the puddle!
  let nBombs = u32(sim.timeMeta.w + 0.5);
  for (var bi: u32 = 0u; bi < nBombs; bi = bi + 1u) {
    let b = bombs[bi];
    let rad = b.posRad.w;
    if (rad <= 0.004) { continue; }
    if (sdPillXZ(b.posRad.xz, TUB_HALF_SEG, TUB_OUTER_R) > 0.0 && b.posRad.y < rad + 0.08) {
      let dB = length(xz - b.posRad.xz);
      if (dB < rad + 0.24 && nextA > 0.015) {
        let fall = smoothstep(rad + 0.24, 0.0, dB);
        let ang = atan2(wz - b.posRad.z, wx - b.posRad.x);
        let bTint = mix(b.colorA.rgb, b.colorB.rgb, 0.5 + 0.5 * sin(ang * 2.0 + time * 1.5 + f32(bi)));
        let bleed = fall * 1.85 * dt;
        let curC = nextRgb / max(nextA, 0.001);
        nextRgb = mix(curC, bTint, clamp(bleed, 0.0, 0.75)) * nextA;
      }
    }
  }

  // Pure-white whipped foam overflowing over the rolled tub rim onto the studio floor!
  if (dOuter >= -0.05 && dOuter < 0.30) {
    let rimSurf = sampleSurfDye(worldToSurf(rimInXZ));
    let rimPile = max(0.0, rimSurf.a - 1.0);
    let rimFoamTopY = sim.waterMeta.x + rimPile * 0.044;
    let foamOver = clamp((rimFoamTopY - (TUB_TOP_Y - 0.028)) * 8.0, 0.0, 1.0);
    if (foamOver > 0.01) {
      let rimBand = smoothstep(0.30, 0.0, dOuter);
      let lobeRaw = valueNoise3(vec3f(outDir.x * 4.8 + time * 0.06, 3.1, outDir.y * 4.8 - time * 0.05));
      let lobe = smoothstep(0.24, 0.78, lobeRaw);
      nextFoam = min(2.2, nextFoam + foamOver * rimBand * (0.35 + 0.65 * lobe) * 1.85 * dt);
    }
  }

  // Floor drain (golvbrunn) actively swallows spilled floor water & melts foam reaching the grate!
  let dFloorDrain = length(xz - FLOOR_DRAIN_POS);
  if (dFloorDrain < FLOOR_DRAIN_R * 1.55) {
    let sink = smoothstep(FLOOR_DRAIN_R * 1.55, FLOOR_DRAIN_R * 0.35, dFloorDrain) * 9.5;
    let drainK = exp(-sink * dt);
    nextA *= drainK;
    nextRgb *= drainK;
    nextFoam *= exp(-sink * 0.55 * dt);
  }
  // Gentle continuous floor runoff / dry-off & foam melt when not actively overflowing
  let runoffRate = select(0.032, 0.010, globalOverflow > 0.02 || sloshSpill > 0.02)
                 + max(0.0, nextA - 0.24) * 0.28;
  let runoffK = exp(-runoffRate * dt);
  nextA *= runoffK;
  nextRgb *= runoffK;
  nextFoam = max(0.0, nextFoam - 0.022 * dt);

  // Keep floor puddle edges cleanly bounded inside PMIN..PMAX
  let edgeFade = smoothstep(0.0, 0.18, min(min(wx - PMIN.x, PMAX.x - wx), min(wz - PMIN.y, PMAX.y - wz)));
  nextA *= edgeFade;
  nextRgb *= edgeFade;
  nextFoam *= edgeFade;

  // Keep normalized color intensity bounded
  let maxRgb = max(nextRgb.r, max(nextRgb.g, nextRgb.b));
  if (maxRgb > nextA * 1.15 && maxRgb > 0.001) {
    nextRgb *= (nextA * 1.15) / maxRgb;
  }

  if (nextFoam > 0.002) {
    let outA = 1.0 + nextFoam;
    puddleDst[idx] = vec4f(vec3f(0.96, 0.98, 1.0) * outA, outA);
  } else {
    puddleDst[idx] = vec4f(nextRgb, clamp(nextA, 0.0, 1.0));
  }
}

// -----------------------------------------------------------------------------
// 6c. 1D Colored Liquid Advection Along the Clear Spiral Drain Tube (512 segments)
//     Draws live bathwater color from the left drain column & sends crisp color bands through the loops!
// -----------------------------------------------------------------------------
@compute @workgroup_size(64)
fn step_drain_tube(@builtin(global_invocation_id) gid: vec3u) {
  let idx = gid.x;
  if (idx >= TUBE_FLUID_N) { return; }

  let waterY = sim.waterMeta.x;
  let drainOn = sim.waterMeta.z;
  let dt = clamp(sim.waterMeta.w, 0.004, 0.025);
  let time = sim.timeMeta.x;

  let hasWater = waterY > TUB_FLOOR_THICK + 0.014;
  // Lively spiral flow (~1.1s across both visible loops) so distinct pink / blue / pink bands visibly race through the loops!
  var flowSpeed = 0.28;
  if (drainOn > 0.05) {
    flowSpeed = select(0.30, 0.44 + 0.22 * smoothstep(0.08, 0.56, waterY), hasWater) * drainOn;
  }

  let backPos = f32(idx) - flowSpeed * f32(TUBE_FLUID_N) * dt;
  var outVal = vec4f(0.0);

  if (backPos < 0.0) {
    // Inlet directly beneath the drain plug — faithfully captures the live color on the LEFT side of the bathtub!
    if (drainOn > 0.05 && hasWater) {
      let yBot = TUB_FLOOR_THICK + 0.030;
      let yTop = max(yBot, waterY - 0.022);
      let yMid = mix(yBot, yTop, 0.52);

      // Probe sweeps tightly around the left-side drain vortex (x ~ -0.78..-0.40, z ~ -0.18..+0.18)
      // so adjacent colored streams on the left of the tub enter in crisp alternating bands (pink -> blue -> pink)!
      let swirlAng = time * 2.55;
      let rOrb = 0.10 + 0.07 * sin(time * 1.15);
      let intakeXZ = DRAIN_POS.xz + vec2f(cos(swirlAng) * rOrb + 0.04, sin(swirlAng) * rOrb);

      // Sample the full vertical column right at the moving intake streamline + surface marbling directly above it
      let dBot = sampleDye(worldToCell(vec3f(intakeXZ.x, yBot, intakeXZ.y)));
      let dMid = sampleDye(worldToCell(vec3f(intakeXZ.x, yMid, intakeXZ.y)));
      let dTop = sampleDye(worldToCell(vec3f(intakeXZ.x, yTop, intakeXZ.y)));

      let volRgb = dBot.rgb * 1.0 + dMid.rgb * 1.5 + dTop.rgb * 1.7;
      let volA   = dBot.a   * 1.0 + dMid.a   * 1.5 + dTop.a   * 1.7;

      let s1 = sampleSurfDye(worldToSurf(intakeXZ));
      let s1C = min(s1.a, 1.0);
      let s1Rgb = (s1.rgb / max(s1.a, 0.001)) * s1C;
      // Weight colored marbling strongly, white foam lightly so vibrant underwater hues shine cleanly
      let s1W = select(1.45, 0.20, s1.a > 1.15);
      let surfRgb = s1Rgb * s1W;
      let surfA   = s1C   * s1W;

      var totalRgb = volRgb + surfRgb;
      var totalA   = volA   + surfA;

      // Fallback neighbor check on the left half of the tub if the exact throat streamline momentarily hits a clear gap
      // while vibrant colored bathwater sits right beside the drain!
      if (totalA < 0.045) {
        let nearXZ = DRAIN_POS.xz + vec2f(0.16, sin(swirlAng * 0.8) * 0.14);
        let dNear = sampleDye(worldToCell(vec3f(nearXZ.x, yMid, nearXZ.y)))
                  + sampleDye(worldToCell(vec3f(nearXZ.x, yTop, nearXZ.y)));
        let sNear = sampleSurfDye(worldToSurf(nearXZ));
        let sNC = min(sNear.a, 1.0);
        let sNW = select(0.95, 0.15, sNear.a > 1.15);
        totalRgb += dNear.rgb * 0.75 + (sNear.rgb / max(sNear.a, 0.001)) * (sNC * sNW);
        totalA   += dNear.a   * 0.75 + sNC * sNW;
      }

      let clearWater = vec3f(0.62, 0.88, 0.96);
      var col = clearWater;
      if (totalA > 0.010) {
        let normCol = totalRgb / max(totalA, 0.001);
        let pigmentMix = smoothstep(0.010, 0.095, totalA);
        col = mix(clearWater, normCol, pigmentMix);
      }

      // Organic gurgling air pockets when water gets very low
      let gurgle = 0.88 + 0.12 * sin(time * 13.0) * cos(time * 7.3);
      let shallowAir = smoothstep(0.072, 0.13, waterY);
      let fill = clamp(drainOn * mix(0.45, 1.0, shallowAir) * gurgle, 0.0, 1.0);
      outVal = vec4f(col * fill, fill);
    } else {
      // Closed plug or empty tub -> air enters behind remaining liquid so it drains away cleanly!
      outVal = vec4f(0.0);
    }
  } else {
    // Clamped Catmull-Rom cubic advection preserves razor-crisp pink / blue / pink color bands along both spiral loops!
    let i1 = u32(clamp(floor(backPos), 0.0, f32(TUBE_FLUID_N - 1u)));
    let i0 = select(i1 - 1u, 0u, i1 == 0u);
    let i2 = min(i1 + 1u, TUBE_FLUID_N - 1u);
    let i3 = min(i1 + 2u, TUBE_FLUID_N - 1u);
    let f = fract(backPos);
    let f2 = f * f;
    let f3 = f2 * f;
    let p0 = tubeFluidSrc[i0];
    let p1 = tubeFluidSrc[i1];
    let p2 = tubeFluidSrc[i2];
    let p3 = tubeFluidSrc[i3];
    let cr = 0.5 * (
      (2.0 * p1)
      + (-p0 + p2) * f
      + (2.0 * p0 - 5.0 * p1 + 4.0 * p2 - p3) * f2
      + (-p0 + 3.0 * p1 - 3.0 * p2 + p3) * f3
    );
    outVal = clamp(cr, min(p1, p2), max(p1, p2));
  }

  tubeFluidDst[idx] = outVal;
}

// -----------------------------------------------------------------------------
// 7. Spawn Fine Micro-Splash Droplets, Overflow Spill Droplets & Pinpoint Fizz Specks
// -----------------------------------------------------------------------------
@compute @workgroup_size(64)
fn spawn_particles(@builtin(global_invocation_id) gid: vec3u) {
  let tid = gid.x;
  let frame = u32(sim.timeMeta.y);
  let waterY = sim.waterMeta.x;
  let rnd = hash33(vec3u(tid + 1u, frame * 29u + 7u, frame * 53u + 13u));

  // A. Tiny micro-splash beads & entrained air specks right at vertical tap entry (threads 0..23)
  if (tid < 24u) {
    if (sim.waterMeta.y > 0.05 && waterY > 0.08 && rnd.x < 0.38 * sim.waterMeta.y) {
      let impact = vec3f(TAP_SPOUT_POS.x, waterY, TAP_SPOUT_POS.z);
      let ang = rnd.y * 6.28318;
      let rOff = 0.012 + rnd.z * 0.022;
      let off = vec3f(cos(ang) * rOff, 0.004, sin(ang) * rOff);
      if (rnd.x < 0.18) {
        let v = vec3f(cos(ang) * (0.16 + rnd.z * 0.24), 0.28 + rnd.y * 0.40, sin(ang) * (0.16 + rnd.z * 0.24));
        spawnPart(impact + off, v, 3u, 0.0022 + rnd.z * 0.0022, 320u, vec3f(0.96, 0.99, 1.0));
      } else {
        let v = vec3f((rnd.y - 0.5) * 0.22, -0.58 - rnd.z * 0.32, (rnd.z - 0.5) * 0.22);
        spawnPart(impact + vec3f(off.x * 0.6, -0.015, off.z * 0.6), v, 1u, 0.0014 + rnd.z * 0.0014, 520u, vec3f(0.95, 0.99, 1.0));
      }
    }
    return;
  }

  // B. Bath bomb splash crown droplets on water impact (threads 24..63)
  if (tid < 64u) {
    if (sim.handVel.w > 0.5) {
      let sp = sim.splashPos.xyz;
      let a = rnd.x * 6.28318;
      let r = 0.018 + rnd.y * 0.045;
      let vel = vec3f(cos(a) * (0.32 + rnd.z * 0.52), 0.48 + rnd.y * 0.68, sin(a) * (0.32 + rnd.z * 0.52));
      spawnPart(sp + vec3f(cos(a) * r, 0.008, sin(a) * r), vel, 3u, 0.0030 + rnd.z * 0.0032, 380u, vec3f(0.96, 0.99, 1.0));
    }
    return;
  }

  // C. Overflow & slosh splash droplets arcing over the rounded jelly rim down onto the floor! (threads 64..103)
  if (tid < 104u) {
    let spillTotal = max(sim.overflowMeta.x, sim.overflowMeta.w);
    if (spillTotal > 0.03 && rnd.x < spillTotal * 0.85) {
      let spillDir = sim.overflowMeta.yz;
      let isSlosh = sim.overflowMeta.w > sim.overflowMeta.x * 0.8;
      // Pick rim angle biased toward slosh direction when sloshing, or around full pill when overfilled
      var ang = rnd.y * 6.28318;
      if (isSlosh && length(spillDir) > 0.1) {
        let baseAng = atan2(spillDir.y, spillDir.x);
        ang = baseAng + (rnd.y - 0.5) * 1.45;
      }
      let outDir = vec2f(cos(ang), sin(ang));
      // Project smoothly onto the rounded pill rim perimeter!
      let spineX = clamp(outDir.x * 0.95, -TUB_HALF_SEG, TUB_HALF_SEG);
      let rimXZ = vec2f(spineX, 0.0) + outDir * (TUB_MID_R + 0.018);
      let spawnP = vec3f(rimXZ.x, TUB_TOP_Y + 0.006, rimXZ.y);
      let outSpeed = select(0.18 + rnd.z * 0.24, 0.42 + rnd.z * 0.62, isSlosh);
      let upSpeed = select(0.08 + rnd.x * 0.16, 0.28 + rnd.x * 0.48, isSlosh);
      let vel = vec3f(outDir.x * outSpeed, upSpeed, outDir.y * outSpeed);
      spawnPart(spawnP, vel, 3u, 0.0036 + rnd.z * 0.0040, 960u, vec3f(0.92, 0.97, 1.0));
    }
    return;
  }

  // D. Active bath bombs inside tub -> ultra-fine pinpoint effervescent micro-fizz specks
  let nBombs = u32(sim.timeMeta.w + 0.5);
  if (nBombs == 0u || waterY <= EMPTY_FLUSH_Y) { return; }

  let bi = (tid - 104u) % nBombs;
  let b = bombs[bi];
  let rad = b.posRad.w;
  if (rad <= 0.003) { return; }
  let bp = b.posRad.xyz;
  if (bp.y - rad > waterY + 0.01 || sdPillXZ(bp.xz, TUB_HALF_SEG, TUB_INNER_R) > 0.02) { return; }

  let zN = rnd.x * 2.0 - 1.0;
  let phi = rnd.y * 6.28318;
  let xy = sqrt(max(0.0, 1.0 - zN * zN));
  let dir = vec3f(xy * cos(phi), zN, xy * sin(phi));
  let p = bp + dir * (rad * 0.98);
  if (p.y > waterY + 0.012 || !isFluidCell(p)) { return; }

  let prog = clamp(1.0 - rad / max(b.colorA.w, 0.01), 0.0, 1.0);
  let tint = mix(b.colorA.rgb, b.colorB.rgb, smoothstep(0.25, 0.75, prog));
  let roll = hash13(vec3u(tid, frame * 41u, bi * 17u + 3u));

  if (roll < 0.14 * abs(b.colorB.w)) {
    let bVel = dir * (0.09 + rnd.z * 0.14) + vec3f(0.0, 0.18 + rnd.z * 0.22, 0.0);
    let bCol = mix(vec3f(1.0), tint, 0.35);
    spawnPart(p, bVel, 1u, 0.0012 + rnd.z * 0.0013, 520u, bCol);
  }
}

// -----------------------------------------------------------------------------
// 8. Update 131K Particles (including overflow droplets arcing all the way to the studio floor!)
// -----------------------------------------------------------------------------
@compute @workgroup_size(128)
fn update_particles(@builtin(global_invocation_id) gid: vec3u) {
  let idx = gid.x;
  if (idx >= P_COUNT) { return; }

  var pt = particles[idx];
  if (pt.size <= 0.0001) { return; }

  let dt = clamp(sim.waterMeta.w, 0.004, 0.025);
  let waterY = sim.waterMeta.x;
  let drainOn = sim.waterMeta.z;
  let time = sim.timeMeta.x;

  let kind = metaKind(pt.packed);
  var life = metaLife(pt.packed);
  let col = metaColor(pt.packed);

  let decay = select(select(1u, 10u, kind == 1u), 12u, kind == 3u);
  if (life <= decay) {
    pt.size = 0.0;
    particles[idx] = pt;
    return;
  }
  life -= decay;

  if (kind != 3u && waterY <= EMPTY_FLUSH_Y) {
    pt.size = 0.0;
    particles[idx] = pt;
    return;
  }

  if (drainOn > 0.05 && kind != 3u) {
    let dDr = length(pt.pos - DRAIN_POS);
    if (dDr < 0.065) {
      pt.size = 0.0;
      particles[idx] = pt;
      return;
    }
  }

  let fluidV = sampleVel(worldToCell(pt.pos));

  if (kind == 0u) {
    pt.size = 0.0;
    particles[idx] = pt;
    return;
  } else if (kind == 1u) {
    let wobble = vec3f(sin(time * 11.0 + f32(idx) * 0.43) * 0.05, 0.28, cos(time * 9.7 + f32(idx) * 0.61) * 0.05);
    pt.vel = mix(pt.vel, fluidV * 0.85 + wobble, clamp(5.5 * dt, 0.0, 1.0));
    pt.pos += pt.vel * dt;
    if (pt.pos.y >= waterY - 0.003) {
      pt.size = 0.0;
      particles[idx] = pt;
      return;
    }
  } else if (kind == 2u) {
    let surfV = sampleVel(worldToCell(vec3f(pt.pos.x, max(0.08, waterY - 0.02), pt.pos.z)));
    pt.vel = mix(pt.vel, vec3f(surfV.x, 0.0, surfV.z) * 0.85, clamp(4.5 * dt, 0.0, 1.0));
    pt.pos.x += pt.vel.x * dt;
    pt.pos.z += pt.vel.z * dt;
    pt.pos.y = waterY + 0.003;
    if (waterY <= 0.07) {
      pt.size = 0.0;
      particles[idx] = pt;
      return;
    }
  } else {
    // --- SPLASH / OVERFLOW WATER DROPLET (air parabola!) ---
    pt.vel.y -= 3.6 * dt;
    pt.pos += pt.vel * dt;
    let insideTubXZ = sdPillXZ(pt.pos.xz, TUB_HALF_SEG, TUB_INNER_R) < 0.0;
    let hitY = select(0.004, waterY, insideTubXZ);
    if (pt.pos.y <= hitY && pt.vel.y < 0.0) {
      pt.size = 0.0;
      particles[idx] = pt;
      return;
    }
  }

  // Keep submerged particles cleanly inside the curved pill tub
  if (kind != 3u) {
    let dCav = sdInnerCavity(pt.pos);
    if (dCav > -0.012) {
      let cx = clamp(pt.pos.x, -TUB_HALF_SEG, TUB_HALF_SEG);
      let toIn = vec3f(cx - pt.pos.x, max(0.0, 0.25 - pt.pos.y), -pt.pos.z);
      let l = length(toIn);
      if (l > 1e-4) {
        pt.pos += (toIn / l) * (dCav + 0.015);
      }
      pt.vel *= 0.6;
    }
    pt.pos.y = max(pt.pos.y, TUB_FLOOR_THICK + 0.01);
  }

  pt.packed = packMeta(kind, life, col);
  particles[idx] = pt;
}

// -----------------------------------------------------------------------------
// 9. Pre-baked 512 x 256 World-Space Chromatic Caustics + Foam Shadow Map
//    Runs once per frame (~131K compute threads) instead of millions of 2x-DPR fragment pixels!
// -----------------------------------------------------------------------------
fn voronoiCausticCellFluid(p: vec2f, time: f32) -> f32 {
  let n = floor(p);
  let f = fract(p);
  var d1 = 8.0;
  var d2 = 8.0;
  for (var j = -1; j <= 1; j = j + 1) {
    for (var i = -1; i <= 1; i = i + 1) {
      let g = vec2f(f32(i), f32(j));
      let h = hash33(vec3u(vec3i(i32(n.x) + i + 4096, i32(n.y) + j + 4096, 19)));
      let anim = vec2f(
        sin(time * (0.95 + h.z * 0.45) + h.x * 6.28318),
        cos(time * (0.85 + h.x * 0.45) + h.y * 6.28318)
      ) * 0.36;
      let o = vec2f(0.5) + anim;
      let r = g + o - f;
      let d = length(r);
      if (d < d1) {
        d2 = d1;
        d1 = d;
      } else if (d < d2) {
        d2 = d;
      }
    }
  }
  let edge = d2 - d1;
  let filament = exp(-edge * 7.8);
  let vertexBoost = pow(clamp(d1 * 1.15, 0.0, 1.0), 3.0);
  return filament * (0.65 + 0.75 * vertexBoost);
}

@compute @workgroup_size(8, 8)
fn bake_caustics(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= CAUSTIC_W || gid.y >= CAUSTIC_H) { return; }

  let waterY = sim.waterMeta.x;
  let time = sim.timeMeta.x;
  if (waterY <= 0.09) {
    textureStore(causticTexOut, vec2i(gid.xy), vec4f(0.0, 0.0, 0.0, 1.0));
    return;
  }

  let xz = vec2f(
    CAUSTIC_MIN.x + ((f32(gid.x) + 0.5) / f32(CAUSTIC_W)) * CAUSTIC_SIZE.x,
    CAUSTIC_MIN.y + ((f32(gid.y) + 0.5) / f32(CAUSTIC_H)) * CAUSTIC_SIZE.y
  );

  // 5-tap penumbra lookup of surface foam/bubble coverage right where sunlight enters the water
  let s0 = sampleSurfDye(worldToSurf(xz)).a;
  let s1 = sampleSurfDye(worldToSurf(xz + vec2f(0.045, 0.0))).a;
  let s2 = sampleSurfDye(worldToSurf(xz - vec2f(0.045, 0.0))).a;
  let s3 = sampleSurfDye(worldToSurf(xz + vec2f(0.0, 0.045))).a;
  let s4 = sampleSurfDye(worldToSurf(xz - vec2f(0.0, 0.045))).a;
  let foamCover = s0 * 0.40 + (s1 + s2 + s3 + s4) * 0.15;

  let causticLight = 1.0 - smoothstep(0.24, 0.88, foamCover);
  let foamFloorShade = mix(1.0, 0.62, smoothstep(0.62, 1.35, foamCover));

  var cRGB = vec3f(0.0);
  if (causticLight > 0.005) {
    let e = 0.026;
    let hC = sampleWaveSrc(xz);
    let hL = sampleWaveSrc(xz - vec2f(e, 0.0));
    let hR = sampleWaveSrc(xz + vec2f(e, 0.0));
    let hB = sampleWaveSrc(xz - vec2f(0.0, e));
    let hF = sampleWaveSrc(xz + vec2f(0.0, e));
    let wGrad = vec2f(hR - hL, hF - hB) * (0.5 / e);
    let lapFocus = max(0.0, (4.0 * hC - hL - hR - hB - hF) * 24.0);

    let depthScale = clamp(waterY * 1.1, 0.25, 0.85);
    let base = xz + wGrad * (0.14 * depthScale);
    let rot = mat2x2f(0.7986, -0.6018, 0.6018, 0.7986);
    let disp = normalize(vec2f(0.56, 0.35)) * (0.013 * depthScale);

    let pG1 = base * 6.4 + vec2f(time * 0.16, -time * 0.12);
    let pG2 = (rot * base) * 9.8 + vec2f(-time * 0.19, time * 0.14);
    let c1 = voronoiCausticCellFluid(pG1, time);
    let c2 = voronoiCausticCellFluid(pG2, time * 1.15);
    let c1Shift = voronoiCausticCellFluid(pG1 + disp * 6.4, time);

    let cG = c1 * 0.72 + c2 * 0.52;
    let cR = c1Shift * 0.72 + c2 * 0.52;
    let cB = max(0.0, (2.0 * c1 - c1Shift)) * 0.72 + c2 * 0.52;

    cRGB = pow(clamp(vec3f(cR, cG, cB), vec3f(0.0), vec3f(1.6)), vec3f(2.05)) * 1.12 + vec3f(lapFocus * 0.60);
    cRGB *= causticLight;
  }

  // Pack HDR caustics * 0.25 into rgb (range 0..4.0) and soft foam floor shade into alpha!
  textureStore(causticTexOut, vec2i(gid.xy), vec4f(clamp(cRGB * 0.25, vec3f(0.0), vec3f(1.0)), foamFloorShade));
}
`,n=`// Modern Rounded Glossy Jelly-Plastic Pill Bathtub + 3D Volumetric Dye + High-Res Surface Marbling
// + Vertical Aerated Tap Plunge + Textured 3-Color Bath Bombs + Refractive Caustics + Floor Puddles + Warm Steam

struct RenderUniforms {
  viewProj: mat4x4f,
  camPos: vec4f,      // xyz, fovTan
  camRight: vec4f,    // xyz, aspect
  camUp: vec4f,       // xyz, time
  camFwd: vec4f,      // xyz, waterLevel
  fxMeta: vec4f,      // tapOn (0..1), drainOn (0..1), bombCount, frame
  res: vec4f,         // width, height, 1/width, 1/height
  overflowMeta: vec4f,// x = spillIntensity (0..1), y = spillDirX, z = spillDirZ, w = sloshEnergy
  duckPos: vec4f,     // xyz = duck world pos, w = yaw radians
  duckTilt: vec4f,    // x = pitch, y = roll, z = squish/bob, w = sceneFlags bitmask (1=hasFoam, 2=hasFloorBomb, 4=hasOverflowFoam)
};

struct TubeGeo {
  pts: array<vec4f, 128>, // xyz centerline pos, w = normalized arc-length s (0..1)
};

@group(0) @binding(0) var<uniform> u: RenderUniforms;
@group(0) @binding(1) var<storage, read> dyeBuf: array<vec4f>;
@group(0) @binding(2) var<storage, read> waveBuf: array<vec2f>;
@group(0) @binding(3) var<storage, read> bombs: array<Bomb, 16>;
@group(0) @binding(4) var<storage, read> surfDyeBuf: array<vec4f>;
@group(0) @binding(5) var<storage, read> puddleBuf: array<vec4f>;
@group(0) @binding(6) var<storage, read> tubeFluidBuf: array<vec4f>;
@group(0) @binding(7) var<uniform> tubeGeo: TubeGeo;

// Pre-baked world-space caustics + half-resolution volumetric water & steam textures (used by fs_main)
@group(1) @binding(0) var linearSamp: sampler;
@group(1) @binding(1) var causticTex: texture_2d<f32>;
@group(1) @binding(2) var volScatterTex: texture_2d<f32>;
@group(1) @binding(3) var volTransTex: texture_2d<f32>;
@group(1) @binding(4) var volSteamTex: texture_2d<f32>;

struct VsOut {
  @builtin(position) pos: vec4f,
  @location(0) ndc: vec2f,
};

@vertex
fn vs_main(@builtin(vertex_index) vid: u32) -> VsOut {
  var p = array<vec2f, 3>(
    vec2f(-1.0, -1.0),
    vec2f(3.0, -1.0),
    vec2f(-1.0, 3.0)
  );
  var out: VsOut;
  out.pos = vec4f(p[vid], 0.0, 1.0);
  out.ndc = p[vid];
  return out;
}

const SUN_DIR: vec3f = vec3f(0.56, 0.75, 0.35);
const SUN_COL: vec3f = vec3f(1.85, 1.76, 1.62);
const SKY_TOP: vec3f = vec3f(0.58, 0.57, 0.55);
const SKY_HOR: vec3f = vec3f(0.74, 0.72, 0.68);

fn clampCellR(p: vec3i) -> vec3u {
  return vec3u(clamp(p, vec3i(0), vec3i(i32(NX) - 1, i32(NY) - 1, i32(NZ) - 1)));
}

fn sampleDye3D(w: vec3f) -> vec4f {
  let c = worldToCell(w);
  let q = clamp(c - vec3f(0.5), vec3f(0.0), vec3f(f32(NX) - 1.001, f32(NY) - 1.001, f32(NZ) - 1.001));
  let i = vec3i(floor(q));
  let f = fract(q);
  let i0 = vec3u(i);
  let i1 = clampCellR(i + vec3i(1));

  let d000 = dyeBuf[gridIdx(i0.x, i0.y, i0.z)];
  let d100 = dyeBuf[gridIdx(i1.x, i0.y, i0.z)];
  let d010 = dyeBuf[gridIdx(i0.x, i1.y, i0.z)];
  let d110 = dyeBuf[gridIdx(i1.x, i1.y, i0.z)];
  let d001 = dyeBuf[gridIdx(i0.x, i0.y, i1.z)];
  let d101 = dyeBuf[gridIdx(i1.x, i0.y, i1.z)];
  let d011 = dyeBuf[gridIdx(i0.x, i1.y, i1.z)];
  let d111 = dyeBuf[gridIdx(i1.x, i1.y, i1.z)];

  let x00 = mix(d000, d100, f.x);
  let x10 = mix(d010, d110, f.x);
  let x01 = mix(d001, d101, f.x);
  let x11 = mix(d011, d111, f.x);
  return mix(mix(x00, x10, f.y), mix(x01, x11, f.y), f.z);
}

// High-res 256 x 128 bilinear surface marbling lookup
fn sampleSurfDye2D(xz: vec2f) -> vec4f {
  let uCoord = ((xz.x - BMIN.x) / BSIZE.x) * f32(SNX) - 0.5;
  let vCoord = ((xz.y - BMIN.z) / BSIZE.z) * f32(SNZ) - 0.5;
  let q = clamp(vec2f(uCoord, vCoord), vec2f(0.0), vec2f(f32(SNX) - 1.001, f32(SNZ) - 1.001));
  let i = vec2u(floor(q));
  let f = fract(q);
  let i1 = min(i + vec2u(1u), vec2u(SNX - 1u, SNZ - 1u));
  let d00 = surfDyeBuf[surfIdx(i.x, i.y)];
  let d10 = surfDyeBuf[surfIdx(i1.x, i.y)];
  let d01 = surfDyeBuf[surfIdx(i.x, i1.y)];
  let d11 = surfDyeBuf[surfIdx(i1.x, i1.y)];
  return mix(mix(d00, d10, f.x), mix(d01, d11, f.x), f.y);
}

// 128 x 128 bilinear floor puddle lookup
fn samplePuddle2D(xz: vec2f) -> vec4f {
  if (xz.x <= PMIN.x || xz.x >= PMAX.x || xz.y <= PMIN.y || xz.y >= PMAX.y) {
    return vec4f(0.0);
  }
  let uC = ((xz.x - PMIN.x) / PSIZE.x) * f32(PNX) - 0.5;
  let vC = ((xz.y - PMIN.y) / PSIZE.y) * f32(PNZ) - 0.5;
  let q = clamp(vec2f(uC, vC), vec2f(0.0), vec2f(f32(PNX) - 1.001, f32(PNZ) - 1.001));
  let i = vec2u(floor(q));
  let f = fract(q);
  let i1 = min(i + vec2u(1u), vec2u(PNX - 1u, PNZ - 1u));
  let p00 = puddleBuf[puddleIdx(i.x, i.y)];
  let p10 = puddleBuf[puddleIdx(i1.x, i.y)];
  let p01 = puddleBuf[puddleIdx(i.x, i1.y)];
  let p11 = puddleBuf[puddleIdx(i1.x, i1.y)];
  return mix(mix(p00, p10, f.x), mix(p01, p11, f.x), f.y);
}

fn sampleWaveH(xz: vec2f) -> f32 {
  let uC = ((xz.x - BMIN.x) / BSIZE.x) * f32(NX) - 0.5;
  let vC = ((xz.y - BMIN.z) / BSIZE.z) * f32(NZ) - 0.5;
  let q = clamp(vec2f(uC, vC), vec2f(0.0), vec2f(f32(NX) - 1.001, f32(NZ) - 1.001));
  let i = vec2u(floor(q));
  let f = fract(q);
  let i1 = min(i + vec2u(1u), vec2u(NX - 1u, NZ - 1u));
  let h00 = waveBuf[waveIdx(i.x, i.y)].x;
  let h10 = waveBuf[waveIdx(i1.x, i.y)].x;
  let h01 = waveBuf[waveIdx(i.x, i1.y)].x;
  let h11 = waveBuf[waveIdx(i1.x, i1.y)].x;
  return mix(mix(h00, h10, f.x), mix(h01, h11, f.x), f.y);
}

fn calcWaveNormal(xz: vec2f, time: f32) -> vec3f {
  let e = 0.020;
  let hL = sampleWaveH(xz - vec2f(e, 0.0));
  let hR = sampleWaveH(xz + vec2f(e, 0.0));
  let hB = sampleWaveH(xz - vec2f(0.0, e));
  let hF = sampleWaveH(xz + vec2f(0.0, e));
  let microX = sin(xz.x * 16.0 + time * 1.55) * cos(xz.y * 14.0 - time * 1.2) * 0.015
             + sin(xz.x * 29.0 - xz.y * 19.0 + time * 2.1) * 0.006;
  let microZ = cos(xz.x * 15.0 - time * 1.3) * sin(xz.y * 17.0 + time * 1.5) * 0.015
             + cos(xz.x * 23.0 + xz.y * 27.0 - time * 1.9) * 0.006;
  return normalize(vec3f((hL - hR) * (0.82 / e) + microX, 1.0, (hB - hF) * (0.82 / e) + microZ));
}

// 3D Sculpted Bath Foam Heightfield above waterY (driven by surfDyeBuf.a > 1.0 from Cloud Foam bombs!)
struct FoamSample {
  topY: f32,
  pile: f32,
  bubble: f32,
  hero: f32,
  col: vec3f,
};

// True 1:1 spherical soap-bubble cluster in world meters: returns (domeHeightMeters, normalizedCrown 0..1)
// Exact max-union of true spheres gives plump round bubbles with crisp V-crevice seams!
fn voronoiSphereMeters(xz: vec2f, cellSize: f32, seedZ: i32, density: f32) -> vec2f {
  let p = xz / cellSize;
  let n = floor(p);
  let f = fract(p);
  var bestH = 0.0;
  var bestNorm = 0.0;
  for (var j = -1; j <= 1; j = j + 1) {
    for (var i = -1; i <= 1; i = i + 1) {
      let g = vec2f(f32(i), f32(j));
      let h = hash33(vec3u(vec3i(i32(n.x) + i + 2048, i32(n.y) + j + 2048, seedZ)));
      // Sparse density lets giant hero bubbles sit organically atop medium bubble cushions
      if (h.z > density) { continue; }
      let sz = h.z / max(density, 0.01);
      let center = g + 0.16 + h.xy * 0.68;
      let d = length(center - f);
      let radCell = 0.34 + sz * 0.25; // true radius in cell units
      if (d < radCell) {
        let u = d / radCell;
        let sph = sqrt(max(0.0, 1.0 - u * u));
        // Exact 1:1 spherical height in meters (never stretched into tall spikes!)
        let hMeters = sph * radCell * cellSize * 0.92;
        if (hMeters > bestH) {
          bestH = hMeters;
          bestNorm = sph;
        }
      }
    }
  }
  return vec2f(bestH, bestNorm);
}

// Fast micro-foam surface height for raymarch traversal (skips 1mm micro-grain until final normal/shading!)
fn evalFoamHeightFast(xz: vec2f, waterY: f32, time: f32) -> vec2f {
  let sd = sampleSurfDye2D(xz);
  let rawThick = max(0.0, sd.a - 1.0);
  if (rawThick <= 0.008) {
    return vec2f(waterY - 0.05, 0.0);
  }
  let wallClip = smoothstep(0.006, -0.075, sdPillXZ(xz, TUB_HALF_SEG, TUB_INNER_R));
  let pile = rawThick * wallClip;
  if (pile <= 0.008) {
    return vec2f(waterY - 0.05, 0.0);
  }
  let dDuck = length(xz - u.duckPos.xz);
  let duckCradle = mix(0.25, 1.0, smoothstep(0.045, 0.145, dDuck));
  let drift = vec2f(time * 0.018, -time * 0.014);
  let m1 = 0.52 + 0.48 * valueNoise3(vec3f((xz.x + drift.x) * 4.6, 1.3, (xz.y + drift.y) * 4.6));
  let m2 = 0.68 + 0.32 * valueNoise3(vec3f((xz.x - drift.y) * 11.5 + 3.1, 2.7, (xz.y + drift.x) * 11.5 - 2.4));
  let edgeEase = smoothstep(0.01, 0.32, pile);
  let basePillow = pile * 0.032 * m1 * m2 * duckCradle + 0.007 * edgeEase * duckCradle;
  return vec2f(waterY + sampleWaveH(xz) + basePillow, pile);
}

fn evalFoamSurface(xz: vec2f, waterY: f32, time: f32) -> FoamSample {
  let sd = sampleSurfDye2D(xz);
  let rawThick = max(0.0, sd.a - 1.0);
  if (rawThick <= 0.008) {
    return FoamSample(waterY - 0.05, 0.0, 0.0, 0.0, vec3f(0.96));
  }
  let wallClip = smoothstep(0.006, -0.075, sdPillXZ(xz, TUB_HALF_SEG, TUB_INNER_R));
  let pile = rawThick * wallClip;
  if (pile <= 0.008) {
    return FoamSample(waterY - 0.05, 0.0, 0.0, 0.0, vec3f(0.96));
  }
  // Gently cradle the floating rubber duckie so the soft foam wraps around its body cleanly
  let dDuck = length(xz - u.duckPos.xz);
  let duckCradle = mix(0.25, 1.0, smoothstep(0.045, 0.145, dDuck));

  // Silky, plush, fine-grained micro-foam layer (zero stretched polka-dot domes — pure soft whipped foam!)
  let drift = vec2f(time * 0.018, -time * 0.014);
  let m1 = 0.52 + 0.48 * valueNoise3(vec3f((xz.x + drift.x) * 4.6, 1.3, (xz.y + drift.y) * 4.6));
  let m2 = 0.68 + 0.32 * valueNoise3(vec3f((xz.x - drift.y) * 11.5 + 3.1, 2.7, (xz.y + drift.x) * 11.5 - 2.4));
  let microSuds = (valueNoise3(vec3f(xz.x * 36.0, 4.1, xz.y * 36.0)) - 0.5) * 0.0032
                + (valueNoise3(vec3f(xz.x * 74.0, 7.3, xz.y * 74.0)) - 0.5) * 0.0014;

  let edgeEase = smoothstep(0.01, 0.32, pile);
  let basePillow = pile * 0.032 * m1 * m2 * duckCradle + 0.007 * edgeEase * duckCradle;
  let h = waterY + sampleWaveH(xz) + basePillow + microSuds * edgeEase;
  let col = sd.rgb / max(sd.a, 0.001);
  return FoamSample(h, pile, m1 * m2, 0.0, col);
}

// Smooth 3D pure-white whipped-foam cloud FBM (organic plump marshmallow/suds lobes — no flat sheets!)
fn foamCloud3D(p: vec3f) -> f32 {
  var v = valueNoise3(p * 6.5) * 0.56;
  v += valueNoise3(p * 13.8 + vec3f(4.2, -1.7, 2.9)) * 0.30;
  v += valueNoise3(p * 29.0 + vec3f(-3.1, 6.4, -5.2)) * 0.14;
  return v;
}

// Continuous smooth SDF for pure-white whipped foam spilling organically over the rim & billowing on the floor!
// Zero hard branches -> smooth scalloped cloud edges and rounded draping puffs (just white, no bubbles!).
fn sdOverflowFoam(p: vec3f, waterY: f32, time: f32) -> f32 {
  let dOut = sdPillXZ(p.xz, TUB_HALF_SEG, TUB_OUTER_R);
  let inFloorZone = p.y < 0.28;
  let inRimZone = dOut > -0.10 && dOut < 0.24 && p.y > 0.02 && p.y < TUB_TOP_Y + 0.22;
  if (!inFloorZone && !inRimZone) {
    // Fast exact empty-space skip straight toward the floor layer or rim band (zero noise evaluations!)
    let dToFloor = max(p.y - 0.26, 0.0);
    let dToRim = max(max(dOut - 0.22, -0.10 - dOut), max(p.y - (TUB_TOP_Y + 0.20), 0.0));
    return max(0.05, min(dToFloor, dToRim));
  }

  let padFade = smoothstep(-0.14, 0.02, dOut);
  var hasCloud = false;
  var cloud = 0.0;
  var microPuff = 0.0;

  // 1. Plush scalloped pure-white foam drifts resting on the studio floor (encoded in puddleBuf.a > 1.0)
  var dBest = 1e5;
  if (inFloorZone) {
    let pud = samplePuddle2D(p.xz);
    let flPile = max(0.0, pud.a - 1.0) * padFade;
    if (flPile > 0.015) {
      cloud = foamCloud3D(p + vec3f(0.0, time * 0.03, 0.0));
      microPuff = valueNoise3(p * 42.0) * 0.011;
      hasCloud = true;
      let mask = smoothstep(0.015, 0.22, flPile);
      // Soft dome profile that tapers smoothly to 0 at edges -> zero blocky grid cliffs!
      let flH = (flPile * 0.064 + 0.022) * mask * (0.42 + 0.85 * cloud) + microPuff * mask;
      let dFl = select(max(p.y + 0.025, 0.03), p.y - flH, flH > 0.0025);
      dBest = min(dBest, dFl);
    } else {
      dBest = min(dBest, max(p.y + 0.025, 0.045));
    }
  }

  // 2. Organic billowing pure-white foam pillows cresting over & tumbling softly down the rounded rim!
  // Uses true 3D world-space cloud noise (NEVER constant along straight walls!) -> zero towel/curtain look!
  if (inRimZone) {
    let spineX = clamp(p.x, -TUB_HALF_SEG, TUB_HALF_SEG);
    let outVec = vec2f(p.x - spineX, p.z);
    let outDir = outVec / max(length(outVec), 0.001);
    let rimInXZ = vec2f(spineX, 0.0) + outDir * (TUB_INNER_R - 0.075);
    let rimPile = max(0.0, sampleSurfDye2D(rimInXZ).a - 1.0);
    let rimTop = waterY + rimPile * 0.044;
    let overAmt = clamp((rimTop - (TUB_TOP_Y - 0.028)) * 8.0, 0.0, 1.0);
    if (overAmt > 0.015) {
      if (!hasCloud) {
        cloud = foamCloud3D(p + vec3f(0.0, time * 0.03, 0.0));
        microPuff = valueNoise3(p * 42.0) * 0.011;
      }
      // Independent organic spill tongues along the true 3D perimeter (varies smoothly along X & Z!)
      let rimP = vec3f(spineX + outDir.x * TUB_OUTER_R, TUB_TOP_Y, outDir.y * TUB_OUTER_R);
      let tongue = valueNoise3(rimP * 3.8 + vec3f(2.1, 0.0, -1.4)) * 0.65
                 + valueNoise3(rimP * 8.2 + vec3f(-4.3, 1.2, 3.7)) * 0.35;
      let tongueMask = smoothstep(0.28, 0.72, tongue) * overAmt;

      // Smooth rounded puff-tube hugging the rolled rim crest (y = TUB_TOP_Y)
      let dCrest = length(vec2f(dOut + 0.015, p.y - (TUB_TOP_Y + 0.010)))
                 - (0.044 + 0.048 * cloud) * (0.35 + 0.65 * tongueMask) * overAmt;

      // Soft rounded bulbous foam pillows spilling organically over the rolled rim!
      let hangLen = (0.04 + 0.19 * tongueMask * tongueMask);
      let yClamp = clamp(p.y, TUB_TOP_Y - hangLen, TUB_TOP_Y + 0.015);
      let tDrop = clamp((TUB_TOP_Y - yClamp) / max(hangLen, 0.04), 0.0, 1.0);
      let belly = 0.72 + 0.42 * sin(tDrop * 2.55);
      let bulgeR = (0.038 + 0.036 * cloud) * tongueMask * belly + microPuff * tongueMask;
      let dTongue = length(vec2f(dOut - 0.018 * (0.65 + 0.35 * sin(tDrop * 3.14159)), p.y - yClamp)) - bulgeR;

      let dRimFoam = smin(dCrest, dTongue, 0.032);
      // Keep strictly outside the inner water cavity below the rim so interior glass stays crystal clear!
      let dOutside = select(dRimFoam, max(dRimFoam, -(dOut + 0.035)), p.y < TUB_TOP_Y - 0.02);
      dBest = min(dBest, dOutside);
    }
  }

  return dBest;
}

// Pure velvety snow-white whipped foam shading (just pure white plush cloud puffs — NO iridescent bubbles!)
fn shadePureWhiteFoam(p: vec3f, N: vec3f, rd: vec3f) -> vec3f {
  let snowAlbedo = vec3f(0.91, 0.93, 0.955);
  let puffAO = mix(0.76, 1.0, smoothstep(0.18, 0.78, foamCloud3D(p * 1.15)));
  let wrapDiff = max(dot(N, SUN_DIR) + 0.28, 0.0) / 1.28;
  let skyFill = mix(vec3f(0.40, 0.48, 0.56), vec3f(0.80, 0.84, 0.88), 0.5 + 0.5 * N.y);
  let ndv = max(dot(N, -rd), 0.0);
  let rim = pow(1.0 - ndv, 2.4) * 0.16;
  // Fine creamy whipped-foam micro-texture (zero harsh glossy plastic sheen, pure fluffy white suds!)
  let micro = (valueNoise3(p * 105.0) - 0.5) * 0.06;
  let floorAO = mix(0.78, 1.0, smoothstep(0.0, 0.048, p.y));
  var col = (snowAlbedo + micro) * (skyFill * 0.58 + SUN_COL * (wrapDiff * 0.48)) * puffAO * floorAO;
  col += vec3f(0.96, 0.98, 1.0) * rim;
  return col;
}

// Shade a delicate, crystal-transparent iridescent 3D soap bubble perched atop the soft white foam layer!
fn shadeSoapBubble(ro: vec3f, rd: vec3f, center: vec3f, rad: f32, tNear: f32, tFar: f32, tOpaque: f32, bgCol: vec3f, tintCol: vec3f, time: f32) -> vec3f {
  let pF = ro + rd * tNear;
  let N = normalize(pF - center);
  let ndv = max(dot(N, -rd), 0.0);

  // Ultra-transparent glass-thin center (~96% see-through!) with crisp soap-film rim Fresnel
  let fres = 0.025 + 0.90 * pow(1.0 - ndv, 3.0);
  let rimRing = pow(1.0 - ndv, 2.15);

  // Subtle realistic thin-film soap iridescence along the grazing edge
  let filmThick = 1.48 + 0.46 * sin(pF.x * 19.0 + pF.y * 15.0 - time * 0.50)
                + 0.28 * cos(pF.z * 22.0 + time * 0.38);
  let cosThetaT = sqrt(max(0.06, 1.0 - (1.0 - ndv * ndv) * 0.56));
  let phase = 6.28318 * (filmThick * cosThetaT);
  let soapIri = 0.54 + 0.46 * cos(phase + vec3f(0.0, 2.094, 4.188));

  let envR = sampleJellyEnv(reflect(rd, N));
  let H1 = normalize(SUN_DIR - rd);
  let H2 = normalize(normalize(vec3f(-0.68, 0.56, 0.48)) - rd);
  let specSharp = pow(max(dot(N, H1), 0.0), 340.0) * 5.0;
  let specSoft  = pow(max(dot(N, H1), 0.0), 40.0) * 0.16;
  let specFill  = pow(max(dot(N, H2), 0.0), 170.0) * 1.65;

  // Crisp glassy cool-tinted rim outline so clear transparent bubbles read cleanly right over snow-white foam!
  let rimTint = mix(vec3f(0.56, 0.68, 0.78), clamp(tintCol, vec3f(0.42), vec3f(0.95)), 0.22);
  var col = bgCol * mix(vec3f(0.996), rimTint, rimRing * 0.68);

  // Subtle back-wall internal glint when the far hemisphere sits above the foam bed
  if (tFar < tOpaque) {
    let pB = ro + rd * tFar;
    let NB = normalize(center - pB);
    let ndvB = max(dot(NB, -rd), 0.0);
    let backSpec = pow(max(dot(NB, H1), 0.0), 170.0) * 0.52;
    col += soapIri * pow(1.0 - ndvB, 3.0) * 0.16 + SUN_COL * backSpec * 0.34;
  }

  // Feather-light reflective soap film + pinpoint studio softbox catchlights
  let shellCol = mix(envR * 0.94, soapIri * 1.08, 0.40);
  col = mix(col, shellCol, fres * 0.62);
  col += soapIri * rimRing * 0.34;
  col += SUN_COL * (specSharp + specSoft) * 0.74 + vec3f(0.97, 0.99, 1.0) * specFill * 0.66;
  return col;
}

// Back-to-front exact 2D DDA sweep over an airy, organically clustered layer of transparent 3D soap bubbles!
fn compositeBubbleLayer(
  ro: vec3f, rd: vec3f, tStart: f32, tEnd: f32, tOpaque: f32,
  waterY: f32, time: f32,
  cellSize: f32, seedZ: i32, minR: f32, maxR: f32, density: f32, yLift: f32,
  colIn: vec3f
) -> vec3f {
  var col = colIn;
  let pEnd = ro + rd * tEnd;
  var cell = vec2i(floor(pEnd.xz / cellSize));

  // Step backwards along ray (-rd) from tEnd toward tStart for exact back-to-front transparency!
  let dir = -rd.xz;
  let stepX = select(-1, 1, dir.x >= 0.0);
  let stepZ = select(-1, 1, dir.y >= 0.0);

  let nextBX = (f32(cell.x) + select(0.0, 1.0, dir.x >= 0.0)) * cellSize;
  let nextBZ = (f32(cell.y) + select(0.0, 1.0, dir.y >= 0.0)) * cellSize;

  var tMaxX = select(1e6, (nextBX - pEnd.x) / dir.x, abs(dir.x) > 1e-5);
  var tMaxZ = select(1e6, (nextBZ - pEnd.z) / dir.y, abs(dir.y) > 1e-5);
  let tDeltaX = select(1e6, cellSize / abs(dir.x), abs(dir.x) > 1e-5);
  let tDeltaZ = select(1e6, cellSize / abs(dir.y), abs(dir.y) > 1e-5);
  let maxDist = tEnd - tStart;

  var tTrav = 0.0;
  for (var iter = 0; iter < 18; iter = iter + 1) {
    let h = hash33(vec3u(vec3i(cell.x + 2048, cell.y + 2048, seedZ)));
    let margin0 = min(maxR + 0.002, cellSize * 0.45);
    let span0 = max(0.0, cellSize - 2.0 * margin0);
    let cx0 = f32(cell.x) * cellSize + margin0 + h.x * span0;
    let cz0 = f32(cell.y) * cellSize + margin0 + h.y * span0;
    // Fast skip before 3D cluster noise when cell is outside tub or has no foam layer!
    let sd0 = sampleSurfDye2D(vec2f(cx0, cz0));
    if (sd0.a > 1.06 && sdPillXZ(vec2f(cx0, cz0), TUB_HALF_SEG, TUB_INNER_R) < 0.02) {
      // Organic patchy cluster mask so transparent bubbles gather naturally with calm smooth foam breathing between them
      let cluster = smoothstep(0.28, 0.72, valueNoise3(vec3f(cx0 * 3.4, f32(seedZ) * 0.13, cz0 * 3.4)));
      let localDensity = density * (0.28 + 0.72 * cluster);
      if (h.z < localDensity) {
        let sz = h.z / max(localDensity, 0.01);
        var rad = mix(minR, maxR, sz);
        let margin = min(rad + 0.002, cellSize * 0.46);
        let span = max(0.0, cellSize - 2.0 * margin);
        let cx = f32(cell.x) * cellSize + margin + h.x * span;
        let cz = f32(cell.y) * cellSize + margin + h.y * span;

        let dPill = sdPillXZ(vec2f(cx, cz), TUB_HALF_SEG, TUB_INNER_R - rad * 0.82);
        let dDuck = length(vec2f(cx, cz) - u.duckPos.xz);
        if (dPill < 0.0 && dDuck > 0.082) {
          let sd = sampleSurfDye2D(vec2f(cx, cz));
          let thick = max(0.0, sd.a - 1.0);
          if (thick > 0.08) {
            rad *= smoothstep(0.06, 0.42, thick);
            if (rad > 0.012) {
              // Sit snugly right on the exact top crest of the soft white foam layer (never buried or floating!)
              let foamTop = evalFoamSurface(vec2f(cx, cz), waterY, time).topY;
              let bob = sin(time * 1.35 + h.x * 6.283 + h.y * 3.14) * 0.0022;
              let center = vec3f(cx, foamTop + rad * 0.58 + yLift + bob, cz);

              let oc = ro - center;
              let b = dot(oc, rd);
              let c = dot(oc, oc) - rad * rad;
              let disc = b * b - c;
              if (disc > 0.0) {
                let sq = sqrt(disc);
                let tNear = -b - sq;
                let tFar = -b + sq;
                if (tNear > 0.005 && tNear < tOpaque) {
                  let tint = sd.rgb / max(sd.a, 0.001);
                  col = shadeSoapBubble(ro, rd, center, rad, tNear, tFar, tOpaque, col, tint, time);
                }
              }
            }
          }
        }
      }
    }

    if (tMaxX < tMaxZ) {
      tTrav = tMaxX;
      tMaxX += tDeltaX;
      cell.x += stepX;
    } else {
      tTrav = tMaxZ;
      tMaxZ += tDeltaZ;
      cell.y += stepZ;
    }
    if (tTrav > maxDist + cellSize) { break; }
  }
  return col;
}

// Fast 2D Voronoi distance for tiny lacy dark foam pinholes
fn voronoiPore2D(p: vec2f) -> f32 {
  let n = floor(p);
  let f = fract(p);
  var md = 2.0;
  for (var j = -1; j <= 1; j = j + 1) {
    for (var i = -1; i <= 1; i = i + 1) {
      let g = vec2f(f32(i), f32(j));
      let h = hash33(vec3u(vec3i(i32(n.x) + i + 2048, i32(n.y) + j + 2048, 7)));
      let r = g + h.xy * 0.85 - f;
      md = min(md, dot(r, r));
    }
  }
  return sqrt(md);
}

// Multi-octave 3D fBm for cozy sunlit volumetric steam rising off the warm water
fn fbmSteam(p: vec3f) -> f32 {
  var v = 0.0;
  var a = 0.52;
  var q = p;
  for (var i = 0; i < 3; i = i + 1) {
    v += a * valueNoise3(q);
    q = q * 2.07 + vec3f(7.3, -11.1, 5.9);
    a *= 0.48;
  }
  return v;
}

// --- SDF Primitives ---
fn sdCapsule3(p: vec3f, a: vec3f, b: vec3f, r: f32) -> f32 {
  let pa = p - a;
  let ba = b - a;
  let h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
  return length(pa - ba * h) - r;
}

fn sdCylinderY(p: vec3f, r: f32, h: f32) -> f32 {
  let d = abs(vec2f(length(p.xz), p.y)) - vec2f(r, h);
  return min(max(d.x, d.y), 0.0) + length(max(d, vec2f(0.0)));
}

// Transparent glossy jelly-plastic water supply pipe descending straight down from the ceiling (roof)!
// Open cylinder wall with smooth half-round rolled bottom nozzle lip at y = TAP_SPOUT_POS.y!
fn sdSupplyPipe(p: vec3f) -> f32 {
  let midR = 0.5 * (TUBE_OUTER_R + TUBE_INNER_R);
  let wallR = 0.5 * (TUBE_OUTER_R - TUBE_INNER_R);
  let rXZ = length(p.xz - TAP_SPOUT_POS.xz);
  let dRadial = abs(rXZ - midR);
  let dVert = max(TAP_SPOUT_POS.y + wallR - p.y, 0.0);
  return length(vec2f(dRadial, dVert)) - wallR;
}

// Shade transparent glossy ceiling supply pipe + sparkling clear water rushing downward when auto-filling!
fn shadeSupplyPipe(ro: vec3f, rd: vec3f, tPipe: f32, bgCol: vec3f, tapOn: f32, time: f32) -> vec3f {
  let p = ro + rd * tPipe;
  let e = 0.0018;
  let k0 = vec3f( 1.0, -1.0, -1.0);
  let k1 = vec3f(-1.0, -1.0,  1.0);
  let k2 = vec3f(-1.0,  1.0, -1.0);
  let k3 = vec3f( 1.0,  1.0,  1.0);
  let N = normalize(
    k0 * sdSupplyPipe(p + k0 * e) +
    k1 * sdSupplyPipe(p + k1 * e) +
    k2 * sdSupplyPipe(p + k2 * e) +
    k3 * sdSupplyPipe(p + k3 * e)
  );
  let ndv = max(dot(N, -rd), 0.0);

  var col = bgCol;

  // 1. Analytical ray-vs-inner-water-column cylinder intersection
  //    Standing clear water waits above the inline tap valve; opening the tap rushes sparkling water down below!
  let oc = p.xz - TAP_SPOUT_POS.xz;
  let a = dot(rd.xz, rd.xz);
  let b = dot(oc, rd.xz);
  let c = dot(oc, oc) - TUBE_INNER_R * TUBE_INNER_R;
  let disc = b * b - a * c;
  let aboveValve = smoothstep(TAP_VALVE_POS.y - 0.02, TAP_VALVE_POS.y + 0.04, p.y);
  let colFill = max(tapOn, aboveValve * 0.52);
  if (disc > 0.0 && a > 1e-5 && p.y > TAP_SPOUT_POS.y && colFill > 0.02) {
    let sq = sqrt(disc);
    let t0 = max(0.0, (-b - sq) / a);
    let t1 = max(t0, (-b + sq) / a);
    let chord = t1 - t0;
    let pMid = p + rd * ((t0 + t1) * 0.5);
    let flowSpeed = mix(0.35, 9.5, tapOn);
    let flowN = valueNoise3(vec3f(pMid.x * 26.0, pMid.y * 14.0 + time * flowSpeed, pMid.z * 26.0));
    let shimmer = smoothstep(0.60, 0.88, flowN) * 0.24 * tapOn;
    let waterAbs = exp(-vec3f(0.28, 0.10, 0.06) * (chord * 34.0 * colFill));
    col = col * waterAbs + vec3f(0.74, 0.92, 0.98) * (0.12 * chord * 18.0 * colFill) + vec3f(0.95, 0.99, 1.0) * shimmer;
  }

  // 2. Smooth glossy translucent jelly-plastic pipe wall (twin of the spiral drain tube & bathtub!)
  let fres = 0.045 + 0.84 * pow(1.0 - ndv, 3.6);
  let graze = pow(1.0 - ndv, 1.9);
  let nozzleLip = smoothstep(0.032, 0.0, abs(p.y - TAP_SPOUT_POS.y));
  let jellyEdge = vec3f(0.66, 0.78, 0.85);
  col = col * mix(vec3f(0.95, 0.975, 0.988), jellyEdge, clamp(graze * 0.62 + nozzleLip * 0.35, 0.0, 0.82));

  let envR = sampleJellyEnv(reflect(rd, N));
  let H1 = normalize(SUN_DIR - rd);
  let H2 = normalize(normalize(vec3f(-0.68, 0.56, 0.48)) - rd);
  let specSharp = pow(max(dot(N, H1), 0.0), 320.0) * 2.75;
  let specPlush = pow(max(dot(N, H1), 0.0), 40.0) * 0.30;
  let specFill  = pow(max(dot(N, H2), 0.0), 120.0) * 1.05;

  col = mix(col, envR, fres * 0.54);
  col += SUN_COL * (specSharp + specPlush) + vec3f(0.97, 0.99, 1.0) * (specFill + nozzleLip * 0.16);
  return col;
}

// White rubber/plastic bath drain plug pulled up cleanly by its stainless-steel rim chain!
// Drain pipe runs strictly UNDERNEATH the tub base (zero tube poking inside the water!)
fn drainPlugPos(drainOn: f32) -> vec3f {
  return vec3f(
    DRAIN_POS.x - 0.055 * drainOn,
    TUB_FLOOR_THICK + 0.009 + 0.095 * drainOn,
    DRAIN_POS.z + 0.018 * drainOn
  );
}

fn sdDrain(p: vec3f, drainOn: f32) -> f32 {
  // Outer hollow flange ring seated flush in the steel floor
  let rD = length(p.xz - DRAIN_POS.xz);
  let dRing = length(vec2f(max(abs(rD - 0.055) - 0.013, 0.0), max(abs(p.y - (TUB_FLOOR_THICK + 0.004)) - 0.004, 0.0))) - 0.003;

  // Liftable white circular plug + central chain-eye boss (tilts gently toward the chain when pulled!)
  let plugCenter = drainPlugPos(drainOn);
  let rel = p - plugCenter;
  let ang = drainOn * 0.42;
  let c = cos(ang);
  let s = sin(ang);
  let q = vec3f(c * rel.x + s * rel.y, -s * rel.x + c * rel.y, rel.z);
  let cap = sdCylinderY(q, 0.047, 0.0055) - 0.003;
  let knob = sdCapsule3(q, vec3f(0.0, 0.004, 0.0), vec3f(0.0, 0.017, 0.0), 0.0075);

  // Clean white plastic under-base exit collar strictly OUTSIDE & underneath the lower-left curve of the tub!
  let exitCollar = sdCylinderY(vec3f(p.y - TUBE_OUTER_R, p.x + 1.03, p.z), 0.050, 0.020) - 0.006;
  return min(min(dRing, min(cap, knob)), exitCollar);
}

fn sdBeadSeg(p: vec3f, a: vec3f, b: vec3f, s0: f32) -> f32 {
  let ba = b - a;
  let segLen = length(ba);
  let h = clamp(dot(p - a, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);
  let s = s0 + h * segLen;
  // Crisp gleaming stainless-steel ball-chain beads along a slim steel core
  let bead = pow(0.5 + 0.5 * sin(s * 285.0), 1.5);
  let r = 0.0040 + 0.0029 * bead;
  return length((p - a) - ba * h) - r;
}

// Gleaming stainless-steel beaded bath chain running from the drain plug up over the front-left bathtub rim
// and hanging down to a pullable circular steel ring (always visible even through opaque colored bathwater!).
fn sdDrainChain(p: vec3f, drainOn: f32) -> f32 {
  // Fast tight AABB early-out -> zero cost for ~98% of rays
  let boxC = vec3f(-0.855, 0.405, 0.085);
  let boxH = vec3f(0.325, 0.375, 0.175);
  let bq = abs(p - boxC) - boxH;
  let boxD = length(max(bq, vec3f(0.0))) + min(max(bq.x, max(bq.y, bq.z)), 0.0);
  if (boxD > 0.045) { return boxD + 0.01; }

  let plugPos = drainPlugPos(drainOn);
  let p0 = plugPos + vec3f(0.0, 0.018, 0.0);

  // Front-left pill rim crossover (~18 deg toward camera so pull-ring sits cleanly in silhouette!)
  let pInTop  = vec3f(-1.008, 0.692, 0.145);
  let pRimTop = vec3f(-1.049, 0.728, 0.159);
  let pOutTop = vec3f(-1.088, 0.692, 0.172);
  let pRingTop = vec3f(-1.092, mix(0.595, 0.495, drainOn), 0.174);
  let pCtrl = mix(vec3f(-0.920, 0.255, 0.108), vec3f(-0.875, 0.445, 0.095), drainOn);

  // 1. Inner beaded catenary chain from plug eye up to inner tub rim (6 quadratic Bezier segments)
  var d = 1e5;
  var prev = p0;
  var sAcc = 0.0;
  for (var i = 1; i <= 6; i = i + 1) {
    let t = f32(i) / 6.0;
    let omt = 1.0 - t;
    let cur = omt * omt * p0 + 2.0 * omt * t * pCtrl + t * t * pInTop;
    d = min(d, sdBeadSeg(p, prev, cur, sAcc));
    sAcc += length(cur - prev);
    prev = cur;
  }

  // 2. Arch cleanly over the rolled bathtub border & hang down outside the front-left lip!
  d = min(d, sdBeadSeg(p, pInTop, pRimTop, sAcc));
  sAcc += length(pRimTop - pInTop);
  d = min(d, sdBeadSeg(p, pRimTop, pOutTop, sAcc));
  sAcc += length(pOutTop - pRimTop);
  d = min(d, sdBeadSeg(p, pOutTop, pRingTop, sAcc));

  // 3. Sleek stainless-steel rim guide collar perched right on the border crest
  let dClip = length(p - vec3f(-1.049, 0.726, 0.159)) - 0.011;
  d = min(d, dClip);

  // 4. Tactile circular brushed-steel pull-ring hanging cleanly outside the bathtub border!
  let ringC = pRingTop - vec3f(0.0, 0.024, 0.0);
  let rp = p - ringC;
  // Align ring plane tangent to the curved front-left tub wall (normal nRim = (-0.9511, 0, 0.3090))
  let nRim = vec3f(-0.9511, 0.0, 0.3090);
  let ax = dot(rp, nRim);
  let inPlane = length(rp - nRim * ax);
  let dPullRing = length(vec2f(inPlane - 0.023, ax)) - 0.0052;
  d = min(d, dPullRing);

  // 5. Small connecting eyelet ring right on top of the white plug
  let ep = p - p0;
  let dPlugEye = length(vec2f(length(ep.xy) - 0.010, ep.z)) - 0.0032;
  return min(d, dPlugEye);
}

// Smooth polynomial union for organic sculptural rubber-duckie curves!
fn smin(a: f32, b: f32, k: f32) -> f32 {
  let h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}

fn sdEllipsoid(p: vec3f, r: vec3f) -> f32 {
  let k0 = length(p / r);
  let k1 = length(p / (r * r));
  return k0 * (k0 - 1.0) / max(k1, 1e-5);
}

// Transform world point into rubber-duck local frame (+Z forward, +Y up, +X right)
fn duckLocal(p: vec3f) -> vec3f {
  let rel = p - u.duckPos.xyz;
  // Inverse yaw
  let cy = cos(-u.duckPos.w);
  let sy = sin(-u.duckPos.w);
  let p1 = vec3f(cy * rel.x + sy * rel.z, rel.y, -sy * rel.x + cy * rel.z);
  // Inverse pitch (around X) & roll (around Z)
  let cp = cos(-u.duckTilt.x);
  let sp = sin(-u.duckTilt.x);
  let p2 = vec3f(p1.x, cp * p1.y - sp * p1.z, sp * p1.y + cp * p1.z);
  let cr = cos(-u.duckTilt.y);
  let sr = sin(-u.duckTilt.y);
  let q = vec3f(cr * p2.x - sr * p2.y, sr * p2.x + cr * p2.y, p2.z);
  // Cute gentle squish when clicked!
  let sq = u.duckTilt.z;
  return vec3f(q.x / (1.0 + sq * 0.14), q.y / max(0.75, 1.0 - sq * 0.22), q.z / (1.0 + sq * 0.14));
}

struct DuckHit {
  d: f32,
  id: i32, // 4 = yellow rubber body, 5 = orange bill, 6 = glossy black eye
};

// Classic glossy sculpted floating rubber duckie!
fn sdDuck(p: vec3f) -> DuckHit {
  let roughD = length(p - u.duckPos.xyz) - 0.135;
  if (roughD > 0.05) { return DuckHit(roughD, 4); }

  let q = duckLocal(p);
  let qSym = vec3f(abs(q.x), q.y, q.z);

  // 1. Plump rounded floating duck body
  let dBody = sdEllipsoid(q - vec3f(0.0, -0.012, -0.004), vec3f(0.052, 0.041, 0.068));

  // 2. Cute upturned sculpted tail tip
  let dTail = sdCapsule3(q, vec3f(0.0, -0.002, -0.054), vec3f(0.0, 0.028, -0.080), 0.016);

  // 3. Soft symmetrical tucked side wings
  let dWing = sdEllipsoid(qSym - vec3f(0.046, -0.006, -0.010), vec3f(0.015, 0.022, 0.042));

  // 4. Smooth curved neck + adorable round head + tiny tuft crest
  let dNeck = sdCapsule3(q, vec3f(0.0, 0.012, 0.028), vec3f(0.0, 0.052, 0.036), 0.023);
  let dHead = length(q - vec3f(0.0, 0.058, 0.036)) - 0.038;
  let dTuft = sdCapsule3(q, vec3f(0.0, 0.092, 0.032), vec3f(0.0, 0.100, 0.020), 0.008);

  var dYellow = smin(dBody, dTail, 0.022);
  dYellow = smin(dYellow, dWing, 0.014);
  dYellow = smin(dYellow, dNeck, 0.018);
  dYellow = smin(dYellow, dHead, 0.016);
  dYellow = smin(dYellow, dTuft, 0.010);

  // 5. Classic wide rounded orange duck bill (upper + lower smile!)
  let dBillTop = sdEllipsoid(q - vec3f(0.0, 0.051, 0.072), vec3f(0.021, 0.0085, 0.020));
  let dBillBot = sdEllipsoid(q - vec3f(0.0, 0.044, 0.068), vec3f(0.018, 0.0065, 0.016));
  let dBill = smin(dBillTop, dBillBot, 0.006);

  // 6. Glossy jet-black button eyes
  let dEye = length(qSym - vec3f(0.024, 0.068, 0.061)) - 0.0072;

  var bestD = dYellow;
  var bestId = 4;
  if (dBill < bestD) {
    bestD = dBill;
    bestId = 5;
  }
  if (dEye < bestD) {
    bestD = dEye;
    bestId = 6;
  }
  return DuckHit(bestD, bestId);
}

// Dark circular drain throat exposed clearly inside the white flange ring when the lid flips open!
fn sdDrainHole(p: vec3f) -> f32 {
  return sdCylinderY(p - vec3f(DRAIN_POS.x, TUB_FLOOR_THICK + 0.001, DRAIN_POS.z), 0.042, 0.004);
}

struct TapHit {
  d: f32,
  id: i32, // 1 = white molded valve sleeve, 7 = dark glossy quarter-turn lever handle
};

// Tactile architectural inline ball-valve tap mounted directly on the transparent ceiling supply tube!
// Lever points horizontally (+X) when CLOSED and turns 90 deg downward (-Y, aligned with tube) when OPEN!
fn sdTapValve(p: vec3f, tapOn: f32) -> TapHit {
  let rel = p - TAP_VALVE_POS;
  let roughD = length(rel) - 0.24;
  if (roughD > 0.05) { return TapHit(roughD, 1); }

  // 1. Smooth white molded ABS inline valve housing + upper/lower compression collars around the tube
  let dBody = sdCylinderY(rel, 0.056, 0.044) - 0.010;
  let dTopCollar = sdCylinderY(rel - vec3f(0.0, 0.062, 0.0), 0.049, 0.011) - 0.005;
  let dBotCollar = sdCylinderY(rel - vec3f(0.0, -0.062, 0.0), 0.049, 0.011) - 0.005;
  let dBoss = sdCapsule3(rel, vec3f(0.0, 0.0, 0.038), vec3f(0.0, 0.0, 0.072), 0.023);
  let dValveBody = smin(min(dBody, min(dTopCollar, dBotCollar)), dBoss, 0.007);

  // 2. Glossy dark charcoal quarter-turn lever handle (pivots 90 deg around +Z stem axis!)
  let h = rel - vec3f(0.0, 0.0, 0.088);
  let ang = tapOn * 1.5707963;
  let c = cos(ang);
  let s = sin(ang);
  let q = vec3f(c * h.x - s * h.y, s * h.x + c * h.y, h.z);

  let dHub = sdCapsule3(q, vec3f(0.0, 0.0, -0.014), vec3f(0.0, 0.0, 0.008), 0.022);
  let dArm = sdCapsule3(q, vec3f(-0.020, 0.0, 0.003), vec3f(0.128, 0.0, 0.006), 0.0135);
  let dPaddle = sdEllipsoid(q - vec3f(0.082, 0.0, 0.006), vec3f(0.062, 0.0175, 0.011));
  let dHandle = smin(dHub, smin(dArm, dPaddle, 0.007), 0.007);

  if (dHandle < dValveBody) {
    return TapHit(dHandle, 7);
  }
  return TapHit(dValveBody, 1);
}

// 1D linear lookup along live colored liquid inside the spiral drain tube
fn sampleTubeFluid(s: f32) -> vec4f {
  let q = clamp(s * f32(TUBE_FLUID_N - 1u), 0.0, f32(TUBE_FLUID_N - 1u) - 0.001);
  let i0 = u32(floor(q));
  let i1 = min(i0 + 1u, TUBE_FLUID_N - 1u);
  return mix(tubeFluidBuf[i0], tubeFluidBuf[i1], fract(q));
}

struct TubeEval {
  d: f32,
  s: f32,
  closest: vec3f,
  tangent: vec3f,
};

// Fast exact piecewise-capsule SDF along the 128-point spiral drain tube with 4-bucket X-partitioning!
fn evalDrainTube(p: vec3f) -> TubeEval {
  var iStart = 0u;
  var iEnd = TUBE_PTS_N - 1u;
  if (p.x > -1.04) {
    iEnd = 12u;
  } else if (p.x < -2.45) {
    iStart = 112u;
  } else if (p.x > -1.72) {
    iStart = 0u;
    iEnd = 72u;
  } else {
    iStart = 54u;
    iEnd = 119u;
  }

  var bestD2 = 1e9;
  var bestS = 0.0;
  var bestC = vec3f(0.0);
  var bestI = 0u;
  var bestH = 0.0;

  for (var i = iStart; i < iEnd; i = i + 1u) {
    let a = tubeGeo.pts[i];
    let b = tubeGeo.pts[i + 1u];
    let ba = b.xyz - a.xyz;
    let pa = p - a.xyz;
    let denom = max(dot(ba, ba), 1e-6);
    let h = clamp(dot(pa, ba) / denom, 0.0, 1.0);
    let c = a.xyz + ba * h;
    let diff = p - c;
    let d2 = dot(diff, diff);
    if (d2 < bestD2) {
      bestD2 = d2;
      bestS = mix(a.w, b.w, h);
      bestC = c;
      bestI = i;
      bestH = h;
    }
  }
  // Smoothly interpolate vertex tangents so inner bore & highlights have zero segment creases!
  let iPrev = select(bestI - 1u, 0u, bestI == 0u);
  let iNext = min(bestI + 1u, TUBE_PTS_N - 1u);
  let iNext2 = min(bestI + 2u, TUBE_PTS_N - 1u);
  let t0 = normalize(tubeGeo.pts[iNext].xyz - tubeGeo.pts[iPrev].xyz);
  let t1 = normalize(tubeGeo.pts[iNext2].xyz - tubeGeo.pts[bestI].xyz);
  let bestT = normalize(mix(t0, t1, bestH));
  return TubeEval(sqrt(bestD2) - TUBE_OUTER_R, bestS, bestC, bestT);
}

// Shade clear glossy jelly-plastic spiral tube + live swirling colored liquid bore!
fn shadeDrainTube(ro: vec3f, rd: vec3f, tTube: f32, bgCol: vec3f, time: f32) -> vec3f {
  let p = ro + rd * tTube;
  let ev = evalDrainTube(p);
  let N = normalize(p - ev.closest);
  let T = ev.tangent;
  let ndv = max(dot(N, -rd), 0.0);

  var col = bgCol;
  var liqPresence = 0.0;
  var liqColorPunch = 0.0;

  // 1. Exact analytical ray-vs-inner-bore cylinder intersection for crisp flowing colored liquid!
  let oc = p - ev.closest;
  let rdP = rd - T * dot(rd, T);
  let ocP = oc - T * dot(oc, T);
  let a = dot(rdP, rdP);
  let b = dot(ocP, rdP);
  let c = dot(ocP, ocP) - TUBE_INNER_R * TUBE_INNER_R;
  let disc = b * b - a * c;

  if (disc > 0.0 && a > 1e-5) {
    let sq = sqrt(disc);
    let t0 = max(0.0, (-b - sq) / a);
    let t1 = max(t0, (-b + sq) / a);
    let chord = t1 - t0;
    let pMid = p + rd * ((t0 + t1) * 0.5);

    let liq = sampleTubeFluid(ev.s);
    if (liq.a > 0.015) {
      let liqSrgb = liq.rgb / max(liq.a, 0.001);
      // Separate plain clear water from vivid bath-bomb colors so colored bands shine richly inside the tube!
      let clearRef = vec3f(0.62, 0.88, 0.96);
      let isColored = smoothstep(0.05, 0.22, length(liqSrgb - clearRef));
      let luma = dot(liqSrgb, vec3f(0.299, 0.587, 0.114));
      let satBoost = mix(1.05, 1.38, isColored);
      let satSrgb = clamp(mix(vec3f(luma), liqSrgb, satBoost), vec3f(0.0), vec3f(1.06));
      let liqLin = pow(satSrgb, vec3f(2.05));

      // Gravity meniscus fill height inside circular bore when partially filled!
      let localY = clamp((pMid.y - ev.closest.y) / TUBE_INNER_R, -1.0, 1.0);
      let fillH = mix(-0.98, 1.25, liq.a);
      let fillMask = smoothstep(fillH + 0.28, fillH - 0.22, localY) * smoothstep(0.015, 0.08, liq.a);
      liqPresence = fillMask * clamp(chord / (TUBE_INNER_R * 1.4), 0.0, 1.0);
      liqColorPunch = liqPresence * isColored;

      // Subtle flowing marbled streaks & tiny air-bubble glints traveling along the spiral!
      let flowN = valueNoise3(vec3f(ev.s * 48.0 - time * 5.2, pMid.y * 28.0, pMid.z * 28.0));
      let swirlMod = 0.88 + 0.24 * flowN;
      let frontFoam = smoothstep(0.04, 0.35, liq.a) * (1.0 - smoothstep(0.55, 0.90, liq.a));

      // Crystal-clear water when uncolored; lush jewel-bright colored bathwater bands when dyed!
      let opticalDepth = chord * mix(20.0, 86.0, isColored) * fillMask;
      let trans = exp(-(vec3f(1.08) - liqLin * 0.92) * opticalDepth);
      let sunLit = 0.52 + 0.62 * max(dot(N, SUN_DIR) * 0.5 + 0.5, 0.0);
      let liqEmit = liqLin * swirlMod * sunLit * (vec3f(1.0) - trans) * mix(0.85, 1.48, isColored);
      col = col * trans + liqEmit;
      col = mix(col, vec3f(1.04, 1.06, 1.08), frontFoam * fillMask * 0.26 * flowN);
    }
  }

  // 2. Smooth glossy translucent jelly-plastic tube wall (matching the bathtub with crisp curved rim contrast!)
  let fres = 0.045 + 0.84 * pow(1.0 - ndv, 3.6);
  let graze = pow(1.0 - ndv, 1.9);
  let jellyEdge = vec3f(0.64, 0.76, 0.83);
  col = col * mix(vec3f(0.95, 0.975, 0.988), jellyEdge, graze * mix(0.62, 0.38, liqColorPunch));

  let envR = sampleJellyEnv(reflect(rd, N));
  let H1 = normalize(SUN_DIR - rd);
  let H2 = normalize(normalize(vec3f(-0.68, 0.56, 0.48)) - rd);
  let specSharp = pow(max(dot(N, H1), 0.0), 320.0) * 2.75;
  let specPlush = pow(max(dot(N, H1), 0.0), 40.0) * 0.30;
  let specFill  = pow(max(dot(N, H2), 0.0), 120.0) * 1.05;

  col = mix(col, envR, fres * mix(0.52, 0.22, max(liqPresence * 0.5, liqColorPunch)));
  col += SUN_COL * (specSharp + specPlush) + vec3f(0.97, 0.99, 1.0) * specFill;

  // Gently blend distant far-left offscreen tail into studio fog only past 6.5m
  let distC = length(p.xz);
  let farFade = smoothstep(6.2, 8.8, distC);
  return mix(col, bgCol, farFade);
}

// Straight vertical glossy water stream emerging from the transparent ceiling pipe!
fn sdWaterStream(p: vec3f, waterY: f32, tapOn: f32, time: f32) -> f32 {
  if (tapOn <= 0.02) { return 1e5; }
  let topY = TAP_SPOUT_POS.y + 0.010;
  let botY = max(TUB_FLOOR_THICK, waterY - 0.02);
  if (p.y > topY + 0.01 || p.y < botY - 0.02) { return 1e5; }
  let t = clamp((topY - p.y) / max(0.05, topY - botY), 0.0, 1.0);
  let cx = TAP_SPOUT_POS.x + sin(time * 24.0 - t * 9.0) * 0.0008 * t;
  let cz = TAP_SPOUT_POS.z + cos(time * 21.0 - t * 10.0) * 0.0008 * t;
  // Emerges smoothly from inner pipe bore (0.026) and gravity-necks cleanly down to a crisp stream!
  let nozzleNeck = mix(0.026, 0.017, smoothstep(0.0, 0.35, t));
  let flare = smoothstep(0.84, 1.0, t) * 0.013;
  let streamR = (nozzleNeck - 0.002 * t + flare + sin(time * 32.0 - p.y * 44.0) * 0.0010) * sqrt(tapOn);
  return length(vec2f(p.x - cx, p.z - cz)) - streamR;
}

// O(1) exact C1-continuous 3D spherical pinhole / pore pocket inside each lattice cell!
// Center stays strictly inside [0.28, 0.72]^3 and max radius <= 0.24 so no pore ever crosses a cell boundary.
fn bombPoreLayer(p: vec3f, occupancy: f32, rMin: f32, rMax: f32) -> f32 {
  let cell = floor(p);
  let f = fract(p);
  let h = hash33(vec3u(vec3i(cell) + vec3i(4096)));
  let h2 = hash13(vec3u(vec3i(cell) + vec3i(8192)));
  if (h2 > occupancy) { return 0.0; }
  let c = vec3f(0.28) + h * 0.44;
  let r = mix(rMin, rMax, fract(h2 * 17.31));
  let d = length(f - c);
  let u = clamp(1.0 - d / r, 0.0, 1.0);
  // Crisp flat-bottomed concave pinhole profile with C1-smooth rim transition
  return smoothstep(0.0, 0.55, u);
}

// Multi-scale porous pressed-powder bath-bomb holes in fixed 1:1 bomb-local space q.
// Returns vec2f(physicalDepthMeters, cavityAO) so both SDF geometry & shading show crisp small holes!
fn evalBombPores(q: vec3f, bi: u32) -> vec2f {
  let seed = vec3f(f32(bi) * 3.7, f32(bi) * 5.3, f32(bi) * 2.9);

  // Two exact orthonormal rotations break up any axis-aligned lattice cues across all 3 pore scales
  let qR1 = vec3f(
    q.x * 0.80 - q.y * 0.48 + q.z * 0.36,
    q.x * 0.60 + q.y * 0.64 - q.z * 0.48,
    q.y * 0.60 + q.z * 0.80
  );
  let qR2 = vec3f(
    q.x * 0.60 - q.y * 0.80,
    q.x * 0.64 + q.y * 0.48 - q.z * 0.60,
    q.x * 0.48 + q.y * 0.36 + q.z * 0.80
  );

  // 1. Primary small circular pores (~2–3.5mm) scattered across pressed powder
  let pMed = bombPoreLayer(q * 60.0 + seed, 0.90, 0.17, 0.24);
  // 2. Dense fine micro-pinholes (~1–2mm)
  let pFine = bombPoreLayer(qR1 * 106.0 + seed * 1.7 + vec3f(11.3, 4.7, 8.1), 0.90, 0.16, 0.24);
  // 3. Occasional slightly deeper air-pocket pits (~3.5–5mm)
  let pPit = bombPoreLayer(qR2 * 38.0 + seed * 0.6 + vec3f(5.1, 14.2, 2.3), 0.64, 0.16, 0.23);

  let depth = min(0.0056, pPit * 0.0044 + pMed * 0.0036 + pFine * 0.0018);
  let ao = clamp(pPit * 0.96 + pMed * 0.90 + pFine * 0.66, 0.0, 1.0);
  return vec2f(depth, ao);
}

// Round pressed-powder 3-color bath bomb that CARVES FROM THE OUTSIDE without scaling its texture!
// All powder grain, porous small holes, press grooves, and 3D color layers stay at fixed 1:1 physical scale
// while organic dissolution cavities carve inward from the outside!
fn sdSingleBomb(p: vec3f, b: Bomb, bi: u32, time: f32, waterY: f32) -> f32 {
  let rad = b.posRad.w;
  if (rad <= 0.003) { return 1e5; }
  let initRad = max(b.colorA.w, 0.01);
  let rel = p - b.posRad.xyz;
  let roughD = length(rel) - (rad + 0.024);
  if (roughD > 0.06) { return roughD; }

  let q = bombLocal(rel, b.quat);

  let rLen = length(q);
  let prog = clamp(1.0 - rad / initRad, 0.0, 1.0);
  var d = rLen - rad;

  // Original factory mold seam & concentric top grooves live ONLY on the intact outer crust
  // and physically dissolve away once the outer shell is carved off!
  let outerCrust = smoothstep(0.76, 0.94, rLen / initRad);
  let seam = exp(-abs(q.y) * 80.0) * 0.0017 * outerCrust;
  d -= seam;

  // Fixed-scale pressed baking-soda & citric-acid grain + crisp porous small holes (raw bomb-local q -> NEVER shrinks!)
  let grain = (valueNoise3(q * 145.0) - 0.5) * 0.0019 + (valueNoise3(q * 66.0) - 0.5) * 0.0014;
  let pores = evalBombPores(q, bi);
  let rPol = length(q.xz) / initRad;
  let swirlGroove = sin(rPol * 24.0 + atan2(q.z, q.x) * 2.0) * 0.0007
                  * smoothstep(0.2, 0.8, abs(q.y / initRad)) * outerCrust;
  d += grain + pores.x + swirlGroove;

  // True outside-in carving erosion: fixed-scale 3D cavities eat deeper into the bomb as it dissolves!
  let inTub = sdPillXZ(b.posRad.xz, TUB_HALF_SEG, TUB_INNER_R) < 0.02;
  if (inTub && prog > 0.005) {
    // Wet submerged underside erodes faster & deeper than dry floating cap!
    let wetBoost = mix(0.45, 1.35, smoothstep(waterY + 0.022, waterY - 0.022, p.y));
    let seed = vec3f(f32(bi) * 7.3, f32(bi) * 3.1, f32(bi) * 5.9);
    // Static bomb-local carved hollows (rotate naturally with the bomb as it spins!)
    let carveMacro = (valueNoise3(q * 34.0 + seed) - 0.46) * (0.021 * smoothstep(0.01, 0.65, prog) * wetBoost);
    // Porous secondary fizz craters & lively micro-pitting along dissolving surface
    let carveMicro = (valueNoise3(q * 80.0 + seed + vec3f(0.0, -time * 1.4, 0.0)) - 0.48)
                   * (0.0085 * (0.35 + 0.65 * prog) * wetBoost);
    d += carveMacro + carveMicro;
  }
  return d;
}

struct OpaqueMap {
  d: f32,
  id: i32,
};

fn mapOpaque(p: vec3f, time: f32, waterY: f32, drainOn: f32, tapOn: f32, nBombs: u32) -> OpaqueMap {
  var bestD = sdDrain(p, drainOn);
  var bestId = 2;

  if (drainOn > 0.05) {
    let dHole = sdDrainHole(p);
    if (dHole < bestD) {
      bestD = dHole;
      bestId = 3;
    }
  }

  let dChain = sdDrainChain(p, drainOn);
  if (dChain < bestD) {
    bestD = dChain;
    bestId = 8;
  }

  let tv = sdTapValve(p, tapOn);
  if (tv.d < bestD) {
    bestD = tv.d;
    bestId = tv.id;
  }

  let dk = sdDuck(p);
  if (dk.d < bestD) {
    bestD = dk.d;
    bestId = dk.id;
  }

  for (var i: u32 = 0u; i < nBombs; i = i + 1u) {
    let db = sdSingleBomb(p, bombs[i], i, time, waterY);
    if (db < bestD) {
      bestD = db;
      bestId = 10 + i32(i);
    }
  }
  return OpaqueMap(bestD, bestId);
}

fn calcOpaqueNormal(p: vec3f, time: f32, waterY: f32, drainOn: f32, tapOn: f32, nBombs: u32) -> vec3f {
  let e = 0.0020;
  let k0 = vec3f( 1.0, -1.0, -1.0);
  let k1 = vec3f(-1.0, -1.0,  1.0);
  let k2 = vec3f(-1.0,  1.0, -1.0);
  let k3 = vec3f( 1.0,  1.0,  1.0);
  let g = k0 * mapOpaque(p + k0 * e, time, waterY, drainOn, tapOn, nBombs).d
        + k1 * mapOpaque(p + k1 * e, time, waterY, drainOn, tapOn, nBombs).d
        + k2 * mapOpaque(p + k2 * e, time, waterY, drainOn, tapOn, nBombs).d
        + k3 * mapOpaque(p + k3 * e, time, waterY, drainOn, tapOn, nBombs).d;
  return normalize(g);
}

fn calcGlassNormal(p: vec3f) -> vec3f {
  let e = 0.0022;
  let k0 = vec3f( 1.0, -1.0, -1.0);
  let k1 = vec3f(-1.0, -1.0,  1.0);
  let k2 = vec3f(-1.0,  1.0, -1.0);
  let k3 = vec3f( 1.0,  1.0,  1.0);
  let g = k0 * sdGlassTub(p + k0 * e)
        + k1 * sdGlassTub(p + k1 * e)
        + k2 * sdGlassTub(p + k2 * e)
        + k3 * sdGlassTub(p + k3 * e);
  return normalize(g);
}

// Macro outward normal of the bathtub bowl (always points from tub interior outward through walls & floor!)
// Used to split the tub smoothly into two view-dependent materials:
//   facing > 0 (front side toward camera) -> crystal-clear glossy jelly-plastic
//   facing < 0 (back/other side away from camera) -> sleek deep dark glossy resin!
fn calcTubOutwardNormal(p: vec3f) -> vec3f {
  let e = 0.004;
  let k0 = vec3f( 1.0, -1.0, -1.0);
  let k1 = vec3f(-1.0, -1.0,  1.0);
  let k2 = vec3f(-1.0,  1.0, -1.0);
  let k3 = vec3f( 1.0,  1.0,  1.0);
  let g = k0 * sdInnerCavity(p + k0 * e)
        + k1 * sdInnerCavity(p + k1 * e)
        + k2 * sdInnerCavity(p + k2 * e)
        + k3 * sdInnerCavity(p + k3 * e);
  return normalize(g);
}

// High-contrast architectural studio reflection map for real brushed stainless steel!
// Deep dark metallic reflection ribbons framed by crisp bright studio softboxes -> unmistakable real steel!
fn sampleSteelEnv(r: vec3f) -> vec3f {
  // Deep slate-gunmetal studio horizon band contrasts sharply against bright studio softboxes
  let horizonDark = exp(-pow((r.y + 0.02) * 3.8, 2.0));
  let sideDark = smoothstep(-0.2, 0.75, abs(r.x)) * (1.0 - smoothstep(0.18, 0.55, abs(r.y)));
  let skyTint = mix(vec3f(0.14, 0.19, 0.23), vec3f(0.42, 0.66, 0.78), smoothstep(-0.04, 0.78, r.y));
  let floorRefl = mix(vec3f(0.09, 0.13, 0.15), vec3f(0.24, 0.34, 0.33), smoothstep(-0.85, -0.10, r.y));
  var col = mix(floorRefl, skyTint, smoothstep(-0.08, 0.16, r.y));
  col = mix(col, vec3f(0.035, 0.045, 0.058), clamp(horizonDark * 0.84 + sideDark * 0.42, 0.0, 0.90));

  // Razor-crisp overhead & flanking studio softbox reflection bands (classic luxury brushed-steel signature!)
  let softTop   = smoothstep(0.72, 0.92, dot(r, normalize(vec3f(0.24, 0.91, 0.32))));
  let softLeft  = smoothstep(0.78, 0.95, dot(r, normalize(vec3f(-0.78, 0.44, 0.44))));
  let softRight = smoothstep(0.78, 0.95, dot(r, normalize(vec3f(0.76, 0.36, -0.54))));
  let softRim   = smoothstep(0.82, 0.96, dot(r, normalize(vec3f(-0.18, 0.24, -0.95))));
  let bandAz = smoothstep(0.55, 0.88, sin(atan2(r.z, r.x) * 3.0 + 0.8)) * exp(-pow((r.y - 0.12) * 4.5, 2.0));
  col += vec3f(2.15, 2.20, 2.26) * softTop * 0.95;
  col += vec3f(1.65, 1.78, 1.88) * softLeft * 0.82;
  col += vec3f(1.55, 1.64, 1.70) * softRight * 0.72;
  col += vec3f(1.30, 1.44, 1.54) * softRim * 0.56;
  col += vec3f(0.95, 1.06, 1.14) * bandAz * 0.52;
  return col;
}

// Brushed architectural stainless steel material for the back / inner side of the bathtub!
// Features anisotropic horizontal brushed grain, high-contrast metallic studio reflections & glowing caustics!
fn shadeDarkTub(p: vec3f, gN: vec3f, V: vec3f, waterY: f32, time: f32) -> vec3f {
  let N0 = select(-gN, gN, dot(gN, V) >= 0.0);

  // Anisotropic brushed metal tangent frame wrapping cleanly around the curved pill basin
  let isWall = smoothstep(0.18, 0.65, length(N0.xz));
  let wallT = normalize(vec3f(-N0.z, 0.0, N0.x) + vec3f(1e-5, 0.0, 0.0));
  let T = normalize(mix(vec3f(1.0, 0.0, 0.0), wallT, isWall));
  let B = normalize(cross(N0, T));

  // Fine continuous brushed-steel micro-streaks (circumferential on walls, linear along X on basin floor)
  let spineX = clamp(p.x, -TUB_HALF_SEG, TUB_HALF_SEG);
  let arcAng = atan2(p.z, p.x - spineX);
  let alongBrush = mix(p.x * 8.0, p.x * 7.0 + arcAng * 4.0, isWall);
  let acrossBrush = mix(p.z * 210.0, p.y * 235.0, isWall);
  let brushFine = (valueNoise3(vec3f(alongBrush, acrossBrush, 3.7)) - 0.5) * 0.16
                + (valueNoise3(vec3f(alongBrush * 2.2, acrossBrush * 2.3, 9.1)) - 0.5) * 0.07;
  let N = normalize(N0 + B * (brushFine * 0.55));

  let ndv = max(dot(N, V), 0.0);
  let ndl = max(dot(N, SUN_DIR), 0.0);
  let R = reflect(-V, N);

  // Broadened dual-sample brushed reflection (satin metallic softness along brush grain!)
  let envCenter = sampleSteelEnv(R);
  let envSpread = 0.5 * (sampleSteelEnv(normalize(R + B * 0.095)) + sampleSteelEnv(normalize(R - B * 0.095)));
  let envMetal = mix(envCenter, envSpread, 0.52);

  // Architectural brushed stainless steel F0 (cool gunmetal-silver satin steel) + sculptural basin AO
  let steelF0 = vec3f(0.46, 0.50, 0.55) * (1.0 + brushFine * 0.55);
  let fresMetal = steelF0 + (vec3f(0.92, 0.95, 0.98) - steelF0) * pow(1.0 - ndv, 4.0);
  let bowlAO = mix(0.46, 1.0, smoothstep(0.04, 0.58, p.y));
  let submerge = smoothstep(waterY + 0.015, waterY - 0.04, p.y) * smoothstep(0.09, 0.22, waterY);
  // Wet brushed steel deepens underwater so caustics, foam & colorful bath bombs gleam vividly!
  let wetDepth = mix(1.0, 0.72, submerge);

  let diffFill = steelF0 * (0.08 + 0.16 * ndl);
  var col = (diffFill + envMetal * fresMetal * 0.92) * bowlAO * wetDepth;

  // Anisotropic brushed steel specular bands (stretched across the brush grain!)
  let H1 = normalize(SUN_DIR + V);
  let H2 = normalize(normalize(vec3f(-0.68, 0.56, 0.48)) + V);
  let h1T = dot(H1, T);
  let h1B = dot(H1, B);
  let h1N = max(dot(H1, N), 0.001);
  let aniso1 = exp(-(h1T * h1T * 85.0 + h1B * h1B * 14.0) / max(h1N * h1N, 0.08));
  let specTight = pow(max(dot(N, H1), 0.0), 190.0) * 1.15;
  let specFill  = pow(max(dot(N, H2), 0.0), 68.0) * 0.55;

  col += (SUN_COL * (aniso1 * 0.42 + specTight * 0.48) + vec3f(0.92, 0.97, 1.0) * specFill) * steelF0 * bowlAO;

  // Subtle, natural pre-baked Voronoi water caustics + soft foam floor shadow (1 hardware bilinear fetch!)
  if (submerge > 0.01) {
    let depth = max(0.0, waterY - p.y);
    let cPos = p.xz + SUN_DIR.xz * (depth / max(SUN_DIR.y, 0.25));
    let cUV = clamp((cPos - CAUSTIC_MIN) / CAUSTIC_SIZE, vec2f(0.001), vec2f(0.999));
    let bakedC = textureSampleLevel(causticTex, linearSamp, cUV, 0.0);

    // Foam & bubble blanket completely blocks direct refracted caustics and casts a soft cozy floor shadow
    col *= mix(1.0, bakedC.a, submerge);

    let cRGB = bakedC.rgb * 4.0;
    if (max(cRGB.r, max(cRGB.g, cRGB.b)) > 0.004) {
      let dyeSample = sampleDye3D(vec3f(p.x, min(waterY - 0.02, p.y + 0.06), p.z));
      let dyeNorm = dyeSample.rgb / max(dyeSample.a, 0.001);
      let dyeTint = pow(clamp(dyeNorm, vec3f(0.0), vec3f(1.0)), vec3f(1.6));
      let clarity = exp(-dyeSample.a * 0.48);
      let causticTint = mix(vec3f(0.72, 0.94, 1.0), dyeTint * 1.45, clamp(dyeSample.a * 0.80, 0.0, 0.92));

      // Fade caustics cleanly out toward the top waterline & vertical upper edges (sunlight hasn't focused yet!)
      let maxDepth = max(0.06, waterY - TUB_FLOOR_THICK);
      let topFade = smoothstep(0.025, min(0.24, maxDepth * 0.60), depth);
      let wallFade = smoothstep(-0.04, 0.56, N0.y);
      // Clip caustics gently where slanted sun ray enters outside the inner water perimeter
      let sunInTub = smoothstep(0.04, -0.14, sdPillXZ(cPos, TUB_HALF_SEG, TUB_INNER_R));
      // Subtle softening across the very bottom floor & outer perimeter so the shimmer feels delicate, not harsh
      let botFade = mix(0.46, 0.92, smoothstep(TUB_FLOOR_THICK, TUB_FLOOR_THICK + 0.16, p.y));
      let edgeSoft = mix(0.45, 1.0, smoothstep(0.0, -0.14, sdPillXZ(p.xz, TUB_HALF_SEG, TUB_INNER_R)));
      let causticMask = submerge * topFade * wallFade * sunInTub * botFade * edgeSoft;

      col += cRGB * causticTint * (causticMask * (0.11 + 0.21 * clarity));
    }
  }

  return col;
}

fn sampleEnv(rd: vec3f) -> vec3f {
  let t = clamp(rd.y * 1.3 + 0.18, 0.0, 1.0);
  var col = mix(SKY_HOR, SKY_TOP, smoothstep(0.0, 1.0, t));
  let skyPanel = smoothstep(0.55, 0.92, dot(rd, normalize(vec3f(0.35, 0.88, 0.25))));
  let sideWindow = smoothstep(0.75, 0.96, dot(rd, normalize(vec3f(-0.78, 0.42, 0.45))));
  col += vec3f(1.4, 1.35, 1.25) * skyPanel * 0.55;
  col += vec3f(1.1, 1.15, 1.22) * sideWindow * 0.35;
  return col;
}

// Rich full-page Nordic green-blue spa gradient spanning the whole viewport & cyclorama floor!
// Airy Nordic sky-blue at top -> sea-glass aqua -> luminous pale eucalyptus-mint behind the tub -> soft sage green below.
fn sampleBackdrop(ndc: vec2f, rd: vec3f) -> vec3f {
  // Subtle diagonal tilt so the full-page gradient sweeps gracefully across the whole viewport
  let v = clamp((ndc.y * 0.5 + 0.5) - ndc.x * 0.10, 0.0, 1.0);

  let stopBot  = vec3f(0.36, 0.62, 0.50); // Grounded Nordic sage-eucalyptus green at bottom
  let stopMid1 = vec3f(0.58, 0.84, 0.72); // Luminous pale mint-celadon behind the tub
  let stopMid2 = vec3f(0.46, 0.76, 0.80); // Airy sea-glass aqua-mist transition
  let stopTop  = vec3f(0.28, 0.54, 0.80); // Crisp serene Nordic sky-blue at top

  var col = mix(stopBot, stopMid1, smoothstep(0.0, 0.38, v));
  col = mix(col, stopMid2, smoothstep(0.36, 0.70, v));
  col = mix(col, stopTop,  smoothstep(0.64, 1.00, v));

  // Soft sunlit mist glow gently framing the bathtub silhouette
  let glowDist = length(vec2f((ndc.x - 0.04) * 0.68, (ndc.y - 0.02) * 1.05));
  let halo = exp(-glowDist * glowDist * 1.45);
  col += vec3f(0.08, 0.11, 0.10) * halo;

  // Keep subtle sky continuity when pitching very low in Side view
  col = mix(col, mix(stopMid2, stopTop, 0.55), smoothstep(0.06, 0.45, rd.y) * 0.18);
  return col;
}

// High-contrast studio softbox environment specifically for glossy jelly-plastic reflections!
fn sampleJellyEnv(rd: vec3f) -> vec3f {
  var col = sampleEnv(rd);
  // Crisp overhead & angled architectural softbox light strips -> luscious glossy curved reflections!
  let boxTop = smoothstep(0.76, 0.94, dot(rd, normalize(vec3f(0.28, 0.92, 0.26))));
  let boxLeft = smoothstep(0.84, 0.965, dot(rd, normalize(vec3f(-0.72, 0.52, 0.46))));
  let boxRim = smoothstep(0.86, 0.975, dot(rd, normalize(vec3f(0.66, 0.38, -0.64))));
  col += vec3f(2.1, 2.08, 2.02) * boxTop * 0.95;
  col += vec3f(1.7, 1.76, 1.85) * boxLeft * 0.85;
  col += vec3f(1.5, 1.54, 1.60) * boxRim * 0.55;
  // Soft warm floor bounce on downward-facing glossy undersides
  let floorBounce = smoothstep(0.05, -0.55, rd.y);
  col = mix(col, vec3f(0.80, 0.77, 0.72), floorBounce * 0.65);
  return col;
}

// Shade plain smooth white molded plastic fixtures OR matte pressed-powder 3-color bath bombs!
fn shadeOpaque(p: vec3f, N: vec3f, V: vec3f, id: i32, time: f32, waterY: f32) -> vec3f {
  let ndl = max(dot(N, SUN_DIR), 0.0);
  let H = normalize(SUN_DIR + V);
  let envRefl = sampleJellyEnv(reflect(-V, N));

  if (id == 3) {
    // Dark recessed circular drain throat (clearly shows the drain valve is OPEN!)
    let rH = length(p.xz - DRAIN_POS.xz) / 0.042;
    let depthShade = mix(vec3f(0.05, 0.07, 0.09), vec3f(0.22, 0.25, 0.28), smoothstep(0.60, 1.0, rH));
    return depthShade;
  }

  if (id == 1 || id == 2) {
    // Plain smooth white molded plastic (clean tactile designer ABS/polypropylene — zero metal tint!)
    let plasticWhite = vec3f(0.86, 0.855, 0.845);
    let ndv = max(dot(N, V), 0.0);
    let fres = 0.04 + 0.52 * pow(1.0 - ndv, 4.5);
    let wrapDiff = max(dot(N, SUN_DIR) + 0.16, 0.0) / 1.16;
    let skyBounce = mix(vec3f(0.36, 0.35, 0.33), vec3f(0.56, 0.57, 0.58), 0.5 + 0.5 * N.y);
    let ao = mix(0.76, 1.0, smoothstep(0.0, 0.16, p.y));
    let specTight = pow(max(dot(N, H), 0.0), 110.0) * 1.15;
    let specSoft = pow(max(dot(N, H), 0.0), 22.0) * 0.16;
    let H2 = normalize(normalize(vec3f(-0.7, 0.55, 0.45)) + V);
    let specFill = pow(max(dot(N, H2), 0.0), 64.0) * 0.38;

    var col = plasticWhite * (skyBounce * 0.72 + SUN_COL * (wrapDiff * 0.58)) * ao;
    col = mix(col, envRefl, fres * 0.32);
    col += SUN_COL * (specTight + specSoft) * 0.45 + vec3f(1.0) * specFill;
    return col;
  }

  if (id == 7 || id == 8) {
    // Satin brushed architectural stainless steel (7 = tap lever, 8 = gleaming beaded plug chain & rim pull-ring!)
    let steelF0 = select(vec3f(0.42, 0.46, 0.52), vec3f(0.56, 0.60, 0.66), id == 8);
    let ndv = max(dot(N, V), 0.0);
    let fresM = steelF0 + (vec3f(0.95, 0.97, 1.0) - steelF0) * pow(1.0 - ndv, 3.6);
    let envS = sampleSteelEnv(reflect(-V, N));
    let specSharp = pow(max(dot(N, H), 0.0), select(190.0, 260.0, id == 8)) * select(1.65, 2.35, id == 8);
    let specSoft = pow(max(dot(N, H), 0.0), 30.0) * 0.30;
    let H2 = normalize(normalize(vec3f(-0.7, 0.55, 0.45)) + V);
    let specFill = pow(max(dot(N, H2), 0.0), 80.0) * select(0.55, 0.85, id == 8);

    var col = steelF0 * (0.10 + 0.18 * ndl) + envS * fresM * 0.96;
    col += (SUN_COL * (specSharp + specSoft) * 0.55 + vec3f(0.95, 0.98, 1.0) * specFill) * steelF0;
    return col;
  }

  if (id == 4 || id == 5 || id == 6) {
    // Classic glossy molded vinyl rubber duckie (4 = sunshine yellow, 5 = tangerine bill, 6 = jet-black eyes!)
    let ndv = max(dot(N, V), 0.0);
    let fres = 0.045 + 0.62 * pow(1.0 - ndv, 4.2);
    let wrapDiff = max(dot(N, SUN_DIR) + 0.24, 0.0) / 1.24;
    let skyBounce = mix(vec3f(0.32, 0.28, 0.22), vec3f(0.58, 0.59, 0.60), 0.5 + 0.5 * N.y);
    let specSharp = pow(max(dot(N, H), 0.0), select(120.0, 260.0, id == 6)) * select(1.25, 2.4, id == 6);
    let specSoft = pow(max(dot(N, H), 0.0), 26.0) * 0.22;
    let H2 = normalize(normalize(vec3f(-0.7, 0.55, 0.45)) + V);
    let specFill = pow(max(dot(N, H2), 0.0), 70.0) * 0.45;

    var baseCol = vec3f(0.98, 0.60, 0.012); // rich linear warm sunshine yellow (sRGB ~ #ffce18)
    if (id == 5) {
      baseCol = vec3f(0.98, 0.16, 0.008);   // vibrant linear coral-orange duck bill!
    } else if (id == 6) {
      baseCol = vec3f(0.008, 0.009, 0.012); // glossy jet-black button eyes!
    }

    var col = baseCol * (skyBounce * 0.78 + SUN_COL * (wrapDiff * 0.72));
    // Warm subsurface toy-vinyl bounce on yellow body & orange bill
    if (id != 6) {
      col += baseCol * pow(1.0 - ndv, 2.6) * 0.24;
    }
    col = mix(col, envRefl, fres * select(0.30, 0.65, id == 6));
    col += SUN_COL * (specSharp + specSoft) * 0.52 + vec3f(1.0) * specFill;
    return col;
  }

  // --- MATTE PRESSED-POWDER 3-COLOR SWIRLED BATH BOMB (FIXED 1:1 TEXTURE SCALE — CARVED FROM OUTSIDE!) ---
  let bi = u32(id - 10);
  let b = bombs[bi];
  let rel = p - b.posRad.xyz;
  let q = bombLocal(rel, b.quat);

  // Shared 3D color map (exact match with fluid & surface dye emission where the ball touches water!)
  var srgb = evalBombColorSrgb(b, bi, rel);

  // Fixed-millimeter baking-soda, porous small holes & coarse sea-salt powder speckle!
  let powderGrain = (valueNoise3(q * 175.0) - 0.5) * 0.16;
  let saltCrystal = smoothstep(0.92, 0.99, valueNoise3(q * 110.0 + vec3f(13.0, 5.0, 9.0)));
  let pores = evalBombPores(q, bi);
  srgb = mix(srgb * (1.0 + powderGrain), vec3f(0.96, 0.95, 0.92), saltCrystal * 0.45);

  var albedo = pow(clamp(srgb, vec3f(0.0), vec3f(1.1)), vec3f(2.2));
  // Recessed ambient-occlusion shadow inside each small pressed-powder hole so pores read crisply!
  albedo *= mix(1.0, 0.34, pores.y);

  let inTub = sdPillXZ(b.posRad.xz, TUB_HALF_SEG, TUB_INNER_R) < 0.02;
  var wet = 0.0;
  if (inTub) {
    wet = smoothstep(waterY + 0.015, waterY - 0.018, p.y);
    let waterline = smoothstep(0.022, 0.0, abs(p.y - waterY));
    albedo = mix(albedo, vec3f(0.92, 0.93, 0.94), waterline * 0.35);
  } else {
    // Slightly wet base if resting in a floor puddle!
    let pud = samplePuddle2D(b.posRad.xz).a;
    wet = smoothstep(0.025, 0.0, p.y) * smoothstep(0.015, 0.06, pud);
  }
  albedo *= mix(1.0, 0.84, wet);

  let skyW = 0.5 + 0.5 * N.y;
  let ambient = mix(vec3f(0.30, 0.28, 0.26), vec3f(0.46, 0.50, 0.54), skyW);
  let wrapDiff = (max(dot(N, SUN_DIR) + 0.22, 0.0) / 1.22);
  let rim = pow(clamp(1.0 - max(dot(N, V), 0.0), 0.0, 1.0), 2.8) * (1.0 - pores.y * 0.72);

  var col = albedo * (ambient * 0.72 + SUN_COL * (wrapDiff * 0.78));
  col += albedo * rim * 0.22;
  let wetSpec = pow(max(dot(N, H), 0.0), 28.0) * wet * 0.18 * (1.0 - pores.y * 0.65);
  col += vec3f(1.0) * wetSpec;
  return col;
}

fn shadeFloor(fp: vec3f, rd: vec3f, bgCol: vec3f, waterY: f32, time: f32, nBombs: u32) -> vec3f {
  let distC = length(fp.xz);
  let grain = (valueNoise3(vec3f(fp.x * 5.0, 0.0, fp.z * 5.0)) - 0.5) * 0.026;
  // Seamless infinite studio cyclorama floor driven directly by the backdrop gradient!
  var floorCol = bgCol * (1.0 + grain);

  let dPill = sdPillXZ(fp.xz, TUB_HALF_SEG, TUB_OUTER_R);
  let baseAO = mix(0.78, 1.0, smoothstep(-0.08, 0.24, dPill));

  // Grounded soft studio contact shadow under the two-material dark-back / clear-front bathtub
  let shPos = fp.xz + SUN_DIR.xz * (0.28 / max(SUN_DIR.y, 0.2));
  let dShPill = sdPillXZ(shPos, TUB_HALF_SEG, TUB_OUTER_R - 0.02);
  let inTubShadow = smoothstep(0.14, -0.06, dShPill);
  var shade = floorCol * baseAO * mix(1.0, 0.80, inTubShadow * 0.65);

  // Soft contact & height-scaled shadows for spilled or carried bath bombs outside the tub!
  for (var bi: u32 = 0u; bi < nBombs; bi = bi + 1u) {
    let b = bombs[bi];
    let rad = b.posRad.w;
    if (rad <= 0.004) { continue; }
    if (sdPillXZ(b.posRad.xz, TUB_HALF_SEG, TUB_OUTER_R) > -0.02 && b.posRad.y < 1.15) {
      let shB = b.posRad.xz - SUN_DIR.xz * (b.posRad.y / max(SUN_DIR.y, 0.25));
      let dB = length(fp.xz - shB);
      let spread = 1.0 + b.posRad.y * 1.4;
      let darkAmt = mix(0.62, 0.88, clamp(b.posRad.y * 0.9, 0.0, 1.0));
      let bAO = mix(darkAmt, 1.0, smoothstep(rad * 0.35 * spread, rad * 1.7 * spread, dB));
      shade *= bAO;
    }
  }

  // --- ARCHITECTURAL CIRCULAR BRUSHED-STEEL FLOOR DRAIN (GOLVBRUNN) ---
  let relFD = fp.xz - FLOOR_DRAIN_POS;
  let rFD = length(relFD);
  if (rFD < FLOOR_DRAIN_R + 0.045) {
    let haloAO = mix(0.88, 1.0, smoothstep(FLOOR_DRAIN_R - 0.002, FLOOR_DRAIN_R + 0.042, rFD));
    shade *= haloAO;

    if (rFD < FLOOR_DRAIN_R + 0.003) {
      let outerMask = smoothstep(FLOOR_DRAIN_R + 0.0025, FLOOR_DRAIN_R - 0.0015, rFD);
      let brush = (sin(rFD * 460.0) * 0.5 + sin(relFD.x * 320.0) * 0.5) * 0.025;
      let envM = sampleJellyEnv(reflect(rd, vec3f(0.0, 1.0, 0.0)));
      let H = normalize(SUN_DIR - rd);
      let mSpec = pow(max(H.y, 0.0), 64.0) * 0.34;
      let steelCol = (vec3f(0.56, 0.575, 0.595) + brush) * (0.62 + 0.38 * envM.y) + envM * 0.24 + SUN_COL * mSpec * 0.35;

      let seamGap = smoothstep(0.0032, 0.0008, abs(rFD - (FLOOR_DRAIN_R - 0.015)));
      let rimCatch = smoothstep(0.004, 0.0, abs(rFD - (FLOOR_DRAIN_R - 0.004)))
                   * max(dot(normalize(relFD + vec2f(1e-5)), SUN_DIR.xz), 0.0);

      // 5 crisp parallel rounded drainage slots cut cleanly into the circular brushed-steel plate
      let slotStep = 0.0245;
      let row = clamp(round(relFD.y / slotStep), -2.0, 2.0);
      let rowY = row * slotStep;
      let maxSlotHalfX = sqrt(max(0.0, (FLOOR_DRAIN_R - 0.026) * (FLOOR_DRAIN_R - 0.026) - rowY * rowY)) - 0.007;
      var inSlot = 0.0;
      var slotBevel = 0.0;
      if (maxSlotHalfX > 0.004) {
        let qx = max(abs(relFD.x) - maxSlotHalfX, 0.0);
        let qy = relFD.y - rowY;
        let dSlot = length(vec2f(qx, qy)) - 0.0052;
        inSlot = smoothstep(0.0014, -0.0012, dSlot);
        let shOff = vec2f(max(abs(relFD.x - 0.0022) - maxSlotHalfX, 0.0), (relFD.y - 0.0016) - rowY);
        let dSlotSh = length(shOff) - 0.0052;
        slotBevel = inSlot * smoothstep(-0.0004, 0.0018, dSlotSh);
      }

      let sumpVoid = vec3f(0.032, 0.036, 0.044);
      var drainCol = steelCol + vec3f(0.18) * rimCatch;
      drainCol = mix(drainCol, sumpVoid, max(seamGap * 0.85, inSlot));
      drainCol += vec3f(0.24, 0.25, 0.27) * slotBevel;
      shade = mix(shade, drainCol, outerMask);
    }
  }

  // --- GLOSSY OVERFLOW FLOOR PUDDLE (beveled meniscus rim, vivid bathwater dye tint, & crisp sky reflection!) ---
  if (dPill > -0.24) {
    let pud = samplePuddle2D(fp.xz);
    // Smooth organic boundary fade right up against the rounded tub base pad
    let padMask = smoothstep(-0.23, -0.10, dPill);
    // Soft grounded shadow under any overflowed pure-white floor foam mounds (pud.a > 1.0)!
    let flFoam = max(0.0, pud.a - 1.0) * padMask;
    if (flFoam > 0.005) {
      shade *= mix(1.0, 0.80, smoothstep(0.005, 0.12, flFoam));
    }
    let pDepth = min(pud.a, 1.0) * padMask;
    let wetEdge = smoothstep(0.022, 0.062, pDepth);
    if (wetEdge > 0.002) {
      let pe = 0.032;
      let pL = min(samplePuddle2D(fp.xz - vec2f(pe, 0.0)).a, 1.0) * padMask;
      let pR = min(samplePuddle2D(fp.xz + vec2f(pe, 0.0)).a, 1.0) * padMask;
      let pB = min(samplePuddle2D(fp.xz - vec2f(0.0, pe)).a, 1.0) * padMask;
      let pF = min(samplePuddle2D(fp.xz + vec2f(0.0, pe)).a, 1.0) * padMask;
      let ripX = sin(fp.x * 26.0 + time * 2.1) * cos(fp.z * 22.0 - time * 1.7) * 0.006;
      let ripZ = cos(fp.x * 24.0 - time * 1.8) * sin(fp.z * 27.0 + time * 2.0) * 0.006;
      // Subtle inward suction ripples when spilled bathwater streams into the floor drain!
      let drainWave = smoothstep(FLOOR_DRAIN_R * 2.4, FLOOR_DRAIN_R * 0.4, rFD) * sin(rFD * 95.0 + time * 8.0) * 0.045;
      let fdDir = relFD / max(rFD, 0.005);
      let pN = normalize(vec3f((pL - pR) * 8.5 + ripX + fdDir.x * drainWave, 1.0, (pB - pF) * 8.5 + ripZ + fdDir.y * drainWave));

      // Wet darkening of studio limestone underneath + Beer-Lambert translucent colored bathwater tint!
      shade *= mix(1.0, 0.84, wetEdge);

      let pColRaw = pud.rgb / max(pud.a, 0.001);
      let pLin = pow(clamp(pColRaw, vec3f(0.0), vec3f(1.0)), vec3f(1.8));
      let absorption = exp(-(vec3f(1.08) - pLin * 0.92) * (pDepth * 3.4));
      let liquidCol = shade * absorption + pLin * (0.28 * clamp(pDepth * 2.2, 0.0, 0.72));
      shade = mix(shade, liquidCol, wetEdge);

      // Glossy liquid Fresnel reflection & crisp sunlit meniscus bead highlight!
      let ndv = max(dot(-rd, pN), 0.0);
      let fres = 0.03 + 0.58 * pow(1.0 - ndv, 4.6);
      let envR = sampleJellyEnv(reflect(rd, pN));
      let H = normalize(SUN_DIR - rd);
      let meniscusRim = smoothstep(0.022, 0.050, pDepth) * (1.0 - smoothstep(0.062, 0.14, pDepth));
      let spec = pow(max(dot(pN, H), 0.0), 220.0) * (1.25 + 1.8 * meniscusRim);

      shade = mix(shade, envR * 0.96, fres * wetEdge * 0.48);
      shade += SUN_COL * spec * wetEdge * 0.65;
      shade += vec3f(0.24, 0.26, 0.28) * meniscusRim * (0.35 + 0.65 * max(dot(pN, SUN_DIR), 0.0));
    }
  }

  // Soft spiral drain tube shadow & subtle colored liquid light transmission on the studio floor!
  if (fp.x < -0.84 && fp.x > -4.82 && fp.z > -0.36 && fp.z < 0.76) {
    let evGround = evalDrainTube(vec3f(fp.x, TUBE_OUTER_R, fp.z));
    let contactAO = mix(0.74, 1.0, smoothstep(-0.01, 0.075, evGround.d));
    // Cast soft shadow from raised spiral arches along SUN_DIR
    let sunShift = fp + SUN_DIR * 0.24;
    let evArch = evalDrainTube(sunShift);
    let archSh = mix(0.84, 1.0, smoothstep(-0.01, 0.085, evArch.d));
    shade *= contactAO * archSh;

    // Delicate colored light transmission onto floor right under liquid-filled spiral segments!
    let nearTube = smoothstep(0.09, -0.01, min(evGround.d, evArch.d));
    if (nearTube > 0.01) {
      let sPick = select(evArch.s, evGround.s, evGround.d < evArch.d);
      let liq = sampleTubeFluid(sPick);
      if (liq.a > 0.04) {
        let liqTint = pow(clamp(liq.rgb / max(liq.a, 0.001), vec3f(0.0), vec3f(1.0)), vec3f(1.7));
        shade += liqTint * (nearTube * liq.a * 0.14);
      }
    }
  }

  let fade = smoothstep(3.4, 8.6, distC);
  return mix(shade, bgCol, fade);
}

fn acesTone(x: vec3f) -> vec3f {
  let a = 2.51;
  let b = 0.03;
  let c = 2.43;
  let d = 0.59;
  let e = 0.14;
  return clamp((x * (a * x + b)) / (x * (c * x + d) + e), vec3f(0.0), vec3f(1.0));
}

struct WaterVol {
  scatter: vec3f,
  trans: vec3f,
};

fn marchWaterVolume(
  ro: vec3f,
  rd: vec3f,
  tStart: f32,
  tEnd: f32,
  waterY: f32,
  tapOn: f32,
  time: f32,
  jitter: f32,
  steps: i32
) -> WaterVol {
  let dt = (tEnd - tStart) / f32(steps);
  var transmittance = vec3f(1.0);
  var scatter = vec3f(0.0);
  let tapImpactXZ = TAP_SPOUT_POS.xz;

  for (var s = 0; s < steps; s = s + 1) {
    let t = tStart + (f32(s) + jitter) * dt;
    let p = ro + rd * t;
    let dCav = sdInnerCavity(p);

    if (dCav < 0.0) {
      let wH = waterY + sampleWaveH(p.xz);
      if (p.y <= wH) {
        let dye = sampleDye3D(p);
        let dens = dye.a;

        // Realistic straight-down volumetric aerated whitewater plunge cone directly beneath spout!
        var aeration = 0.0;
        if (tapOn > 0.05) {
          let depthBelowTap = wH - p.y;
          if (depthBelowTap >= 0.0 && depthBelowTap < 0.28) {
            let dHoriz = length(p.xz - tapImpactXZ);
            let coneR = 0.020 + depthBelowTap * 0.30;
            if (dHoriz < coneR) {
              let radial = pow(1.0 - dHoriz / coneR, 1.55);
              let vertFade = smoothstep(0.28, 0.02, depthBelowTap);
              let churn = 0.45 + 0.55 * valueNoise3(p * 26.0 + vec3f(0.0, time * 8.5, 0.0));
              aeration = radial * vertFade * churn * tapOn * 6.2;
            }
          }
        }

        let baseExt = vec3f(0.20, 0.08, 0.05);
        let dyeAlbedo = pow(clamp(dye.rgb / max(dens, 0.001), vec3f(0.0), vec3f(1.0)), vec3f(2.0));
        let colorAbsorb = (vec3f(1.06) - dyeAlbedo * 0.92) * (dens * 7.6);
        let cloudScatter = dens * 3.1;

        let depthBelow = clamp(wH - p.y, 0.0, 0.65);
        let foamAbove = sampleSurfDye2D(p.xz + SUN_DIR.xz * (depthBelow / max(SUN_DIR.y, 0.25))).a;
        let foamSunBlock = mix(1.0, 0.42, smoothstep(0.65, 1.40, foamAbove));
        let sunDepth = exp(-depthBelow * (0.75 + dens * 1.05)) * foamSunBlock;

        let stepTrans = exp(-(baseExt + colorAbsorb + vec3f(aeration * 0.72)) * dt);
        let inLight = vec3f(0.38, 0.40, 0.44) + SUN_COL * (0.64 * sunDepth);
        let dyeEmit = (dyeAlbedo * cloudScatter * 0.95 + vec3f(0.06, 0.11, 0.14) * 0.20) * inLight;
        let aerEmit = vec3f(0.95, 0.98, 1.0) * aeration * (0.55 + 0.45 * sunDepth);

        scatter += transmittance * (dyeEmit + aerEmit) * dt;
        transmittance *= stepTrans;
        if (max(transmittance.r, max(transmittance.g, transmittance.b)) < 0.015) {
          break;
        }
      }
    }
  }

  return WaterVol(scatter, transmittance);
}

struct VolOut {
  @location(0) scatterDepth: vec4f, // rgb = water scatter, a = min(tOpaque, 100.0)
  @location(1) trans: vec4f,        // rgb = water transmittance, a = hasWater (0/1)
  @location(2) steam: vec4f,        // rgb = steam scatter, a = steamTrans
};

// Half-resolution (0.5x width x 0.5x height = 0.25x pixels) volumetric bathwater dye + warm rising steam pass!
@fragment
fn vol_fs(in: VsOut) -> VolOut {
  let fovTan = u.camPos.w;
  let aspect = u.camRight.w;
  let time = u.camUp.w;
  let waterY = u.camFwd.w;
  let tapOn = u.fxMeta.x;
  let drainOn = u.fxMeta.y;
  let nBombs = u32(u.fxMeta.z + 0.5);

  let ro = u.camPos.xyz;
  let rd = normalize(
    u.camFwd.xyz
    + u.camRight.xyz * (in.ndc.x * aspect * fovTan)
    + u.camUp.xyz * (in.ndc.y * fovTan)
  );
  let invRd = 1.0 / select(rd, vec3f(1e-6), abs(rd) < vec3f(1e-6));

  let tubBox = intersectBox(ro, invRd, BMIN - vec3f(0.02), BMAX + vec3f(0.06));
  let hitTubBox = (tubBox.y > max(tubBox.x, 0.0)) && (waterY > 0.075);
  let steamMin = vec3f(-1.28, waterY - 0.02, -0.72);
  let steamMax = vec3f( 1.28, waterY + 0.68,  0.72);
  let stHit = intersectBox(ro, invRd, steamMin, steamMax);
  let hitSteamBox = (waterY > 0.14) && (stHit.y > max(stHit.x, 0.0));

  var out: VolOut;
  out.scatterDepth = vec4f(0.0, 0.0, 0.0, 100.0);
  out.trans = vec4f(1.0, 1.0, 1.0, 0.0);
  out.steam = vec4f(0.0, 0.0, 0.0, 1.0);
  if (!hitTubBox && !hitSteamBox) {
    return out;
  }

  // Smooth static Interleaved Gradient Noise -> zero temporal shimmer + clean bilinear upsampling
  let jitter = fract(52.9829189 * fract(dot(in.pos.xy, vec2f(0.06711056, 0.00583715))));

  var tFloor = 1e6;
  if (rd.y < -0.0005 && ro.y > 0.0) {
    let tf = -ro.y / rd.y;
    if (tf > 0.0 && tf < 24.0) {
      tFloor = tf;
    }
  }

  let glassBox = intersectBox(ro, invRd, vec3f(-1.16, 0.0, -0.60), vec3f(1.16, 0.76, 0.60));
  var hitBackTub = false;
  var tBackTub = 1e6;
  var backDarkMask = 0.0;
  if (glassBox.y > max(glassBox.x, 0.0)) {
    var tb = max(glassBox.x, 0.005);
    let tbMax = min(glassBox.y, tFloor);
    for (var i = 0; i < 84; i = i + 1) {
      if (tb >= tbMax) { break; }
      let pb = ro + rd * tb;
      let db = sdGlassTub(pb);
      if (db < 0.0016) {
        let outN = calcTubOutwardNormal(pb);
        let facing = dot(outN, -rd);
        let dMask = smoothstep(0.14, -0.08, facing);
        if (dMask > 0.03) {
          hitBackTub = true;
          tBackTub = tb;
          backDarkMask = dMask;
          break;
        }
        tb += max(-db * 1.05, 0.011);
      } else {
        tb += max(db * 0.90, 0.005);
      }
    }
  }

  var tOpaque = select(tFloor, min(tFloor, tBackTub + 0.003), hitBackTub && backDarkMask > 0.80);
  var hitOpaqueObj = false;

  let sceneFlags = u32(u.duckTilt.w + 0.5);
  let hasFloorBomb = (sceneFlags & 2u) != 0u;
  let sceneMin = select(vec3f(-1.22, 0.0, -0.64), vec3f(-2.45, 0.0, -1.75), hasFloorBomb);
  let sceneMax = select(vec3f( 1.22, 1.28, 0.64), vec3f( 2.45, 1.28, 1.75), hasFloorBomb);
  let sceneBox = intersectBox(ro, invRd, sceneMin, sceneMax);
  if (sceneBox.y > max(sceneBox.x, 0.0)) {
    var t = max(sceneBox.x, 0.005);
    let tMax = min(sceneBox.y, tOpaque);
    for (var i = 0; i < 80; i = i + 1) {
      if (t >= tMax) { break; }
      let p = ro + rd * t;
      let m = mapOpaque(p, time, waterY, drainOn, tapOn, nBombs);
      if (m.d < 0.0014) {
        tOpaque = t;
        hitOpaqueObj = true;
        break;
      }
      t += max(m.d * 0.66, 0.0024);
    }
  }

  if (!hitOpaqueObj && hitBackTub && tBackTub < tFloor && backDarkMask > 0.5) {
    tOpaque = min(tOpaque, tBackTub);
  }

  let refDepth = min(tOpaque, 100.0);
  out.scatterDepth.a = refDepth;

  // 1. Half-res 24-step volumetric 3D bathwater + vertical aerated tap plunge
  if (hitTubBox) {
    let tStart = max(tubBox.x, 0.005);
    let tEnd = min(tubBox.y, tOpaque);
    if (tEnd > tStart) {
      let wv = marchWaterVolume(ro, rd, tStart, tEnd, waterY, tapOn, time, jitter, 24);
      out.scatterDepth = vec4f(wv.scatter, refDepth);
      out.trans = vec4f(wv.trans, 1.0);
    }
  }

  // 2. Half-res 14-step warm volumetric steam rising off the bathwater
  if (hitSteamBox) {
    let sStart = max(stHit.x, 0.01);
    let sEnd = min(stHit.y, tOpaque);
    if (sEnd > sStart) {
      let sSteps = 14;
      let sdt = (sEnd - sStart) / f32(sSteps);
      var steamTrans = 1.0;
      var steamAccum = vec3f(0.0);
      let warmth = smoothstep(0.14, 0.36, waterY) * (0.76 + 0.40 * tapOn);

      for (var k = 0; k < sSteps; k = k + 1) {
        let t = sStart + (f32(k) + jitter) * sdt;
        let p = ro + rd * t;
        let hAbove = p.y - waterY;
        if (hAbove < 0.0 || hAbove > 0.68) { continue; }

        let expand = hAbove * 0.32;
        let dPill = sdPillXZ(p.xz - vec2f(hAbove * 0.12, -hAbove * 0.05), TUB_HALF_SEG, TUB_OUTER_R - 0.04 + expand);
        let horizMask = smoothstep(0.08, -0.26, dPill);
        if (horizMask <= 0.001) { continue; }

        let vertMask = smoothstep(0.04, 0.22, hAbove) * pow(1.0 - clamp(hAbove / 0.68, 0.0, 1.0), 1.40);

        let q = p * vec3f(2.1, 1.7, 2.1) + vec3f(-time * 0.08, -time * 0.25, time * 0.05);
        let warp = vec3f(
          valueNoise3(q * 0.9 + vec3f(1.3, 4.1, 2.7)) - 0.5,
          0.0,
          valueNoise3(q * 0.9 + vec3f(8.2, 1.9, 6.4)) - 0.5
        );
        let n = fbmSteam(q + warp * 1.35);
        let wisp = smoothstep(0.32, 0.65, n);

        let dens = wisp * horizMask * vertMask * warmth * 1.32;
        if (dens > 0.002) {
          let sunSample = valueNoise3((q + warp * 1.35 + SUN_DIR * 0.38));
          let litFactor = clamp(0.68 + (n - sunSample) * 1.6, 0.32, 1.28);
          let phaseHG = 0.95 + 0.35 * pow(max(dot(rd, SUN_DIR), 0.0), 3.0);
          let steamCol = mix(vec3f(0.95, 0.96, 0.98), vec3f(1.48, 1.46, 1.42), litFactor) * phaseHG;

          let alpha = 1.0 - exp(-dens * sdt * 2.25);
          steamAccum += steamTrans * steamCol * alpha;
          steamTrans *= (1.0 - alpha);
          if (steamTrans < 0.25) { break; }
        }
      }

      out.steam = vec4f(steamAccum, steamTrans);
    }
  }

  return out;
}

struct FragOut {
  @location(0) color: vec4f,
  @builtin(frag_depth) depth: f32,
};

@fragment
fn fs_main(in: VsOut) -> FragOut {
  let fovTan = u.camPos.w;
  let aspect = u.camRight.w;
  let time = u.camUp.w;
  let waterY = u.camFwd.w;
  let tapOn = u.fxMeta.x;
  let drainOn = u.fxMeta.y;
  let nBombs = u32(u.fxMeta.z + 0.5);
  let spillAmt = u.overflowMeta.x;
  let spillDir = u.overflowMeta.yz;

  let ro = u.camPos.xyz;
  let rd = normalize(
    u.camFwd.xyz
    + u.camRight.xyz * (in.ndc.x * aspect * fovTan)
    + u.camUp.xyz * (in.ndc.y * fovTan)
  );
  let invRd = 1.0 / select(rd, vec3f(1e-6), abs(rd) < vec3f(1e-6));

  let screenUV = in.pos.xy * u.res.zw;
  let jitter = fract(52.9829189 * fract(dot(in.pos.xy, vec2f(0.06711056, 0.00583715))));

  let bgCol = sampleBackdrop(in.ndc, rd);
  var baseCol = bgCol;
  var tFloor = 1e6;
  var hitFloor = false;

  // 1. Intersect studio floor y = 0
  if (rd.y < -0.0005 && ro.y > 0.0) {
    let tf = -ro.y / rd.y;
    if (tf > 0.0 && tf < 24.0) {
      tFloor = tf;
      hitFloor = true;
    }
  }

  // 1b. Raymarch BOTH the transparent front wall & dark back side of the two-material view-dependent bathtub in ONE pass!
  //     (Facing toward camera = transparent jelly -> record hitFrontTub & march through; facing away = dark back bowl!)
  let glassBox = intersectBox(ro, invRd, vec3f(-1.16, 0.0, -0.60), vec3f(1.16, 0.76, 0.60));
  var hitFrontTub = false;
  var tFrontTub = 1e6;
  var frontClearMask = 0.0;
  var hitBackTub = false;
  var tBackTub = 1e6;
  var backDarkMask = 0.0;
  var backHitPos = vec3f(0.0);
  if (glassBox.y > max(glassBox.x, 0.0)) {
    var tb = max(glassBox.x, 0.005);
    let tbMax = min(glassBox.y, tFloor);
    for (var i = 0; i < 84; i = i + 1) {
      if (tb >= tbMax) { break; }
      let pb = ro + rd * tb;
      let db = sdGlassTub(pb);
      if (db < 0.0016) {
        let outN = calcTubOutwardNormal(pb);
        let facing = dot(outN, -rd);
        let dMask = smoothstep(0.14, -0.08, facing);
        if (dMask > 0.03) {
          hitBackTub = true;
          tBackTub = tb;
          backDarkMask = dMask;
          backHitPos = pb;
          break;
        }
        if (!hitFrontTub) {
          let cMask = smoothstep(-0.08, 0.14, facing);
          if (cMask >= 0.02) {
            hitFrontTub = true;
            tFrontTub = tb;
            frontClearMask = cMask;
          }
        }
        // Smoothly step through the transparent front wall (zero quantized grazing halo rings!)
        tb += max(-db * 1.05, 0.011);
      } else {
        tb += select(max(db * 0.90, 0.005), max(db * 0.85, 0.004), !hitFrontTub);
      }
    }
  }

  var tOpaque = select(tFloor, min(tFloor, tBackTub + 0.003), hitBackTub && backDarkMask > 0.80);
  var opaqueId = select(0, -1, hitFloor);

  // 2. Raymarch opaque objects (inline tap valve, white plastic drain fittings, duckie & carved bath bombs!)
  let sceneFlags = u32(u.duckTilt.w + 0.5);
  let hasFloorBomb = (sceneFlags & 2u) != 0u;
  let sceneMin = select(vec3f(-1.22, 0.0, -0.64), vec3f(-2.45, 0.0, -1.75), hasFloorBomb);
  let sceneMax = select(vec3f( 1.22, 1.28, 0.64), vec3f( 2.45, 1.28, 1.75), hasFloorBomb);
  let sceneBox = intersectBox(ro, invRd, sceneMin, sceneMax);
  if (sceneBox.y > max(sceneBox.x, 0.0)) {
    var t = max(sceneBox.x, 0.005);
    let tMax = min(sceneBox.y, tOpaque);
    for (var i = 0; i < 80; i = i + 1) {
      if (t >= tMax) { break; }
      let p = ro + rd * t;
      let m = mapOpaque(p, time, waterY, drainOn, tapOn, nBombs);
      if (m.d < 0.0014) {
        tOpaque = t;
        opaqueId = m.id;
        break;
      }
      t += max(m.d * 0.66, 0.0024);
    }
  }

  // Resolve background: studio floor -> blended dark back tub shell -> drain/tap/duck/bath bombs in front!
  if (opaqueId > 0) {
    let pHit = ro + rd * tOpaque;
    let N = calcOpaqueNormal(pHit, time, waterY, drainOn, tapOn, nBombs);
    baseCol = shadeOpaque(pHit, N, -rd, opaqueId, time, waterY);
  } else {
    if (hitFloor) {
      baseCol = shadeFloor(ro + rd * tFloor, rd, bgCol, waterY, time, nBombs);
    }
    if (hitBackTub && tBackTub < tFloor) {
      let gNBack = calcGlassNormal(backHitPos);
      let darkCol = shadeDarkTub(backHitPos, gNBack, -rd, waterY, time);
      baseCol = mix(baseCol, darkCol, backDarkMask);
      if (backDarkMask > 0.5) {
        tOpaque = min(tOpaque, tBackTub);
      }
    }
  }

  var finalCol = baseCol;
  // Snapshot opaque depth matching vol_fs before external spiral tube tweaks tOpaque
  let volRefDepth = min(tOpaque, 100.0);

  // Pre-test Spiral Drain Tube hits (strictly OUTSIDE & underneath the tub -> never pokes into the basin!)
  var hitTube = false;
  var tTube = 1e6;
  var hitTube2 = false;
  var tTube2 = 1e6;
  let tubeBox = intersectBox(ro, invRd, vec3f(-4.66, -0.01, -0.23), vec3f(-0.92, 0.44, 0.59));
  if (tubeBox.y > max(tubeBox.x, 0.0)) {
    var tt = max(tubeBox.x, 0.005);
    let ttMax = min(tubeBox.y, tOpaque);
    for (var i = 0; i < 64; i = i + 1) {
      if (tt >= ttMax) { break; }
      let pt = ro + rd * tt;
      if (sdInnerCavity(pt) < 0.005) {
        tt += 0.018;
        continue;
      }
      let dtub = evalDrainTube(pt).d;
      if (dtub < 0.0014) {
        if (!hitTube) {
          hitTube = true;
          tTube = tt;
          tt += TUBE_OUTER_R * 2.4;
        } else {
          hitTube2 = true;
          tTube2 = tt;
          break;
        }
      } else {
        tt += max(dtub * 0.85, 0.003);
      }
    }
  }

  let tubeBehindOrUnderTub = hitTube && (
    glassBox.y > max(glassBox.x, 0.0) && tTube > max(glassBox.x, 0.0) + 0.04
  );
  if (tubeBehindOrUnderTub) {
    if (hitTube2) {
      finalCol = shadeDrainTube(ro, rd, tTube2, finalCol, time);
    }
    finalCol = shadeDrainTube(ro, rd, tTube, finalCol, time);
    tOpaque = min(tOpaque, tTube);
  }

  // 3. VOLUMETRIC 3D BATHWATER + STRAIGHT VERTICAL AERATED TAP PLUNGE + EXACT TOP-SURFACE MARBLING!
  let tubBox = intersectBox(ro, invRd, BMIN - vec3f(0.02), BMAX + vec3f(0.06));
  if (tubBox.y > max(tubBox.x, 0.0) && waterY > 0.075) {
    let tStart = max(tubBox.x, 0.005);
    let tEnd = min(tubBox.y, tOpaque);

    // Exact analytical intersection with the top water surface
    var hitTopSurf = false;
    var topSurfPos = vec3f(0.0);
    if (ro.y > waterY && rd.y < -0.001) {
      let tPlane0 = (waterY - ro.y) / rd.y;
      if (tPlane0 > 0.005 && tPlane0 < tOpaque) {
        let p0 = ro + rd * tPlane0;
        let wH0 = waterY + sampleWaveH(p0.xz);
        let tPlane = (wH0 - ro.y) / rd.y;
        if (tPlane > 0.005 && tPlane < tOpaque) {
          let pS = ro + rd * tPlane;
          if (sdInnerCavity(vec3f(pS.x, min(pS.y, waterY - 0.005), pS.z)) < 0.006) {
            hitTopSurf = true;
            topSurfPos = pS;
          }
        }
      }
    }

    if (tEnd > tStart) {
      // Depth-aware 4-tap bilateral upsample from half-resolution volumetric bathwater pass
      let vDimU = textureDimensions(volScatterTex);
      let vDim = vec2f(vDimU);
      let vMax = vec2i(vDimU) - vec2i(1);
      let vCoord = screenUV * vDim - vec2f(0.5);
      let i0 = vec2i(floor(vCoord));
      let f = fract(vCoord);

      let c00 = clamp(i0, vec2i(0), vMax);
      let c10 = clamp(i0 + vec2i(1, 0), vec2i(0), vMax);
      let c01 = clamp(i0 + vec2i(0, 1), vec2i(0), vMax);
      let c11 = clamp(i0 + vec2i(1, 1), vec2i(0), vMax);

      let s00 = textureLoad(volScatterTex, c00, 0);
      let s10 = textureLoad(volScatterTex, c10, 0);
      let s01 = textureLoad(volScatterTex, c01, 0);
      let s11 = textureLoad(volScatterTex, c11, 0);

      let t00 = textureLoad(volTransTex, c00, 0);
      let t10 = textureLoad(volTransTex, c10, 0);
      let t01 = textureLoad(volTransTex, c01, 0);
      let t11 = textureLoad(volTransTex, c11, 0);

      let w00 = (1.0 - f.x) * (1.0 - f.y) * exp(-abs(volRefDepth - s00.a) * 18.0) * t00.a;
      let w10 = f.x         * (1.0 - f.y) * exp(-abs(volRefDepth - s10.a) * 18.0) * t10.a;
      let w01 = (1.0 - f.x) * f.y         * exp(-abs(volRefDepth - s01.a) * 18.0) * t01.a;
      let w11 = f.x         * f.y         * exp(-abs(volRefDepth - s11.a) * 18.0) * t11.a;
      let wSum = w00 + w10 + w01 + w11;

      var transmittance = vec3f(1.0);
      var scatter = vec3f(0.0);
      if (wSum > 0.08) {
        let invW = 1.0 / wSum;
        scatter = (s00.rgb * w00 + s10.rgb * w10 + s01.rgb * w01 + s11.rgb * w11) * invW;
        transmittance = (t00.rgb * w00 + t10.rgb * w10 + t01.rgb * w01 + t11.rgb * w11) * invW;
      } else {
        // Crisp 1-px silhouette fallback (duckie, bombs, plug, beaded chain) -> zero bilateral halos!
        let wv = marchWaterVolume(ro, rd, tStart, tEnd, waterY, tapOn, time, jitter, 12);
        scatter = wv.scatter;
        transmittance = wv.trans;
      }

      // Keep the white drain plug & stainless-steel pull chain subtly readable even in deeply colored bathwater!
      let isDrainHw = (opaqueId == 2 || opaqueId == 3 || opaqueId == 8);
      if (isDrainHw) {
        transmittance = max(transmittance, vec3f(0.38));
        scatter *= 0.78;
      }

      finalCol = finalCol * transmittance + scatter;

      // --- TOP WATER SURFACE: HIGH-RES MARBLED FOAM ART + LACY MICRO-PORES + CRISP STUDIO WATER REFLECTIONS ---
      if (hitTopSurf) {
        let wN = calcWaveNormal(topSurfPos.xz, time);
        let ndv = max(dot(-rd, wN), 0.0);
        let fres = 0.026 + 0.36 * pow(1.0 - ndv, 4.2);
        let reflDir = reflect(rd, wN);
        var envR = sampleJellyEnv(reflDir);

        // Subtle crisp architectural skylight & gallery window reflections rippling naturally across clear water
        let skyWinDir = normalize(vec3f(-0.32, 0.66, -0.68));
        let skyPatchDir = normalize(vec3f(-0.46, 0.48, -0.75));
        let wallRecess = smoothstep(0.0, -0.09, sdPillXZ(topSurfPos.xz, TUB_HALF_SEG, TUB_INNER_R));
        let softPatch = smoothstep(0.945, 0.992, dot(reflDir, skyPatchDir)) * wallRecess;
        let skyWindow = smoothstep(0.90, 0.985, dot(reflDir, skyWinDir)) * wallRecess;
        envR += vec3f(0.95, 1.00, 1.06) * (softPatch * 0.85 + skyWindow * 0.65);

        // Crisp sparkling specular glints on tilted wave crests & ripples (triggers subtle optical bloom!)
        let HSun = normalize(SUN_DIR - rd);
        let HSky = normalize(skyWinDir - rd);
        let sparkSun = pow(max(dot(wN, HSun), 0.0), 210.0) * 1.9;
        let sparkRipple = pow(max(dot(wN, HSky), 0.0), 380.0) * 1.45 * wallRecess;
        let sparkSheen  = pow(max(dot(wN, HSky), 0.0), 64.0) * 0.045 * wallRecess;
        let waterSpec = SUN_COL * sparkSun + vec3f(1.05, 1.08, 1.12) * (sparkRipple + sparkSheen);

        let sd = sampleSurfDye2D(topSurfPos.xz);
        let rawFoam = clamp(sd.a, 0.0, 1.0);
        if (rawFoam > 0.015) {
          let foamSrgb = sd.rgb / max(sd.a, 0.001);
          let foamLin = pow(clamp(foamSrgb, vec3f(0.0), vec3f(1.05)), vec3f(2.05));

          let poreLarge = voronoiPore2D(topSurfPos.xz * 44.0 + vec2f(time * 0.06, -time * 0.05));
          let poreFine = voronoiPore2D(topSurfPos.xz * 96.0 - vec2f(time * 0.09, time * 0.07));
          let poreThresh = mix(0.30, 0.11, smoothstep(0.20, 0.85, rawFoam));
          let lacyMask = smoothstep(poreThresh - 0.05, poreThresh + 0.07, poreLarge)
                       * smoothstep(poreThresh * 0.62 - 0.04, poreThresh * 0.62 + 0.06, poreFine);

          let foamNdl = max(dot(wN, SUN_DIR), 0.0);
          let foamLit = foamLin * (vec3f(0.45, 0.46, 0.48) + SUN_COL * (0.58 * foamNdl + 0.16));
          let cover = smoothstep(0.015, 0.58, rawFoam) * mix(0.38, 1.0, lacyMask) * select(0.92, 0.48, isDrainHw);
          finalCol = mix(finalCol, foamLit, cover);
          finalCol = mix(finalCol, envR, fres * (1.0 - cover * 0.72)) + waterSpec * (1.0 - cover * 0.76);
        } else {
          finalCol = mix(finalCol, envR, fres) + waterSpec;
        }
      }
    }
  }

  let hasFoam = (sceneFlags & 1u) != 0u;
  let hasOverflowFoam = (sceneFlags & 4u) != 0u;

  // 3b. 3D SCULPTED BILLOWING BATH FOAM CLOUDS WITH BIG PLUMP SOAP BUBBLES!
  if (hasFoam && waterY > 0.09) {
    let fTopMax = waterY + 0.16;
    let fBox = intersectBox(ro, invRd, vec3f(-1.12, waterY - 0.004, -0.58), vec3f(1.12, fTopMax, 0.58));
    if (fBox.y > max(fBox.x, 0.0)) {
      var tf = max(fBox.x, 0.005);
      let tfEnd = min(fBox.y, tOpaque);
      var prevTf = tf;
      var hitFoam = false;
      var hitFoamT = tf;

      for (var i = 0; i < 44; i = i + 1) {
        if (tf >= tfEnd) { break; }
        let pf = ro + rd * tf;
        let fh = evalFoamHeightFast(pf.xz, waterY, time);
        if (fh.y > 0.015 && pf.y <= fh.x && pf.y >= waterY - 0.004) {
          // 4 binary refinement steps for silky-crisp foam silhouettes
          var lo = prevTf;
          var hi = tf;
          for (var b = 0; b < 4; b = b + 1) {
            let mid = 0.5 * (lo + hi);
            let pm = ro + rd * mid;
            let fhm = evalFoamHeightFast(pm.xz, waterY, time);
            if (fhm.y > 0.015 && pm.y <= fhm.x) {
              hi = mid;
            } else {
              lo = mid;
            }
          }
          hitFoam = true;
          hitFoamT = hi;
          break;
        }
        prevTf = tf;
        let stepLen = select(max((pf.y - fh.x) * 0.48, 0.0055), 0.048, fh.y <= 0.012);
        tf += stepLen;
      }

      if (hitFoam) {
        let pf = ro + rd * hitFoamT;
        let fsC = evalFoamSurface(pf.xz, waterY, time);
        let fe = 0.0038;
        let hL = evalFoamSurface(pf.xz - vec2f(fe, 0.0), waterY, time).topY;
        let hR = evalFoamSurface(pf.xz + vec2f(fe, 0.0), waterY, time).topY;
        let hB = evalFoamSurface(pf.xz - vec2f(0.0, fe), waterY, time).topY;
        let hF = evalFoamSurface(pf.xz + vec2f(0.0, fe), waterY, time).topY;
        let fN = normalize(vec3f(hL - hR, 2.0 * fe, hB - hF));

        // Silky, velvety pure-white micro-foam layer (clean whipped suds — zero grey polka-dots!)
        let tintLin = pow(clamp(fsC.col, vec3f(0.0), vec3f(1.0)), vec3f(1.9));
        let foamAlbedo = mix(vec3f(0.92, 0.94, 0.96), tintLin * 0.96, 0.14);
        let wrapDiff = max(dot(fN, SUN_DIR) + 0.30, 0.0) / 1.30;
        let skyFill = mix(vec3f(0.42, 0.49, 0.56), vec3f(0.80, 0.84, 0.88), 0.5 + 0.5 * fN.y);
        let ndv = max(dot(fN, -rd), 0.0);
        let rim = pow(1.0 - ndv, 2.5) * 0.14;
        // Delicate fine whipped-foam micro-grain & soft waterline depth AO
        let micro = (valueNoise3(pf * 115.0) - 0.5) * 0.055;
        let puffAO = mix(0.86, 1.0, clamp(fsC.bubble, 0.0, 1.0));
        let depthAO = mix(0.84, 1.0, smoothstep(0.0, 0.036, pf.y - waterY));

        var foamCol = (foamAlbedo + micro) * (skyFill * 0.58 + SUN_COL * (wrapDiff * 0.48)) * puffAO * depthAO;
        foamCol += vec3f(0.96, 0.98, 1.0) * rim;

        let alpha = smoothstep(0.015, 0.14, fsC.pile);
        finalCol = mix(finalCol, foamCol, alpha);
        if (alpha > 0.6) {
          tOpaque = min(tOpaque, hitFoamT);
        }
      }
    }

    // 3c. AIRY, DELICATE CRYSTAL-TRANSPARENT 3D SOAP BUBBLES PERCHED LIGHTLY ON THE SOFT FOAM LAYER!
    let bubBox = intersectBox(ro, invRd, vec3f(-1.12, waterY, -0.58), vec3f(1.12, waterY + 0.24, 0.58));
    if (bubBox.y > max(bubBox.x, 0.0)) {
      let bStart = max(bubBox.x, 0.005);
      let bEnd = min(bubBox.y, tOpaque);
      if (bEnd > bStart) {
        // Layer 1: Delicate small-to-medium transparent soap bubbles (3.0 - 5.6 cm) nestled softly into the foam
        finalCol = compositeBubbleLayer(ro, rd, bStart, bEnd, tOpaque, waterY, time, 0.068, 41, 0.015, 0.028, 0.58, -0.003, finalCol);
        // Layer 2: Occasional graceful crystal-clear hero soap bubbles (6.0 - 9.8 cm) resting lightly on top
        finalCol = compositeBubbleLayer(ro, rd, bStart, bEnd, tOpaque, waterY, time, 0.138, 73, 0.030, 0.049, 0.40, 0.004, finalCol);
      }
    }
  }

  // 3d. PURE-WHITE WHIPPED FOAM OVERFLOWING OVER THE RIM & PILING ON THE STUDIO FLOOR (JUST WHITE, NO BUBBLES!)
  if (hasOverflowFoam) {
    let ovRimBox = intersectBox(ro, invRd, vec3f(-1.38, 0.02, -0.82), vec3f(1.38, TUB_TOP_Y + 0.22, 0.82));
    let ovFloorBox = intersectBox(ro, invRd, vec3f(-2.25, -0.005, -1.60), vec3f(2.25, 0.25, 1.60));
    let hitOvRim = ovRimBox.y > max(ovRimBox.x, 0.0);
    let hitOvFloor = ovFloorBox.y > max(ovFloorBox.x, 0.0);
    if (hitOvRim || hitOvFloor) {
      let ovStart = select(ovFloorBox.x, select(ovRimBox.x, min(ovRimBox.x, ovFloorBox.x), hitOvFloor), hitOvRim);
      let ovEndRaw = select(ovFloorBox.y, select(ovRimBox.y, max(ovRimBox.y, ovFloorBox.y), hitOvFloor), hitOvRim);
      var tov = max(ovStart, 0.005);
      let tovEnd = min(ovEndRaw, tOpaque);
      var prevTov = tov;
      var hitOv = false;
      var hitOvT = tov;
      for (var i = 0; i < 48; i = i + 1) {
        if (tov >= tovEnd) { break; }
        let po = ro + rd * tov;
        let dov = sdOverflowFoam(po, waterY, time);
        if (dov < 0.0022) {
          // 4 binary refinement steps -> silky-smooth organic cloud silhouettes with zero grid stepping!
          var lo = prevTov;
          var hi = tov;
          for (var b = 0; b < 4; b = b + 1) {
            let mid = 0.5 * (lo + hi);
            if (sdOverflowFoam(ro + rd * mid, waterY, time) < 0.001) {
              hi = mid;
            } else {
              lo = mid;
            }
          }
          hitOv = true;
          hitOvT = hi;
          break;
        }
        prevTov = tov;
        tov += clamp(dov * 0.55, 0.007, 0.14);
      }
      if (hitOv) {
        let po = ro + rd * hitOvT;
        let e = 0.005;
        let k0 = vec3f( 1.0, -1.0, -1.0);
        let k1 = vec3f(-1.0, -1.0,  1.0);
        let k2 = vec3f(-1.0,  1.0, -1.0);
        let k3 = vec3f( 1.0,  1.0,  1.0);
        let gOv = k0 * sdOverflowFoam(po + k0 * e, waterY, time)
                + k1 * sdOverflowFoam(po + k1 * e, waterY, time)
                + k2 * sdOverflowFoam(po + k2 * e, waterY, time)
                + k3 * sdOverflowFoam(po + k3 * e, waterY, time);
        let ovN = normalize(gOv + vec3f(0.0, 0.001, 0.0));
        finalCol = shadePureWhiteFoam(po, ovN, rd);
        tOpaque = min(tOpaque, hitOvT);
      }
    }
  }

  // 4. Straight Vertical Glossy Water Stream + Transparent Glossy Ceiling Supply Pipe!
  if (tapOn > 0.02) {
    let stBox = intersectBox(ro, invRd, vec3f(TAP_SPOUT_POS.x - 0.06, 0.05, -0.06), vec3f(TAP_SPOUT_POS.x + 0.06, TAP_SPOUT_POS.y + 0.03, 0.06));
    if (stBox.y > max(stBox.x, 0.0)) {
      var ts = max(stBox.x, 0.005);
      let tsEnd = min(stBox.y, tOpaque);
      for (var i = 0; i < 36; i = i + 1) {
        if (ts >= tsEnd) { break; }
        let ps = ro + rd * ts;
        let ds = sdWaterStream(ps, waterY, tapOn, time);
        if (ds < 0.0015) {
          let e = 0.002;
          let sN = normalize(vec3f(
            sdWaterStream(ps + vec3f(e, 0.0, 0.0), waterY, tapOn, time) - sdWaterStream(ps - vec3f(e, 0.0, 0.0), waterY, tapOn, time),
            sdWaterStream(ps + vec3f(0.0, e, 0.0), waterY, tapOn, time) - sdWaterStream(ps - vec3f(0.0, e, 0.0), waterY, tapOn, time),
            sdWaterStream(ps + vec3f(0.0, 0.0, e), waterY, tapOn, time) - sdWaterStream(ps - vec3f(0.0, 0.0, e), waterY, tapOn, time)
          ));
          let ndv = max(dot(-rd, sN), 0.0);
          let edgeDark = mix(0.70, 0.97, ndv);
          let fres = 0.16 + 0.78 * pow(1.0 - ndv, 2.6);
          let H = normalize(SUN_DIR - rd);
          let spec = pow(max(dot(sN, H), 0.0), 110.0) * 2.6;
          let streamEnv = sampleJellyEnv(reflect(rd, sN));
          let entryFroth = smoothstep(waterY + 0.052, waterY - 0.005, ps.y) * 0.44;
          var sCol = mix(finalCol * vec3f(0.80, 0.94, 0.98) * edgeDark, streamEnv * 1.15, fres * 0.62) + SUN_COL * spec;
          finalCol = mix(sCol, vec3f(1.12, 1.15, 1.18), entryFroth);
          break;
        }
        ts += max(ds * 0.75, 0.003);
      }
    }
  }

  // 4b. Transparent glossy ceiling supply pipe descending straight down from the roof!
  let supBox = intersectBox(
    ro, invRd,
    vec3f(TAP_SPOUT_POS.x - TUBE_OUTER_R - 0.02, TAP_SPOUT_POS.y - 0.02, TAP_SPOUT_POS.z - TUBE_OUTER_R - 0.02),
    vec3f(TAP_SPOUT_POS.x + TUBE_OUTER_R + 0.02, 6.2, TAP_SPOUT_POS.z + TUBE_OUTER_R + 0.02)
  );
  if (supBox.y > max(supBox.x, 0.0)) {
    var tp = max(supBox.x, 0.005);
    let tpEnd = min(supBox.y, tOpaque);
    for (var i = 0; i < 48; i = i + 1) {
      if (tp >= tpEnd) { break; }
      let pp = ro + rd * tp;
      let dp = sdSupplyPipe(pp);
      if (dp < 0.0014) {
        finalCol = shadeSupplyPipe(ro, rd, tp, finalCol, tapOn, time);
        tOpaque = min(tOpaque, tp);
        break;
      }
      tp += max(dp * 0.85, 0.003);
    }
  }

  // 5. TRANSPARENT GLOSSY JELLY-PLASTIC FRONT SIDE OF THE BATHTUB SHELL!
  //    (Reuses hitFrontTub captured during Step 1b -> zero duplicate raymarch loop!)
  if (hitFrontTub && tFrontTub < min(tOpaque, tBackTub - 0.004)) {
    let pg = ro + rd * tFrontTub;
    let clearMask = frontClearMask;
    let gN = calcGlassNormal(pg);
    let frontFacing = dot(gN, -rd) >= 0.0;
    let N = select(-gN, gN, frontFacing);
    let ndv = max(dot(N, -rd), 0.0);

    // Dielectric glossy acrylic / jelly-resin Fresnel (IOR ~ 1.49 -> F0 = 0.04)
    let fres = 0.04 + 0.86 * pow(1.0 - ndv, 4.0);
    let graze = pow(1.0 - ndv, 2.4);
    let rolledLip = smoothstep(0.068, 0.0, abs(pg.y - TUB_RIM_CY));
    let lowerBelly = smoothstep(0.32, 0.04, pg.y);

    let jellyMilky = vec3f(0.95, 0.975, 0.985);
    let envR = sampleJellyEnv(reflect(rd, N));

    let H1 = normalize(SUN_DIR - rd);
    let H2 = normalize(normalize(vec3f(-0.68, 0.56, 0.48)) - rd);
    let H3 = normalize(normalize(vec3f(0.18, 0.94, 0.28)) - rd);
    let specSharp = pow(max(dot(N, H1), 0.0), 340.0) * select(0.55, 2.85, frontFacing);
    let specPlush = pow(max(dot(N, H1), 0.0), 42.0) * select(0.12, 0.34, frontFacing);
    let specFill  = pow(max(dot(N, H2), 0.0), 130.0) * select(0.24, 1.10, frontFacing);
    let specTop   = pow(max(dot(N, H3), 0.0), 160.0) * select(0.18, 0.95, frontFacing) * (0.35 + 0.65 * rolledLip);

    let jellyEdge = vec3f(0.74, 0.84, 0.89);
    let bodyMask = clamp(graze * 0.62 + rolledLip * 0.45 + lowerBelly * 0.16, 0.0, 0.82);
    var jellyCol = finalCol * mix(vec3f(0.96, 0.98, 0.99), jellyEdge, bodyMask * 0.52);

    let sssGlow = (graze * 0.48 + rolledLip * 0.52) * (0.45 + 0.55 * max(dot(N, SUN_DIR) * 0.5 + 0.5, 0.0));
    jellyCol = mix(jellyCol, jellyMilky * (0.90 + 0.22 * max(N.y, 0.0)), sssGlow * select(0.10, 0.24, frontFacing));

    jellyCol = mix(jellyCol, envR, fres * select(0.22, 0.62, frontFacing));
    jellyCol += SUN_COL * (specSharp * 1.15 + specPlush * 1.25) + vec3f(0.97, 0.99, 1.0) * (specFill * 1.15 + specTop * 1.20);

    if (frontFacing && spillAmt > 0.02 && pg.y < TUB_TOP_Y) {
      let outDir = normalize(vec2f(pg.x - clamp(pg.x, -TUB_HALF_SEG, TUB_HALF_SEG), pg.z) + vec2f(1e-4));
      let dirAlign = clamp(0.42 + 0.58 * dot(outDir, spillDir), 0.15, 1.0);
      let rivNoise = valueNoise3(vec3f(pg.x * 16.0, pg.y * 5.0 + time * 4.5, pg.z * 16.0));
      let riv = smoothstep(0.56, 0.80, rivNoise) * spillAmt * dirAlign;
      jellyCol += vec3f(0.45, 0.52, 0.56) * riv * (0.4 + 0.8 * pow(max(dot(N, H1), 0.0), 48.0));
    }

    finalCol = mix(finalCol, jellyCol, clearMask);
  }

  // 5b. CLEAR GLOSSY SPIRAL DRAIN TUBE (back-to-front compositing when beside or in front of bathtub!)
  if (hitTube && !tubeBehindOrUnderTub) {
    if (hitTube2) {
      finalCol = shadeDrainTube(ro, rd, tTube2, finalCol, time);
    }
    finalCol = shadeDrainTube(ro, rd, tTube, finalCol, time);
    tOpaque = min(tOpaque, tTube);
  }

  // 6. COZY VOLUMETRIC WARM STEAM RISING GENTLY OFF THE BATHWATER (1-tap hardware bilinear lookup!)
  if (waterY > 0.14) {
    let st = textureSampleLevel(volSteamTex, linearSamp, screenUV, 0.0);
    finalCol = finalCol * st.a + st.rgb;
  }

  // Output linear HDR directly -> multi-pass bloom & ACES tonemap run in post.wgsl!
  finalCol = max(finalCol, vec3f(0.0));

  var outDepth = 0.99999;
  if (tOpaque < 1e5) {
    let clip = u.viewProj * vec4f(ro + rd * tOpaque, 1.0);
    outDepth = clamp(clip.z / clip.w, 0.0, 0.99998);
  }

  var out: FragOut;
  out.color = vec4f(finalCol, 1.0);
  out.depth = outDepth;
  return out;
}
`,r=`// Subtle realistic micro-particle render pass:
// NO fake cross-star sparkles, NO oversized cartoon circle bubbles!
// Renders ONLY:
// - Kind 1: Tiny microscopic entrained air / effervescent pinpoint specks
// - Kind 2: Soft subtle milky surface froth wisps right around active dissolving bombs
// - Kind 3: Crisp realistic clear water splash droplets (when bombs plop in or tap splashes)

struct PartRenderUniforms {
  viewProj: mat4x4f,
  camPos: vec4f,   // xyz, time
  camRight: vec4f, // xyz, waterLevel
  camUp: vec4f,    // xyz, pad
};

@group(0) @binding(0) var<uniform> pu: PartRenderUniforms;
@group(0) @binding(1) var<storage, read> particles: array<GpuParticle>;

struct PVsOut {
  @builtin(position) pos: vec4f,
  @location(0) uv: vec2f,
  @location(1) col: vec3f,
  @location(2) alpha: f32,
  @location(3) kind: f32,
};

@vertex
fn vs_particle(
  @builtin(vertex_index) vid: u32,
  @builtin(instance_index) iid: u32
) -> PVsOut {
  var out: PVsOut;
  let pt = particles[iid];

  if (pt.size <= 0.0001) {
    out.pos = vec4f(2.0, 2.0, 2.0, 1.0);
    out.uv = vec2f(0.0);
    out.col = vec3f(0.0);
    out.alpha = 0.0;
    out.kind = 0.0;
    return out;
  }

  var corners = array<vec2f, 6>(
    vec2f(-1.0, -1.0), vec2f(1.0, -1.0), vec2f(-1.0, 1.0),
    vec2f(-1.0,  1.0), vec2f(1.0, -1.0), vec2f( 1.0, 1.0)
  );
  let q = corners[vid];

  let kind = metaKind(pt.packed);
  let life = f32(metaLife(pt.packed));
  let col = metaColor(pt.packed);

  // Skip legacy kind 0 completely (no fake star sparkles)
  if (kind == 0u) {
    out.pos = vec4f(2.0, 2.0, 2.0, 1.0);
    out.uv = vec2f(0.0);
    out.col = vec3f(0.0);
    out.alpha = 0.0;
    out.kind = 0.0;
    return out;
  }

  var rad = pt.size;
  var alpha = 1.0;

  if (kind == 1u) {
    // Microscopic pinpoint air/fizz speck
    let lifeT = clamp(life / 220.0, 0.0, 1.0);
    alpha = smoothstep(0.0, 0.25, lifeT) * 0.48;
  } else if (kind == 2u) {
    // Delicate creamy surface froth wisp
    let lifeT = clamp(life / 520.0, 0.0, 1.0);
    rad = pt.size * (0.85 + 0.3 * (1.0 - lifeT));
    alpha = smoothstep(0.0, 0.35, lifeT) * 0.26;
  } else {
    // Crisp clear water splash droplet
    let lifeT = clamp(life / 120.0, 0.0, 1.0);
    alpha = smoothstep(0.0, 0.25, lifeT) * 0.78;
  }

  let worldPos = pt.pos + pu.camRight.xyz * (q.x * rad) + pu.camUp.xyz * (q.y * rad);
  out.pos = pu.viewProj * vec4f(worldPos, 1.0);
  out.uv = q;
  out.col = col;
  out.alpha = alpha;
  out.kind = f32(kind);
  return out;
}

@fragment
fn fs_particle(in: PVsOut) -> @location(0) vec4f {
  let r2 = dot(in.uv, in.uv);
  if (r2 > 1.0) { discard; }

  var col = pow(clamp(in.col, vec3f(0.0), vec3f(1.0)), vec3f(2.0));
  var a = in.alpha;

  if (in.kind < 1.5) {
    // Soft tiny pinpoint micro-fizz speck (no hard cartoon outline!)
    let soft = pow(clamp(1.0 - r2, 0.0, 1.0), 1.8);
    col = mix(col, vec3f(1.15, 1.18, 1.20), 0.65);
    a *= soft;
  } else if (in.kind < 2.5) {
    // Whisper-soft creamy froth
    let puff = pow(clamp(1.0 - r2, 0.0, 1.0), 1.6);
    col = mix(col * 0.94, vec3f(1.08, 1.08, 1.08), 0.55);
    a *= puff;
  } else {
    // Realistic glistening water droplet
    let r = sqrt(r2);
    let hi = smoothstep(0.35, 0.0, length(in.uv - vec2f(-0.28, 0.30)));
    col = mix(vec3f(0.72, 0.86, 0.92), vec3f(1.45, 1.50, 1.55), hi);
    a *= smoothstep(1.0, 0.55, r);
  }

  // Output linear HDR into hdrTex so bright splash droplets & fizz share bloom + ACES tonemapping!
  return vec4f(max(col, vec3f(0.0)), clamp(a, 0.0, 1.0));
}
`,i=`// Multi-pass linear HDR bloom (soft-knee extract + two-tier separable Gaussian blur) & ACES Filmic tonemap composite!

@group(0) @binding(0) var linearSamp: sampler;
@group(0) @binding(1) var srcTex: texture_2d<f32>;

@group(1) @binding(0) var bloomTightTex: texture_2d<f32>;
@group(1) @binding(1) var bloomWideTex: texture_2d<f32>;

struct PostVsOut {
  @builtin(position) pos: vec4f,
  @location(0) uv: vec2f,
};

@vertex
fn vs_post(@builtin(vertex_index) vid: u32) -> PostVsOut {
  var p = array<vec2f, 3>(
    vec2f(-1.0, -1.0),
    vec2f( 3.0, -1.0),
    vec2f(-1.0,  3.0)
  );
  let ndc = p[vid];
  var out: PostVsOut;
  out.pos = vec4f(ndc, 0.0, 1.0);
  out.uv = vec2f(ndc.x * 0.5 + 0.5, 0.5 - ndc.y * 0.5);
  return out;
}

// 1. Quarter-resolution soft-knee bright-pass extraction (anti-aliased 4-tap box downsample)
@fragment
fn fs_bloom_extract(in: PostVsOut) -> @location(0) vec4f {
  let texel = 1.0 / vec2f(textureDimensions(srcTex));
  let c0 = textureSampleLevel(srcTex, linearSamp, in.uv + vec2f(-texel.x, -texel.y), 0.0).rgb;
  let c1 = textureSampleLevel(srcTex, linearSamp, in.uv + vec2f( texel.x, -texel.y), 0.0).rgb;
  let c2 = textureSampleLevel(srcTex, linearSamp, in.uv + vec2f(-texel.x,  texel.y), 0.0).rgb;
  let c3 = textureSampleLevel(srcTex, linearSamp, in.uv + vec2f( texel.x,  texel.y), 0.0).rgb;
  let c = max((c0 + c1 + c2 + c3) * 0.25, vec3f(0.0));

  let lum = dot(c, vec3f(0.2126, 0.7152, 0.0722));
  let thresh = 1.22;
  let knee = 0.42;
  let soft = clamp(lum - thresh + knee, 0.0, 2.0 * knee);
  let softContrib = (soft * soft) / (4.0 * knee + 1e-4);
  let contrib = max(softContrib, lum - thresh) / max(lum, 1e-4);
  let bloom = min(c * contrib, vec3f(4.5));
  return vec4f(bloom, 1.0);
}

// 2. Smooth 4-tap bilinear downsample (quarter-res -> eighth-res for wide velvety optical veil)
@fragment
fn fs_downsample(in: PostVsOut) -> @location(0) vec4f {
  let texel = 1.0 / vec2f(textureDimensions(srcTex));
  let c0 = textureSampleLevel(srcTex, linearSamp, in.uv + vec2f(-texel.x, -texel.y), 0.0).rgb;
  let c1 = textureSampleLevel(srcTex, linearSamp, in.uv + vec2f( texel.x, -texel.y), 0.0).rgb;
  let c2 = textureSampleLevel(srcTex, linearSamp, in.uv + vec2f(-texel.x,  texel.y), 0.0).rgb;
  let c3 = textureSampleLevel(srcTex, linearSamp, in.uv + vec2f( texel.x,  texel.y), 0.0).rgb;
  return vec4f((c0 + c1 + c2 + c3) * 0.25, 1.0);
}

// 3. Hardware-bilinear 9-tap separable Gaussian blur (5 fetches per pass)
fn gaussianBlur1D(uv: vec2f, dir: vec2f) -> vec3f {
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
  return vec4f(gaussianBlur1D(in.uv, vec2f(1.0, 0.0)), 1.0);
}

@fragment
fn fs_blur_v(in: PostVsOut) -> @location(0) vec4f {
  return vec4f(gaussianBlur1D(in.uv, vec2f(0.0, 1.0)), 1.0);
}

fn acesTonePost(x: vec3f) -> vec3f {
  let a = 2.51;
  let b = 0.03;
  let c = 2.43;
  let d = 0.59;
  let e = 0.14;
  return clamp((x * (a * x + b)) / (x * (c * x + d) + e), vec3f(0.0), vec3f(1.0));
}

// 4. Final full-res composite: linear HDR + subtle two-tier optical bloom -> ACES Filmic -> sRGB
@fragment
fn fs_composite(in: PostVsOut) -> @location(0) vec4f {
  let hdr = textureSampleLevel(srcTex, linearSamp, in.uv, 0.0).rgb;
  let bTight = textureSampleLevel(bloomTightTex, linearSamp, in.uv, 0.0).rgb;
  let bWide  = textureSampleLevel(bloomWideTex,  linearSamp, in.uv, 0.0).rgb;

  var col = hdr + bTight * 0.16 + bWide * 0.13;
  col = acesTonePost(col * 1.08);
  col = pow(col, vec3f(1.0 / 2.2));
  return vec4f(col, 1.0);
}
`,a=class{ctx=null;master=null;noiseBuf=null;tapSynthGain=null;swishSynthGain=null;swishFilter=null;fizzGain=null;drainGain=null;tapLoopGain=null;tapLoopSrc=null;swishLoopGain=null;swishLoopSrc=null;plopBufs=[];dryBufs=[];shallowBufs=[];lastPlopIdx=-1;lastDryIdx=-1;lastShallowIdx=-1;loadingSamples=!1;muted=!1;ready=!1;lastPopTime=0;get isMuted(){return this.muted}setMuted(e){this.muted=e,this.master&&this.ctx&&this.master.gain.setTargetAtTime(e?0:.48,this.ctx.currentTime,.06)}unlock(){if(this.ready){this.ctx?.state===`suspended`&&this.ctx.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=new e;this.ctx=t;let n=t.sampleRate*3,r=t.createBuffer(1,n,t.sampleRate),i=r.getChannelData(0),a=0,o=0,s=0;for(let e=0;e<n;e++){let t=Math.random()*2-1;a=.996*a+t*.032,o=.982*o+t*.035,s=.945*s+t*.05,i[e]=Math.max(-1,Math.min(1,(a+o+s+t*.22)*1.35))}this.noiseBuf=r;let c=t.createGain();c.gain.value=this.muted?0:.48,c.connect(t.destination),this.master=c;let l=(e,n,i)=>{let a=t.createBufferSource();a.buffer=r,a.loop=!0;let o=t.createBiquadFilter();o.type=e,o.frequency.value=n,o.Q.value=i;let s=t.createGain();return s.gain.value=0,a.connect(o),o.connect(s),s.connect(c),a.start(0,Math.random()*2),[s,o]};[this.tapSynthGain]=l(`bandpass`,1150,.75),[this.fizzGain]=l(`bandpass`,4800,.95),[this.drainGain]=l(`bandpass`,320,1.8),[this.swishSynthGain,this.swishFilter]=l(`bandpass`,620,1.3),this.ready=!0}playVariation(e,t,n,r,i){if(!this.ctx||!this.master||e.length===0||n<=.005)return t;let a=Math.floor(Math.random()*e.length);e.length>1&&a===t&&(a=(a+1+Math.floor(Math.random()*(e.length-1)))%e.length);let o=this.ctx.createBufferSource();o.buffer=e[a],o.playbackRate.value=r+Math.random()*(i-r);let s=this.ctx.createGain();return s.gain.value=Math.min(1,n),o.connect(s),s.connect(this.master),o.start(this.ctx.currentTime),a}update(e,t,n,r,i=.5){if(!this.ready||!this.ctx)return;let a=this.ctx.currentTime;if(this.tapLoopGain){if(this.tapLoopGain.gain.setTargetAtTime(this.muted?0:e*.62,a,.14),this.tapSynthGain?.gain.setTargetAtTime(0,a,.1),this.tapLoopSrc){let e=Math.max(0,Math.min(1,i));this.tapLoopSrc.playbackRate.setTargetAtTime(.9+e*.22,a,.18)}}else this.tapSynthGain?.gain.setTargetAtTime(this.muted?0:e*.16,a,.12);this.drainGain?.gain.setTargetAtTime(this.muted?0:t*.14,a,.15);let o=Math.min(1,n);this.fizzGain?.gain.setTargetAtTime(this.muted?0:o*.12,a,.12);let s=Math.min(1,r*.55);this.swishLoopGain?(this.swishLoopGain.gain.setTargetAtTime(this.muted?0:s*.52,a,.06),this.swishSynthGain?.gain.setTargetAtTime(0,a,.08),this.swishLoopSrc&&this.swishLoopSrc.playbackRate.setTargetAtTime(.86+s*.34,a,.08)):(this.swishSynthGain?.gain.setTargetAtTime(this.muted?0:s*.22,a,.05),this.swishFilter?.frequency.setTargetAtTime(420+s*680,a,.06)),!this.muted&&o>.06&&a-this.lastPopTime>(.05+Math.random()*.11)/Math.max(.35,o)&&(this.lastPopTime=a,this.triggerBubblePop())}triggerBubblePop(){if(!this.ctx||!this.master||this.muted)return;let e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type=`sine`;let r=850+Math.random()*1750;t.frequency.setValueAtTime(r,e),t.frequency.exponentialRampToValueAtTime(r*2.15,e+.022),n.gain.setValueAtTime(.02+Math.random()*.016,e),n.gain.exponentialRampToValueAtTime(1e-4,e+.028),t.connect(n),n.connect(this.master),t.start(e),t.stop(e+.032)}triggerDryTubDrop(e=1){if(!this.ready||!this.ctx||!this.master||this.muted)return;let t=Math.max(.12,Math.min(1,e));if(this.dryBufs.length>0){this.lastDryIdx=this.playVariation(this.dryBufs,this.lastDryIdx,.68*t,.94,1.08);return}let n=this.ctx.currentTime,r=[245,512,868];for(let e=0;e<r.length;e++){let i=this.ctx.createOscillator(),a=this.ctx.createGain();i.type=e===0?`triangle`:`sine`,i.frequency.setValueAtTime(r[e]*(.96+Math.random()*.08),n);let o=.16/(e+1)*t;a.gain.setValueAtTime(o,n),a.gain.exponentialRampToValueAtTime(1e-4,n+.42-e*.08),i.connect(a),a.connect(this.master),i.start(n),i.stop(n+.45)}}triggerSplash(e=1,t=.65){if(!this.ready||!this.ctx||!this.master||this.muted)return;let n=this.ctx.currentTime,r=Math.max(0,Math.min(1,t));if(this.shallowBufs.length>0&&r<.58){let t=Math.max(0,Math.min(1,(r-.36)/.22)),n=1-t,i=(1-r)*.08;this.lastShallowIdx=this.playVariation(this.shallowBufs,this.lastShallowIdx,.64*e*n,.95+i,1.06+i),t>.08&&this.plopBufs.length>0&&(this.lastPlopIdx=this.playVariation(this.plopBufs,this.lastPlopIdx,.56*e*t,.95,1.07));return}if(this.plopBufs.length>0){this.lastPlopIdx=this.playVariation(this.plopBufs,this.lastPlopIdx,.62*e,.94,1.08);return}if(!this.noiseBuf)return;let i=this.ctx.createOscillator(),a=this.ctx.createGain();i.type=`sine`;let o=175+Math.random()*55;i.frequency.setValueAtTime(o,n),i.frequency.exponentialRampToValueAtTime(o*2.65,n+.095),a.gain.setValueAtTime(.24*e,n),a.gain.exponentialRampToValueAtTime(1e-4,n+.13),i.connect(a),a.connect(this.master),i.start(n),i.stop(n+.14)}triggerSqueak(){if(!this.ready||!this.ctx||!this.master||this.muted)return;let e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createOscillator(),r=this.ctx.createBiquadFilter(),i=this.ctx.createGain();t.type=`triangle`,n.type=`sawtooth`;let a=760+Math.random()*140;t.frequency.setValueAtTime(a,e),t.frequency.exponentialRampToValueAtTime(a*1.85,e+.055),t.frequency.exponentialRampToValueAtTime(a*1.28,e+.16),n.frequency.setValueAtTime(a*2.01,e),n.frequency.exponentialRampToValueAtTime(a*3.7,e+.055),n.frequency.exponentialRampToValueAtTime(a*2.5,e+.16),r.type=`bandpass`,r.frequency.setValueAtTime(1950,e),r.Q.value=3.2,i.gain.setValueAtTime(.001,e),i.gain.linearRampToValueAtTime(.24,e+.018),i.gain.exponentialRampToValueAtTime(1e-4,e+.175);let o=this.ctx.createGain();o.gain.value=.32,t.connect(r),n.connect(o),o.connect(r),r.connect(i),i.connect(this.master),t.start(e),n.start(e),t.stop(e+.19),n.stop(e+.19)}},o=.56,s=.514,c=.029,l=.543,u=.485,d=.72,f=.691,p=.058,m=.042,h=[.84,.85,0],g=[.84,1.08,0],_=[-.62,.07,0],v=[1.06,.74],ee=.105,y=`#f1f2ee`,b=`78, 122, 124`,x=`28, 43, 44`;function S(e,t,n,r){let i=e[0]-t.camPos[0],a=e[1]-t.camPos[1],o=e[2]-t.camPos[2],s=i*t.camFwd[0]+a*t.camFwd[1]+o*t.camFwd[2];if(s<=.12)return null;let c=i*t.camRight[0]+a*t.camRight[1]+o*t.camRight[2],l=i*t.camUp[0]+a*t.camUp[1]+o*t.camUp[2],u=c/(s*t.aspect*t.fovTan),d=l/(s*t.fovTan);return[(u*.5+.5)*n,(.5-d*.5)*r,s]}function C(e,t,n){let r=t*2,i=Math.PI*n,a=2*r+2*i,o=(e%1+1)%1*a;if(o<r)return[-t+o,n,0,1];if(o-=r,o<i){let e=Math.PI*.5-o/i*Math.PI,r=Math.cos(e),a=Math.sin(e);return[t+r*n,a*n,r,a]}if(o-=i,o<r)return[t-o,-n,0,-1];o-=r;let s=-Math.PI*.5-o/i*Math.PI,c=Math.cos(s),l=Math.sin(s);return[-t+c*n,l*n,c,l]}function w(e,t,n,r,i,a=!1){let o=!1,s=null;e.beginPath();for(let a=0;a<t.length;a++){let c=S(t[a],n,r,i);c?o?e.lineTo(c[0],c[1]):(e.moveTo(c[0],c[1]),a===0&&(s=c),o=!0):o=!1}a&&o&&s&&e.lineTo(s[0],s[1]),e.stroke()}function T(e,t,n){e.fillStyle=y,e.fillRect(0,0,t,n);let r=[[5,.1],[25,.2],[50,.32]];e.lineWidth=1;for(let[i,a]of r){e.strokeStyle=`rgba(${b}, ${a})`,e.beginPath();for(let r=.5;r<t;r+=i)e.moveTo(r,0),e.lineTo(r,n);for(let r=.5;r<n;r+=i)e.moveTo(0,r),e.lineTo(t,r);e.stroke()}}function te(e,t){let[n,r,i,a]=t,o=2*(r*e[2]-i*e[1]),s=2*(i*e[0]-n*e[2]),c=2*(n*e[1]-r*e[0]);return[e[0]+a*o+(r*c-i*s),e[1]+a*s+(i*o-n*c),e[2]+a*c+(n*s-r*o)]}function ne(e,t){let n=Math.cos(t.duckRoll),r=Math.sin(t.duckRoll),i=n*e[0]-r*e[1],a=r*e[0]+n*e[1],o=e[2],s=Math.cos(t.duckPitch),c=Math.sin(t.duckPitch),l=i,u=s*a-c*o,d=c*a+s*o,f=Math.cos(t.duckYaw),p=Math.sin(t.duckYaw);return[t.duckPos[0]+f*l+p*d,t.duckPos[1]+u,t.duckPos[2]-p*l+f*d]}function re(e,t,n,r,i){e.save(),e.setTransform(r,0,0,r,0,0),T(e,t,n),e.lineCap=`round`,e.lineJoin=`round`;let a=(r,a,s,c,l,u=!1)=>{e.lineWidth=l,e.strokeStyle=`rgba(${x}, ${c})`,e.setLineDash(u?[4,4]:[]);let d=[];for(let e=0;e<s;e++){let[t,n]=C(e/s,o,r);d.push([t,a,n])}w(e,d,i,t,n,!0),e.setLineDash([])};{let[r,a]=v,o=(r,a,o,s,c,l,u)=>{e.strokeStyle=`rgba(${x}, ${l})`,e.lineWidth=u;let d=[];for(let e=0;e<c;e++){let t=e/c*Math.PI*2;d.push([r+Math.cos(t)*s,o,a+Math.sin(t)*s])}w(e,d,i,t,n,!0)};o(r,a,.002,ee,28,.5,.9),o(r,a,.002,.09,24,.28,.65),e.strokeStyle=`rgba(${x}, 0.42)`,e.lineWidth=.75;for(let o=-2;o<=2;o++){let s=o*.0245,c=Math.sqrt(Math.max(0,.079**2-s*s))-.007;c>.004&&w(e,[[r-c,.002,a+s],[r+c,.002,a+s]],i,t,n)}}{let r=i.tubePts.length/4,a=Array.from({length:4},()=>[]);for(let o=0;o<r;o++){let s=i.tubePts[o*4+0],c=i.tubePts[o*4+1],l=i.tubePts[o*4+2],u=Math.max(0,o-1),d=Math.min(r-1,o+1),f=i.tubePts[d*4+0]-i.tubePts[u*4+0],p=i.tubePts[d*4+1]-i.tubePts[u*4+1],h=i.tubePts[d*4+2]-i.tubePts[u*4+2],g=Math.hypot(f,p,h)||1;f/=g,p/=g,h/=g;let _=0,v=1,ee=0;Math.abs(p)>.92&&(_=0,v=0,ee=1);let y=p*ee-h*v,b=h*_-f*ee,S=f*v-p*_,C=Math.hypot(y,b,S)||1;y/=C,b/=C,S/=C;let T=b*h-S*p,te=S*f-y*h,ne=y*p-b*f;for(let e=0;e<4;e++){let t=e/4*Math.PI*2+.35,n=Math.cos(t)*m,r=Math.sin(t)*m;a[e].push([s+y*n+T*r,c+b*n+te*r,l+S*n+ne*r])}if(o%5==0){let r=[];for(let e=0;e<12;e++){let t=e/12*Math.PI*2,n=Math.cos(t)*m,i=Math.sin(t)*m;r.push([s+y*n+T*i,c+b*n+te*i,l+S*n+ne*i])}e.strokeStyle=`rgba(${x}, 0.24)`,e.lineWidth=.65,w(e,r,i,t,n,!0)}}e.strokeStyle=`rgba(${x}, 0.38)`,e.lineWidth=.75;for(let r=0;r<4;r++)w(e,a[r],i,t,n)}{let r=.279,m=.221;a(.264,0,56,.28,.7);for(let e of[-68,-42,-16]){let t=e*Math.PI/180;a(.264+Math.cos(t)*r,r+Math.sin(t)*r,64,.26,.65)}a(l,.44,64,.28,.7),a(l,f,72,.56,1),a(s,d,72,.64,1.05),a(u,f,72,.5,.9),a(u,.44,64,.16,.55),a(.264,p,56,.26,.65);for(let a=0;a<28;a++){let[u,d,p,h]=C(a/28,o,s),g=u-p*s,_=d-h*s,v=i.camPos[0]-u,ee=i.camPos[2]-d,y=p*v+h*ee,b=y>0?.44:.22,S=[];for(let e=0;e<=6;e++){let t=-Math.PI*.5+e/6*(Math.PI*.5),n=.264+Math.cos(t)*r,i=r+Math.sin(t)*r;S.push([g+p*n,i,_+h*n])}S.push([g+p*l,f,_+h*l]);for(let e=1;e<=4;e++){let t=e/4*Math.PI,n=s+Math.cos(t)*c,r=f+Math.sin(t)*c;S.push([g+p*n,r,_+h*n])}for(let e=0;e<=5;e++){let t=-(e/5)*(Math.PI*.5),n=.264+Math.cos(t)*m,r=.279+Math.sin(t)*m;S.push([g+p*n,r,_+h*n])}e.strokeStyle=`rgba(${x}, ${b})`,e.lineWidth=y>0?.78:.58,w(e,S,i,t,n)}if(i.waterY>.078){let e=Math.min(i.waterY,.7),t=.279-e;a(t>0?.264+Math.sqrt(Math.max(0,m*m-t*t)):.481,e,64,.36,.85,!0)}}{let r=i.drainSmooth,a=_[0]-.055*r,o=.078+.095*r,s=_[2]+.018*r,c=[];for(let e=0;e<20;e++){let t=e/20*Math.PI*2;c.push([a+Math.cos(t)*.054,o,s+Math.sin(t)*.054])}e.strokeStyle=`rgba(${x}, 0.55)`,e.lineWidth=.85,w(e,c,i,t,n,!0);let l=[a,o+.005,s],u=[-.92+.045*r,.255+.19*r,.108-.013*r],d=[-1.008,.692,.145],f=[-1.049,.728,.159],p=[-1.088,.675,.172],m=[-1.092,.595-.1*r,.174],h=[];for(let e=0;e<=14;e++){let t=e/14,n=1-t;h.push([n*n*l[0]+2*n*t*u[0]+t*t*d[0],n*n*l[1]+2*n*t*u[1]+t*t*d[1],n*n*l[2]+2*n*t*u[2]+t*t*d[2]])}h.push(f,p,m),e.strokeStyle=`rgba(${x}, 0.52)`,e.lineWidth=.8,e.setLineDash([2.2,2.8]),w(e,h,i,t,n),e.setLineDash([]);let g=[m[0],m[1]-.024,m[2]],v=[.309,0,.9511],ee=[];for(let e=0;e<16;e++){let t=e/16*Math.PI*2,n=Math.cos(t)*.022,r=Math.sin(t)*.022;ee.push([g[0]+v[0]*n,g[1]+r,g[2]+v[2]*n])}e.strokeStyle=`rgba(${x}, 0.60)`,e.lineWidth=.9,w(e,ee,i,t,n,!0)}{let r=g[0],a=g[1],o=g[2],s=(r,a,o,s,c,l,u,d)=>{e.strokeStyle=`rgba(${x}, ${u})`,e.lineWidth=d;for(let u=0;u<l;u++){let d=l===1?o:o+u/(l-1)*(s-o),f=[];for(let e=0;e<18;e++){let t=e/18*Math.PI*2;f.push([r+Math.cos(t)*c,d,a+Math.sin(t)*c])}w(e,f,i,t,n,!0)}for(let l=0;l<4;l++){let u=l/4*Math.PI*2+.4,d=Math.cos(u)*c,f=Math.sin(u)*c;w(e,[[r+d,o,a+f],[r+d,s,a+f]],i,t,n)}};s(r,o,a+.075,4.4,m,6,.28,.7),s(r,o,h[1],a-.075,m,2,.34,.75),s(r,o,a-.056,a+.056,.064,3,.58,.95);let c=i.tapSmooth*Math.PI*.5,l=Math.cos(c),u=Math.sin(c),d=r-.02*l,f=a+.02*u,_=r+.14*l,v=a-.14*u;if(e.strokeStyle=`rgba(${x}, 0.72)`,e.lineWidth=1.4,w(e,[[d,f,o+.09],[_,v,o+.094]],i,t,n),i.tapSmooth>.05){e.strokeStyle=`rgba(${x}, ${.38*i.tapSmooth})`,e.lineWidth=.8,e.setLineDash([4,5]);for(let a of[-.015,0,.015])w(e,[[r+a,h[1],o],[r+a*.7,Math.max(p,i.waterY),o]],i,t,n);e.setLineDash([])}}{let r=(r,a,o,s)=>{e.strokeStyle=`rgba(${x}, ${o})`,e.lineWidth=s;let c=[[],[],[]];for(let e=0;e<18;e++){let t=e/18*Math.PI*2,n=Math.cos(t),o=Math.sin(t);c[0].push(ne([r[0]+n*a[0],r[1],r[2]+o*a[2]],i)),c[1].push(ne([r[0],r[1]+n*a[1],r[2]+o*a[2]],i)),c[2].push(ne([r[0]+n*a[0],r[1]+o*a[1],r[2]],i))}for(let r of c)w(e,r,i,t,n,!0)};r([0,.008,-.004],[.05,.036,.062],.54,.8),r([0,.056,.03],[.033,.032,.034],.58,.85),e.strokeStyle=`rgba(${x}, 0.62)`,e.lineWidth=.8;let a=ne([-.013,.052,.058],i),o=ne([.013,.052,.058],i);w(e,[a,ne([0,.05,.082],i),o],i,t,n,!0)}for(let r=0;r<i.bombs.length;r++){let a=i.bombs[r];if(a.radius<=.006)continue;e.strokeStyle=`rgba(${x}, 0.52)`,e.lineWidth=.78;let o=a.radius;for(let r=0;r<3;r++){let s=[];for(let e=0;e<18;e++){let t=e/18*Math.PI*2,n=Math.cos(t)*o,i=Math.sin(t)*o,c=te(r===0?[n,0,i]:r===1?[n,i,0]:[0,n,i],a.quat);s.push([a.pos[0]+c[0],a.pos[1]+c[1],a.pos[2]+c[2]])}w(e,s,i,t,n,!0)}}e.restore()}var ie=128,ae=48,oe=64,se=6144*oe,ce=256,le=128,ue=ce*le,de=512,fe=256,pe=128,me=128,he=16384,ge=512,_e=128,ve=.042,ye=16,be=131072,xe=.56,Se=.543,Ce=.485,we=.058,Te=.72,Ee=.678,De=.585,Oe=.22,ke=.07200000000000001,Ae=.062,je=420,E=`codevember-30-liters`,Me=[-.62,.07,0],D=[.84,1.08,0];function Ne(){let e=Math.random(),t=Math.random()*Math.PI*2,n=Math.random()*Math.PI*2,r=Math.sqrt(1-e),i=Math.sqrt(e);return[r*Math.sin(t),r*Math.cos(t),i*Math.sin(n),i*Math.cos(n)]}function Pe(e,t,n){let[r,i,a,o]=e,[s,c,l]=t,u=.5*n,d=r+u*(s*o+c*a-l*i),f=i+u*(-s*a+c*o+l*r),p=a+u*(s*i-c*r+l*o),m=o+u*(-s*r-c*i-l*a),h=Math.hypot(d,f,p,m)||1;e[0]=d/h,e[1]=f/h,e[2]=p/h,e[3]=m/h}var O=[{label:`Coral Reef · Aqua, Coral & Cream`,colorA:[.08,.72,.76],colorB:[.99,.42,.38],colorC:[.99,.95,.84],radius:.069,fizzRate:1.18,dropBg:`linear-gradient(148deg, #10a8b3 0%, #f56359 62%, #f2d99d 100%)`,dropInk:`#ffffff`},{label:`Iris Cloud · Periwinkle, Orchid & Ice`,colorA:[.46,.52,.92],colorB:[.92,.46,.84],colorC:[.66,.9,.98],radius:.069,fizzRate:1.12,dropBg:`linear-gradient(148deg, #6273e6 0%, #de67c9 56%, #7fd4f5 100%)`,dropInk:`#ffffff`},{label:`Peony Sorbet · Rosewater, Ivory & Plum`,colorA:[.95,.6,.72],colorB:[.99,.96,.93],colorC:[.76,.24,.48],radius:.068,fizzRate:1.05,dropBg:`linear-gradient(148deg, #e87da3 0%, #c23d7a 62%, #f4dce5 100%)`,dropInk:`#ffffff`},{label:`Yuzu Fizz · Apricot, Lemon & Milk`,colorA:[.99,.62,.28],colorB:[.99,.91,.36],colorC:[.99,.96,.9],radius:.068,fizzRate:1.15,dropBg:`linear-gradient(148deg, #f28324 0%, #f5c831 64%, #fae8b8 100%)`,dropInk:`#1c1c1c`},{label:`Eucalyptus Dew · Sage, Mint & Seafoam`,colorA:[.34,.72,.6],colorB:[.92,.97,.92],colorC:[.56,.88,.66],radius:.068,fizzRate:.96,dropBg:`linear-gradient(148deg, #3ba382 0%, #72cc97 64%, #d9f2e1 100%)`,dropInk:`#ffffff`},{label:`Midnight Tide · Cobalt, Amethyst & Magenta`,colorA:[.16,.28,.76],colorB:[.66,.36,.92],colorC:[.96,.34,.64],radius:.069,fizzRate:1.1,dropBg:`linear-gradient(148deg, #2744be 0%, #9b4ee4 54%, #ef4f9c 100%)`,dropInk:`#ffffff`},{label:`Cloud Foam · Whipped White Bubble Bath`,colorA:[.98,.99,1],colorB:[.82,.92,.99],colorC:[.99,.95,.88],radius:.069,fizzRate:-1.3,dropBg:`linear-gradient(148deg, #ffffff 0%, #dceefa 58%, #f8efdf 100%)`,dropInk:`#1c1c1c`}],k=new URLSearchParams(location.search);k.has(`clean`)&&document.documentElement.classList.add(`clean`);var A=document.getElementById(`c`),j=document.getElementById(`wire`),Fe=j.getContext(`2d`),Ie=document.querySelector(`.loading-label span`),Le=document.getElementById(`fallback`),Re=document.getElementById(`bomb-label`),ze=document.getElementById(`bomb-strip`),Be=document.getElementById(`bomb-viewport`),Ve=document.getElementById(`bomb-prev`),He=document.getElementById(`bomb-next`),Ue=document.getElementById(`btn-drain`),We=document.getElementById(`btn-fill`),M=document.getElementById(`tip-fill`),Ge=document.getElementById(`tip-drain`),Ke=document.getElementById(`btn-sound`),qe=document.getElementById(`btn-fresh`),Je=document.getElementById(`btn-settings`),Ye=document.getElementById(`settings-pop`),Xe=document.getElementById(`btn-drop`),Ze=document.getElementById(`btn-view`),Qe=document.getElementById(`water-meter`),$e=document.getElementById(`water-liters`),N=new a;function et(e,t){return[e[0]-t[0],e[1]-t[1],e[2]-t[2]]}function tt(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]}function nt(e,t){return[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]]}function rt(e){let t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]}function it(e,t,n,r){let i=Math.max(Math.abs(e)-n,0);return Math.hypot(i,t)-r}function at(e,t,n){let r=it(e,n,xe,Se),i=.279,a=r+i,o=i-t,s=Math.hypot(Math.max(a,0),Math.max(o,0))+Math.min(Math.max(a,o),0)-i;return s=Math.max(s,-t),s=Math.max(s,t-Te),s}function ot(e,t,n){let r=Math.max(.05,Ce-n),i=Math.max(-.56,Math.min(xe,e)),a=e-i,o=t,s=Math.hypot(a,o);return s>r?[i+a/s*r,o/s*r]:[e,t]}function st(e,t,n){let r=Se+n,i=Math.max(-.56,Math.min(xe,e)),a=e-i,o=t,s=Math.hypot(a,o);return s<r?(s<.001&&(a=0,o=1,s=1),[i+a/s*r,o/s*r]):[e,t]}function ct(){let e=[],t=ve;for(let n=0;n<=7;n++){let r=n/7;e.push([-.96-.28*r,t,0])}let n=.165;for(let r=1;r<=108;r++){let i=r/108,a=-1.24-.94*i,o=i*i*(3-2*i),s=Math.PI*4*o,c=t+n*(1-Math.cos(s)),l=n*Math.sin(s);e.push([a,c,l])}for(let n=1;n<=12;n++){let r=n/12,i=-2.18-2.4*r,a=.52*r*r;e.push([i,t,a])}let r=new Float32Array(_e),i=0;for(let t=1;t<_e;t++){let n=e[t][0]-e[t-1][0],a=e[t][1]-e[t-1][1],o=e[t][2]-e[t-1][2];i+=Math.hypot(n,a,o),r[t]=i}let a=new Float32Array(512);for(let t=0;t<_e;t++)a[t*4+0]=e[t][0],a[t*4+1]=e[t][1],a[t*4+2]=e[t][2],a[t*4+3]=i>0?r[t]/i:0;return a}function lt(e,t,n,r,i,a,o,s,c){let l=-tt(t,e),u=-tt(n,e),d=-tt(r,e),f=1/(i*a),p=1/a,m=s/(s-o),h=-(s*o)/(s-o);c[0]=f*t[0],c[1]=p*n[0],c[2]=m*r[0],c[3]=r[0],c[4]=f*t[1],c[5]=p*n[1],c[6]=m*r[1],c[7]=r[1],c[8]=f*t[2],c[9]=p*n[2],c[10]=m*r[2],c[11]=r[2],c[12]=f*l,c[13]=p*u,c[14]=m*d+h,c[15]=d}var ut=ct(),dt=()=>new Promise(e=>requestAnimationFrame(()=>e()));function ft(){let e=Math.min(2,window.devicePixelRatio||1),t=Math.max(1,window.innerWidth),n=Math.max(1,window.innerHeight),r=Math.floor(t*e),i=Math.floor(n*e);return(j.width!==r||j.height!==i)&&(j.width=r,j.height=i),{cssW:t,cssH:n,dpr:e}}function pt(){if(!Fe||j.hidden)return;let{cssW:e,cssH:t,dpr:n}=ft(),r=e/Math.max(1,t),i=Math.tan(34*Math.PI/360),a=r>=.92?1:Math.min(1.66,(.92/Math.max(.38,r))**.78),o=k.get(`view`),s=o===`side`||o===`top`?0:.46,c=o===`side`?.11:o===`top`?1.47:.43,l=(o===`side`?5.15:o===`top`?5.2:5.95)*a,u=[.04,.28,0],d=Math.cos(c),f=[u[0]+Math.sin(s)*d*l,u[1]+Math.sin(c)*l,u[2]+Math.cos(s)*d*l],p=rt(et(u,f)),m=rt(nt(p,[0,1,0])),h=nt(m,p),g=k.has(`overflow`)?.64:k.has(`foam`)?.625:k.has(`party`)||k.has(`demo`)||k.has(`drain`)||k.has(`carve`)?De:Oe;re(Fe,e,t,n,{camPos:f,camFwd:p,camRight:m,camUp:h,fovTan:i,aspect:r,waterY:g,tapSmooth:0,drainSmooth:0,duckPos:[.32,g-.02,.1],duckYaw:-.68,duckPitch:0,duckRoll:0,tubePts:ut,bombs:[],timeSec:0})}pt(),window.addEventListener(`resize`,pt);async function mt(){let a=()=>{window.removeEventListener(`resize`,pt),document.body.classList.remove(`loading`),j.hidden=!0,Le.hidden=!1};if(!navigator.gpu){a();return}let o=await navigator.gpu.requestAdapter({powerPreference:`high-performance`});if(!o){a();return}let s=await o.requestDevice(),c=A.getContext(`webgpu`);if(!c){a();return}let l=navigator.gpu.getPreferredCanvasFormat(),u=[1,1.5,2],d=window.devicePixelRatio||1,f=d>=1.75?2:d>=1.25?1.5:1,p=Math.min(2,f),m=null,h=null,g=null,_=s.createTexture({size:[de,fe],format:`rgba8unorm`,usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING}).createView(),v=s.createSampler({magFilter:`linear`,minFilter:`linear`}),ee=s.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.FRAGMENT,sampler:{type:`filtering`}},{binding:1,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:`float`}},{binding:2,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:`float`}},{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:`float`}},{binding:4,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:`float`}}]}),y=s.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.FRAGMENT,sampler:{type:`filtering`}},{binding:1,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:`float`}}]}),b=s.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:`float`}},{binding:1,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:`float`}}]}),x=null,S=null,C=null,w=null,T=null,te=null,ne=null,_e=null,ve=null,ct=null,mt=null,ht=null,gt=null,_t=null,vt=null,yt=null,bt=null,xt=null,St=null,Ct=null,wt=null,Tt=null,Et=null,Dt=Array.from(document.querySelectorAll(`.dpr-btn[data-dpr]`));function Ot(){p=Math.min(2,f);let e=Math.max(1,Math.floor(window.innerWidth*p)),t=Math.max(1,Math.floor(window.innerHeight*p));if(A.width===e&&A.height===t&&h&&ne&&_e)return;A.width=e,A.height=t,c.configure({device:s,format:l,alphaMode:`opaque`}),h?.destroy(),h=s.createTexture({size:[e,t],format:`depth32float`,usage:GPUTextureUsage.RENDER_ATTACHMENT}),g=h.createView();let n=GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING,r=Math.max(1,Math.ceil(e*.5)),i=Math.max(1,Math.ceil(t*.5));x?.destroy(),C?.destroy(),T?.destroy(),x=s.createTexture({size:[r,i],format:`rgba16float`,usage:n}),C=s.createTexture({size:[r,i],format:`rgba16float`,usage:n}),T=s.createTexture({size:[r,i],format:`rgba16float`,usage:n}),S=x.createView(),w=C.createView(),te=T.createView(),ne=s.createBindGroup({layout:ee,entries:[{binding:0,resource:v},{binding:1,resource:_},{binding:2,resource:S},{binding:3,resource:w},{binding:4,resource:te}]}),_e?.destroy(),ct?.destroy(),ht?.destroy(),_t?.destroy(),yt?.destroy(),_e=s.createTexture({size:[e,t],format:`rgba16float`,usage:n}),ve=_e.createView();let a=Math.max(1,Math.ceil(e*.25)),o=Math.max(1,Math.ceil(t*.25)),u=Math.max(1,Math.ceil(a*.5)),d=Math.max(1,Math.ceil(o*.5));ct=s.createTexture({size:[a,o],format:`rgba16float`,usage:n}),ht=s.createTexture({size:[a,o],format:`rgba16float`,usage:n}),_t=s.createTexture({size:[u,d],format:`rgba16float`,usage:n}),yt=s.createTexture({size:[u,d],format:`rgba16float`,usage:n}),mt=ct.createView(),gt=ht.createView(),vt=_t.createView(),bt=yt.createView();let m=e=>s.createBindGroup({layout:y,entries:[{binding:0,resource:v},{binding:1,resource:e}]});xt=m(ve),St=m(mt),Ct=m(gt),wt=m(vt),Tt=m(bt),Et=s.createBindGroup({layout:b,entries:[{binding:0,resource:mt},{binding:1,resource:vt}]})}Ot(),window.addEventListener(`resize`,Ot);function kt(){for(let e of Dt){let t=Number(e.dataset.dpr)===f;e.classList.toggle(`active`,t),e.setAttribute(`aria-pressed`,String(t))}}kt();function At(e,t=!1){f=e>=1.75?2:e>=1.25?1.5:1,kt(),Ot(),t&&(Re.textContent=`DPR · ${f}×`,m!==null&&window.clearTimeout(m),m=window.setTimeout(()=>{m=null,Re.textContent=O[R].label},1100))}function jt(e){Ye.hidden=!e,Je.classList.toggle(`open`,e),Je.setAttribute(`aria-expanded`,String(e))}Je.addEventListener(`click`,e=>{e.stopPropagation(),jt(Ye.hidden)}),Ye.addEventListener(`click`,e=>e.stopPropagation());for(let e of Dt)e.addEventListener(`click`,()=>{At(Number(e.dataset.dpr))});window.addEventListener(`pointerdown`,e=>{Ye.hidden||Ye.contains(e.target)||Je.contains(e.target)||jt(!1)});let Mt=se*16,Nt=se*4,Pt=65536,Ft=ue*16,It=he*16,Lt=s.createBuffer({size:Mt,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),Rt=s.createBuffer({size:Mt,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),zt=s.createBuffer({size:Mt,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),Bt=s.createBuffer({size:Mt,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),Vt=s.createBuffer({size:Ft,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),Ht=s.createBuffer({size:Ft,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),Ut=s.createBuffer({size:It,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),Wt=s.createBuffer({size:It,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),Gt=s.createBuffer({size:ge*16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),Kt=s.createBuffer({size:ge*16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),qt=s.createBuffer({size:2048,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});s.queue.writeBuffer(qt,0,ut.buffer);let Jt=s.createBuffer({size:Nt,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),Yt=s.createBuffer({size:Nt,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),Xt=s.createBuffer({size:Nt,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),Zt=s.createBuffer({size:Pt,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),Qt=s.createBuffer({size:Pt,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),$t=s.createBuffer({size:1280,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),en=s.createBuffer({size:be*32,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),tn=s.createBuffer({size:16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),nn=s.createBuffer({size:96,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),rn=s.createBuffer({size:208,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),an=s.createBuffer({size:112,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),on=s.createShaderModule({code:`${e}\n${t}`}),sn=s.createShaderModule({code:`${e}\n${n}`}),cn=s.createShaderModule({code:`${e}\n${r}`}),ln=s.createShaderModule({code:i}),un=s.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,buffer:{type:`uniform`}},{binding:1,visibility:GPUShaderStage.FRAGMENT,buffer:{type:`read-only-storage`}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:`read-only-storage`}},{binding:3,visibility:GPUShaderStage.FRAGMENT,buffer:{type:`read-only-storage`}},{binding:4,visibility:GPUShaderStage.FRAGMENT,buffer:{type:`read-only-storage`}},{binding:5,visibility:GPUShaderStage.FRAGMENT,buffer:{type:`read-only-storage`}},{binding:6,visibility:GPUShaderStage.FRAGMENT,buffer:{type:`read-only-storage`}},{binding:7,visibility:GPUShaderStage.FRAGMENT,buffer:{type:`uniform`}}]}),dn=s.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.VERTEX,buffer:{type:`uniform`}},{binding:1,visibility:GPUShaderStage.VERTEX,buffer:{type:`read-only-storage`}}]}),fn=e=>{Ie&&(Ie.textContent=e)};fn(`20%`),await dt();let[pn,mn,hn,gn,_n,vn,yn,bn,xn,Sn,Cn,wn]=await Promise.all([s.createComputePipelineAsync({layout:`auto`,compute:{module:on,entryPoint:`step_velocity`}}),s.createComputePipelineAsync({layout:`auto`,compute:{module:on,entryPoint:`compute_divergence`}}),s.createComputePipelineAsync({layout:`auto`,compute:{module:on,entryPoint:`jacobi_pressure`}}),s.createComputePipelineAsync({layout:`auto`,compute:{module:on,entryPoint:`project_velocity`}}),s.createComputePipelineAsync({layout:`auto`,compute:{module:on,entryPoint:`advect_dye`}}),s.createComputePipelineAsync({layout:`auto`,compute:{module:on,entryPoint:`advect_surf_dye`}}),s.createComputePipelineAsync({layout:`auto`,compute:{module:on,entryPoint:`step_waves`}}),s.createComputePipelineAsync({layout:`auto`,compute:{module:on,entryPoint:`bake_caustics`}}),s.createComputePipelineAsync({layout:`auto`,compute:{module:on,entryPoint:`step_puddle`}}),s.createComputePipelineAsync({layout:`auto`,compute:{module:on,entryPoint:`step_drain_tube`}}),s.createComputePipelineAsync({layout:`auto`,compute:{module:on,entryPoint:`spawn_particles`}}),s.createComputePipelineAsync({layout:`auto`,compute:{module:on,entryPoint:`update_particles`}})]);fn(`55%`),await dt();let Tn=s.createPipelineLayout({bindGroupLayouts:[y]}),En=e=>s.createRenderPipelineAsync({layout:Tn,vertex:{module:ln,entryPoint:`vs_post`},fragment:{module:ln,entryPoint:e,targets:[{format:`rgba16float`}]},primitive:{topology:`triangle-list`}}),[Dn,On,kn,An,jn,Mn,Nn,Pn]=await Promise.all([s.createRenderPipelineAsync({layout:s.createPipelineLayout({bindGroupLayouts:[un]}),vertex:{module:sn,entryPoint:`vs_main`},fragment:{module:sn,entryPoint:`vol_fs`,targets:[{format:`rgba16float`},{format:`rgba16float`},{format:`rgba16float`}]},primitive:{topology:`triangle-list`}}),s.createRenderPipelineAsync({layout:s.createPipelineLayout({bindGroupLayouts:[un,ee]}),vertex:{module:sn,entryPoint:`vs_main`},fragment:{module:sn,entryPoint:`fs_main`,targets:[{format:`rgba16float`}]},primitive:{topology:`triangle-list`},depthStencil:{format:`depth32float`,depthWriteEnabled:!0,depthCompare:`always`}}),s.createRenderPipelineAsync({layout:s.createPipelineLayout({bindGroupLayouts:[dn]}),vertex:{module:cn,entryPoint:`vs_particle`},fragment:{module:cn,entryPoint:`fs_particle`,targets:[{format:`rgba16float`,blend:{color:{srcFactor:`src-alpha`,dstFactor:`one-minus-src-alpha`,operation:`add`},alpha:{srcFactor:`one`,dstFactor:`one-minus-src-alpha`,operation:`add`}}}]},primitive:{topology:`triangle-list`},depthStencil:{format:`depth32float`,depthWriteEnabled:!1,depthCompare:`less`}}),En(`fs_bloom_extract`),En(`fs_downsample`),En(`fs_blur_h`),En(`fs_blur_v`),s.createRenderPipelineAsync({layout:s.createPipelineLayout({bindGroupLayouts:[y,b]}),vertex:{module:ln,entryPoint:`vs_post`},fragment:{module:ln,entryPoint:`fs_composite`,targets:[{format:l}]},primitive:{topology:`triangle-list`}})]);fn(`95%`);let Fn=[0,1].map(e=>s.createBindGroup({layout:pn.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:nn}},{binding:1,resource:{buffer:e?Rt:Lt}},{binding:2,resource:{buffer:e?Lt:Rt}},{binding:10,resource:{buffer:$t}}]})),In=[0,1].map(e=>s.createBindGroup({layout:mn.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:nn}},{binding:1,resource:{buffer:e?Rt:Lt}},{binding:5,resource:{buffer:Jt}}]})),Ln=[0,1,2,3].map(e=>{let t=e&1,n=e>>1&1;return s.createBindGroup({layout:hn.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:nn}},{binding:1,resource:{buffer:t?Rt:Lt}},{binding:5,resource:{buffer:Jt}},{binding:6,resource:{buffer:n?Xt:Yt}},{binding:7,resource:{buffer:n?Yt:Xt}}]})}),Rn=[0,1,2,3].map(e=>{let t=e&1,n=e>>1&1;return s.createBindGroup({layout:gn.getBindGroupLayout(0),entries:[{binding:1,resource:{buffer:t?Rt:Lt}},{binding:2,resource:{buffer:t?Lt:Rt}},{binding:6,resource:{buffer:n?Xt:Yt}}]})}),zn=[0,1,2,3].map(e=>{let t=e&1,n=e>>1&1;return s.createBindGroup({layout:_n.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:nn}},{binding:1,resource:{buffer:t?Rt:Lt}},{binding:3,resource:{buffer:n?Bt:zt}},{binding:4,resource:{buffer:n?zt:Bt}},{binding:10,resource:{buffer:$t}}]})}),Bn=[0,1,2,3].map(e=>{let t=e&1,n=e>>1&1;return s.createBindGroup({layout:vn.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:nn}},{binding:1,resource:{buffer:t?Rt:Lt}},{binding:10,resource:{buffer:$t}},{binding:13,resource:{buffer:n?Ht:Vt}},{binding:14,resource:{buffer:n?Vt:Ht}}]})}),Vn=[0,1].map(e=>s.createBindGroup({layout:yn.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:nn}},{binding:8,resource:{buffer:e?Qt:Zt}},{binding:9,resource:{buffer:e?Zt:Qt}},{binding:10,resource:{buffer:$t}}]})),Hn=[0,1,2,3].map(e=>{let t=e&1,n=e>>1&1;return s.createBindGroup({layout:bn.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:nn}},{binding:8,resource:{buffer:t?Qt:Zt}},{binding:13,resource:{buffer:n?Ht:Vt}},{binding:19,resource:_}]})}),Un=Array.from({length:16},(e,t)=>{let n=t&1,r=t>>1&1,i=t>>2&1,a=t>>3&1;return s.createBindGroup({layout:xn.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:nn}},{binding:3,resource:{buffer:a?Bt:zt}},{binding:8,resource:{buffer:i?Qt:Zt}},{binding:10,resource:{buffer:$t}},{binding:13,resource:{buffer:r?Ht:Vt}},{binding:15,resource:{buffer:n?Wt:Ut}},{binding:16,resource:{buffer:n?Ut:Wt}}]})}),Wn=Array.from({length:8},(e,t)=>{let n=t&1,r=t>>1&1,i=t>>2&1;return s.createBindGroup({layout:Sn.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:nn}},{binding:3,resource:{buffer:r?Bt:zt}},{binding:13,resource:{buffer:i?Ht:Vt}},{binding:17,resource:{buffer:n?Kt:Gt}},{binding:18,resource:{buffer:n?Gt:Kt}}]})}),Gn=s.createBindGroup({layout:Cn.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:nn}},{binding:10,resource:{buffer:$t}},{binding:11,resource:{buffer:en}},{binding:12,resource:{buffer:tn}}]}),Kn=[0,1].map(e=>s.createBindGroup({layout:wn.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:nn}},{binding:1,resource:{buffer:e?Rt:Lt}},{binding:11,resource:{buffer:en}}]})),qn=Array.from({length:32},(e,t)=>s.createBindGroup({layout:un,entries:[{binding:0,resource:{buffer:rn}},{binding:1,resource:{buffer:t&1?Bt:zt}},{binding:2,resource:{buffer:t&2?Qt:Zt}},{binding:3,resource:{buffer:$t}},{binding:4,resource:{buffer:t&4?Ht:Vt}},{binding:5,resource:{buffer:t&8?Wt:Ut}},{binding:6,resource:{buffer:t&16?Kt:Gt}},{binding:7,resource:{buffer:qt}}]})),Jn=s.createBindGroup({layout:dn,entries:[{binding:0,resource:{buffer:an}},{binding:1,resource:{buffer:en}}]}),Yn=0,Xn=0,Zn=0,Qn=0,$n=0,er=0,tr=0,nr=0,P=Oe,F=Oe,rr=!1,I=0,ir=!1,L=0,R=0,ar=!1,or=!1,z=[],sr=0;try{let e=Number(localStorage.getItem(E));Number.isFinite(e)&&e>0&&(sr=e)}catch{}let cr=-1,lr=sr;function ur(){let e=Math.floor(sr);if(e!==cr){cr=e;let t=e>1e3?`wasted`:`used`;$e.textContent=`${e.toLocaleString(`en-US`)} L ${t}`}}function dr(){if(!(Math.abs(sr-lr)<.05)){lr=sr;try{localStorage.setItem(E,sr.toFixed(1))}catch{}}}ur(),window.addEventListener(`beforeunload`,dr),document.addEventListener(`visibilitychange`,()=>{document.visibilityState===`hidden`&&dr()});let fr=k.has(`clean`)||k.has(`party`)||k.has(`demo`)||k.has(`drain`)||k.has(`overflow`)||k.has(`foam`)||k.has(`carve`)||k.has(`fill`),pr=fr&&!k.has(`tips`),mr=fr&&!k.has(`tips`);pr&&M.classList.add(`dismissed`),mr&&Ge.classList.add(`dismissed`);let B=[.32,.2,.1],V=[0,0,0],hr=-.68,gr=0,_r=0,vr=0,yr=0,br=1.2,xr=0,Sr=0,Cr=0,wr=0,Tr=1,Er=0,H=null,Dr=[{id:`perspective`,label:`Perspective`,yaw:.46,pitch:.43,dist:5.95},{id:`side`,label:`Side`,yaw:0,pitch:.11,dist:5.15},{id:`top`,label:`Top`,yaw:0,pitch:1.47,dist:5.2}],Or=0,kr=[.04,.28,0],Ar=Dr[0].yaw,jr=Dr[0].pitch,Mr=Dr[0].dist,Nr=Ar,Pr=jr,Fr=Mr;function Ir(e,t=!1){Or=(e%Dr.length+Dr.length)%Dr.length;let n=Dr[Or],r=n.yaw-Nr;for(;r>Math.PI;)r-=Math.PI*2;for(;r<-Math.PI;)r+=Math.PI*2;Nr+=r,Pr=n.pitch,Fr=n.dist,t&&(Ar=Nr,jr=Pr,Mr=Fr),Ze.dataset.view=n.id,Ze.title=`Switch camera view: ${n.label} (V)`,Ze.setAttribute(`aria-label`,`Switch camera view: ${n.label}`)}let U=`none`,Lr=!1,Rr=-1,zr=0,Br=0,Vr=0,Hr=0,Ur=!1,W=[0,.4,0],G=[0,0,0],Wr=!1,Gr=null,Kr=[0,.84,0],qr=[0,0,0],Jr=!1,Yr=0,Xr=0,Zr=!1,Qr=0,K=[0,.86,0],$r=[0,.86,0],ei=Ne(),ti=new Map,ni=0,ri=0,ii=0,q=new Float32Array(24),J=new Float32Array(52),Y=new Float32Array(28),X=new Float32Array(320),ai=new Float32Array(16);function oi(){let e=A.width/Math.max(1,A.height);return e>=.92?1:Math.min(1.66,(.92/Math.max(.38,e))**.78)}function si(){let e=Math.cos(jr),t=Mr*oi(),n=[kr[0]+Math.sin(Ar)*e*t,kr[1]+Math.sin(jr)*t,kr[2]+Math.cos(Ar)*e*t],r=rt(et(kr,n)),i=rt(nt(r,[0,1,0]));return{camPos:n,camFwd:r,camRight:i,camUp:nt(i,r)}}function ci(e,t){let n=A.getBoundingClientRect(),r=(e-n.left)/n.width*2-1,i=1-(t-n.top)/n.height*2,a=Math.tan(34*Math.PI/360),o=A.width/Math.max(1,A.height),{camPos:s,camFwd:c,camRight:l,camUp:u}=si();return{ro:s,rd:rt([c[0]+l[0]*(r*o*a)+u[0]*(i*a),c[1]+l[1]*(r*o*a)+u[1]*(i*a),c[2]+l[2]*(r*o*a)+u[2]*(i*a)])}}function li(){pr||(pr=!0,M.classList.add(`dismissed`))}function ui(){mr||(mr=!0,Ge.classList.add(`dismissed`))}function di(e){ir=e&&P>.08000000000000002,Ue.classList.toggle(`active`,ir),ir&&ui()}function fi(e){rr=e,We.classList.toggle(`active`,rr),rr&&li()}function pi(e,t,n,r,i,a,o,s){let c=et(e,t),l=tt(c,n);if(l<=.1)return null;let u=tt(c,r)/(l*o*a),d=tt(c,i)/(l*a);return u<-1.1||u>1.1||d<-1.1||d>1.1?null:[s.left+(u*.5+.5)*s.width,s.top+(.5-d*.5)*s.height]}function mi(e,t){let{ro:n,rd:r}=ci(e,t),i=I*Math.PI*.5,a=[[D,.135],[[D[0]+Math.cos(i)*.095,D[1]-Math.sin(i)*.095,D[2]+.088],.12]];for(let[e,t]of a){let i=et(e,n),a=tt(i,r);if(a<=0||a>26)continue;let o=i[0]-r[0]*a,s=i[1]-r[1]*a,c=i[2]-r[2]*a;if(Math.hypot(o,s,c)<t)return!0}return!1}function hi(){return[-1.092,.571-L*.1,.174]}function gi(e,t){let{ro:n,rd:r}=ci(e,t),i=hi(),a=Me[0]-.055*L,o=.083+.095*L,s=Me[2]+.018*L,c=[-.92+.045*L,.255+.19*L,.108-.013*L],l=[-1.008,.692,.145],u=[[i,.095],[[-1.088,.675,.172],.085],[[-1.049,.728,.159],.085],[l,.075]];for(let e=1;e<=4;e++){let t=e/5,n=1-t;u.push([[n*n*a+2*n*t*c[0]+t*t*l[0],n*n*o+2*n*t*c[1]+t*t*l[1],n*n*s+2*n*t*c[2]+t*t*l[2]],.068])}for(let[e,t]of u){let i=et(e,n),a=tt(i,r);if(a<=0||a>26)continue;let o=i[0]-r[0]*a,s=i[1]-r[1]*a,c=i[2]-r[2]*a;if(Math.hypot(o,s,c)<t)return!0}return!1}function _i(e,t){if(gi(e,t))return!0;let{ro:n,rd:r}=ci(e,t),i=et([Me[0]-.055*L,.076+L*.095,Me[2]+.018*L],n),a=tt(i,r);if(a<=0||a>26)return!1;let o=i[0]-r[0]*a,s=i[1]-r[1]*a,c=i[2]-r[2]*a;return Math.hypot(o,s,c)<.11}function vi(e,t){let{ro:n,rd:r}=ci(e,t),i=et([B[0],B[1]+.03,B[2]],n),a=tt(i,r);if(a<=0||a>26)return!1;let o=i[0]-r[0]*a,s=i[1]-r[1]*a,c=i[2]-r[2]*a;return Math.hypot(o,s,c)<.095}function yi(e,t){let{ro:n,rd:r}=ci(e,t),i=null,a=1e9;for(let e=0;e<z.length;e++){let t=z[e];if(!t.onFloor||t.radius<=.005)continue;let o=et(t.pos,n),s=tt(o,r);if(s<=0||s>a)continue;let c=o[0]-r[0]*s,l=o[1]-r[1]*s,u=o[2]-r[2]*s,d=Math.max(.115,t.radius*1.65);Math.hypot(c,l,u)<d&&(a=s,i=t)}return i}function bi(e,t,n){let{ro:r,rd:i}=ci(e,t);if(i[1]>=-.025)return null;let a=(n-r[1])/i[1];return a<=0||a>26?null:[r[0]+i[0]*a,n,r[2]+i[2]*a]}function xi(e,t){let{ro:n,rd:r}=ci(e,t),i=Math.max(.2,F),a=!1,o=0,s=0;if(Math.abs(r[1])>.015){let e=(i-n[1])/r[1];e>0&&e<26&&(o=n[0]+r[0]*e,s=n[2]+r[2]*e,it(o,s,xe,.5630000000000001)<0&&(a=!0))}let c=a,l=[o,i,s];if(!c){let e=.05,t=26,a=[-1.18,0,-.62],o=[1.18,.75,.62],s=!0;for(let i=0;i<3;i++)if(Math.abs(r[i])<1e-6){if(n[i]<a[i]||n[i]>o[i]){s=!1;break}}else{let c=(a[i]-n[i])/r[i],l=(o[i]-n[i])/r[i];if(c>l){let e=c;c=l,l=e}if(e=Math.max(e,c),t=Math.min(t,l),e>t){s=!1;break}}if(s){let a=e;for(let e=0;e<28&&!(a>t);e++){let e=n[0]+r[0]*a,t=n[1]+r[1]*a,o=n[2]+r[2]*a,s=at(e,t,o);if(s<.015){c=!0,l=[e,i,o];break}a+=Math.max(s*.85,.012)}}}let[u,d]=ot(a?o:l[0],a?s:l[2],.03);return{inBath:c,waterPos:[u,i,d]}}function Si(e,t){let{ro:n,rd:r}=ci(e,t),i=Math.max(.18,F);if(r[1]<-.025){let e=(i-n[1])/r[1];if(e>0&&e<26){let[t,a]=ot(n[0]+r[0]*e,n[2]+r[2]*e,.03);return[t,i,a]}}return[W[0],i,W[2]]}function Z(e,t,n,r,i){let a=O[e%O.length];a.fizzRate<0&&(ar=!0);let[o,s]=ot(t===void 0?(Math.random()-.5)*1.15:t,n===void 0?(Math.random()-.5)*.54:n,a.radius+.04);z.length>=15&&z.shift(),z.push({pos:[o,r===void 0?Math.max(F+.34,.86):r,s],vel:[r===void 0?(Math.random()-.5)*.25:0,-.35,r===void 0?(Math.random()-.5)*.25:0],radius:a.radius,initRadius:a.radius,recipe:a,spin:Math.random(),spinVel:(Math.random()>.5?1:-1)*(.35+Math.random()*.45),quat:i?[...i]:Ne(),angVel:[(Math.random()-.5)*2.2,(Math.random()-.5)*2.8,(Math.random()-.5)*2.2],splashed:!1,wanderAngle:Math.random()*Math.PI*2,onFloor:!1})}function Ci(){ar=!1;let e=s.createCommandEncoder();e.clearBuffer(Lt),e.clearBuffer(Rt),e.clearBuffer(zt),e.clearBuffer(Bt),e.clearBuffer(Vt),e.clearBuffer(Ht),e.clearBuffer(Jt),e.clearBuffer(Yt),e.clearBuffer(Xt),e.clearBuffer(Zt),e.clearBuffer(Qt),s.queue.submit([e.finish()])}function wi(){z.length=0,ar=!1,or=!1,P=.56,F=.56,di(!1),fi(!1),xr=0,Sr=0,Cr=0,Gr=null,U===`carry`&&(U=`none`),B[0]=.32,B[1]=.5,B[2]=.1,V[0]=0,V[1]=0,V[2]=0,hr=-.68,gr=0,yr=0;let e=s.createCommandEncoder();e.clearBuffer(Lt),e.clearBuffer(Rt),e.clearBuffer(zt),e.clearBuffer(Bt),e.clearBuffer(Vt),e.clearBuffer(Ht),e.clearBuffer(Ut),e.clearBuffer(Wt),e.clearBuffer(Gt),e.clearBuffer(Kt),e.clearBuffer(Jt),e.clearBuffer(Yt),e.clearBuffer(Xt),e.clearBuffer(Zt),e.clearBuffer(Qt),e.clearBuffer(en),s.queue.submit([e.finish()])}let Ti=Array.from(document.querySelectorAll(`.bomb-btn[data-bomb]`)),Q=O.length,$=0,Ei=0;function Di(e){return e<=420?3:e<=540?4:e<=680?5:O.length}function Oi(){let e=O.length,t=Math.max(0,e-Q);$=Math.max(0,Math.min(t,$));let n=Q<e;ze.classList.toggle(`is-paginated`,n),ze.style.setProperty(`--bomb-visible`,String(Q)),ze.style.setProperty(`--bomb-offset`,String($)),Ve.disabled=!n||$<=0,He.disabled=!n||$>=t;for(let e=0;e<Ti.length;e++){let t=!n||e>=$&&e<$+Q;Ti[e].classList.toggle(`is-offscreen`,!t)}}function ki(e){let t=O.length;if(Q>=t)$=0,Oi();else{if(e<$||e>=$+Q){let n=Math.max(0,t-Q);$=Math.max(0,Math.min(n,Math.floor(e/Q)*Q))}Oi()}}function Ai(e){let t=O.length,n=Math.max(0,t-Q);n<=0||($=Math.max(0,Math.min(n,$+e*Q)),Oi())}function ji(){let e=Di(window.innerWidth),t=e!==Q;Q=e,t?ki(R):Oi()}Ve.addEventListener(`click`,e=>{e.stopPropagation(),Ai(-1)}),He.addEventListener(`click`,e=>{e.stopPropagation(),Ai(1)});let Mi=null;Be.addEventListener(`pointerdown`,e=>{!e.isPrimary||Q>=O.length||(Mi={id:e.pointerId,startX:e.clientX,startY:e.clientY,handled:!1})}),Be.addEventListener(`pointermove`,e=>{if(!Mi||e.pointerId!==Mi.id||Mi.handled)return;let t=e.clientX-Mi.startX,n=e.clientY-Mi.startY;Math.abs(t)>=24&&Math.abs(t)>Math.abs(n)*1.2&&(Mi.handled=!0,Ei=performance.now()+320,Ai(t<0?1:-1))});let Ni=e=>{Mi&&e.pointerId===Mi.id&&(Mi=null)};Be.addEventListener(`pointerup`,Ni),Be.addEventListener(`pointercancel`,Ni),ji(),window.addEventListener(`resize`,ji);function Pi(e){let t=O[e];Xe.style.setProperty(`--drop-bg`,t.dropBg),Xe.style.setProperty(`--drop-ink`,t.dropInk),Xe.style.setProperty(`--drop-shadow`,t.dropInk===`#ffffff`?`drop-shadow(0 1px 1.5px rgba(0, 0, 0, 0.28))`:`none`)}function Fi(e){R=Math.max(0,Math.min(O.length-1,e)),Re.textContent=O[R].label,Ti.forEach(e=>{e.classList.toggle(`active`,Number(e.dataset.bomb)===R)}),Pi(R),ki(R)}Pi(R),Ti.forEach(e=>{e.addEventListener(`click`,t=>{if(performance.now()<Ei){t.preventDefault();return}N.unlock();let n=Number(e.dataset.bomb);n===R?Z(n):Fi(n)})}),Xe.addEventListener(`click`,()=>{N.unlock(),Z(R)}),Ue.addEventListener(`click`,()=>{N.unlock(),di(!ir),N.triggerSplash(.32)}),We.addEventListener(`click`,()=>{N.unlock(),fi(!rr)}),M.addEventListener(`click`,()=>{N.unlock(),fi(!0),N.triggerSplash(.18)}),Ge.addEventListener(`click`,()=>{N.unlock(),di(!0),N.triggerSplash(.32)}),setTimeout(()=>{pr||M.classList.add(`visible`),mr||Ge.classList.add(`visible`)},450),Ke.addEventListener(`click`,()=>{N.unlock(),N.setMuted(!N.isMuted),Ke.classList.toggle(`muted`,N.isMuted)}),qe.addEventListener(`click`,()=>{N.unlock(),wi()}),Ze.addEventListener(`click`,()=>{N.unlock(),Ir(Or+1)}),A.addEventListener(`contextmenu`,e=>e.preventDefault()),A.addEventListener(`pointerdown`,e=>{if(N.unlock(),A.setPointerCapture(e.pointerId),ti.set(e.pointerId,{x:e.clientX,y:e.clientY}),ti.size===2){let e=Array.from(ti.values()),t=(e[0].x+e[1].x)*.5,n=(e[0].y+e[1].y)*.5;U=`orbit`,Wr=!1,ni=Math.hypot(e[1].x-e[0].x,e[1].y-e[0].y),ri=t,ii=n,A.className=`orbiting`;return}if(Rr=e.pointerId,zr=Vr=e.clientX,Br=Hr=e.clientY,Yr=e.clientX,Xr=e.clientY,Ur=!1,mi(e.clientX,e.clientY)){U=`tap`,A.className=`over-bath`;return}if(gi(e.clientX,e.clientY)){U=`drain`,Lr=!1,A.className=`over-bath`;return}let t=yi(e.clientX,e.clientY);if(t){U=`carry`,Gr=t,qr=[0,0,0];let n=.86,r=bi(e.clientX,e.clientY,n);Kr=r?[Math.max(-2.1,Math.min(2.1,r[0])),n,Math.max(-1.45,Math.min(1.45,r[2]))]:[t.pos[0],n,t.pos[2]],A.className=`orbiting`;return}let n=xi(e.clientX,e.clientY);n.inBath||_i(e.clientX,e.clientY)||vi(e.clientX,e.clientY)?(U=`tub`,W=[...n.waterPos],G=[0,0,0],Wr=!1,A.className=`over-bath`):(U=`orbit`,A.className=`orbiting`)}),A.addEventListener(`pointerleave`,()=>{Jr=!1}),A.addEventListener(`pointermove`,e=>{if(e.pointerType!==`touch`&&(Jr=!0,Yr=e.clientX,Xr=e.clientY),ti.has(e.pointerId)&&ti.set(e.pointerId,{x:e.clientX,y:e.clientY}),ti.size===2){let e=Array.from(ti.values()),t=Math.hypot(e[1].x-e[0].x,e[1].y-e[0].y),n=(e[0].x+e[1].x)*.5,r=(e[0].y+e[1].y)*.5;Nr-=(n-ri)*.007,Pr=Math.max(.08,Math.min(1.49,Pr+(r-ii)*.007)),ni>10&&(Fr=Math.max(2.2,Math.min(8.5,ni/Math.max(10,t)*Fr))),ni=t,ri=n,ii=r}else if(U===`none`){if(mi(e.clientX,e.clientY)||gi(e.clientX,e.clientY)){A.className=`over-bath`;return}if(yi(e.clientX,e.clientY)!==null)A.className=``;else{let t=xi(e.clientX,e.clientY);A.classList.toggle(`over-bath`,t.inBath)}}else if(e.pointerId===Rr){if(Math.hypot(e.clientX-zr,e.clientY-Br)>7&&(Ur=!0),U===`carry`&&Gr){let t=.86,n=bi(e.clientX,e.clientY,t);if(n){let e=Math.max(-2.1,Math.min(2.1,n[0])),r=Math.max(-1.45,Math.min(1.45,n[2]));qr=[Math.max(-2.8,Math.min(2.8,(e-Kr[0])*18)),0,Math.max(-2.8,Math.min(2.8,(r-Kr[2])*18))],Kr=[e,t,r]}}else if(U===`drain`){let t=e.clientY-Br;if(!Lr&&Math.abs(t)>16){Lr=!0;let e=t>0||!ir;e!==ir&&(di(e),N.triggerSplash(.32))}}else if(U===`orbit`){let t=e.clientX-Vr,n=e.clientY-Hr;Nr-=t*.0065,Pr=Math.max(.08,Math.min(1.49,Pr+n*.0065)),Vr=e.clientX,Hr=e.clientY}else if(U===`tub`&&Ur){A.className=`swirling`;let[t,,n]=Si(e.clientX,e.clientY),r=(t-W[0])*30,i=(n-W[2])*30;G=[Math.max(-3.6,Math.min(3.6,r)),-.2,Math.max(-3.6,Math.min(3.6,i))],W=[t,Math.max(.12,F-.06),n],Wr=!0}}});function Ii(e){if(ti.delete(e.pointerId),e.pointerType===`touch`&&(Jr=!1),e.pointerId===Rr){if(U===`tap`)Ur||(fi(!rr),N.triggerSplash(.18));else if(U===`drain`)Lr||(di(!ir),N.triggerSplash(.32));else if(U===`carry`&&Gr){let e=Gr;if(Gr=null,Ur)e.onFloor=!(it(e.pos[0],e.pos[2],xe,.46499999999999997)<0),e.splashed=!1,e.vel[0]=qr[0]*.45,e.vel[1]=-.35,e.vel[2]=qr[2]*.45;else{let[t,n]=ot((Math.random()-.5)*.8,(Math.random()-.5)*.36,e.radius+.06),r=.42;e.onFloor=!1,e.splashed=!1,e.pos[1]=Math.max(e.pos[1],e.radius+.02),e.vel[0]=(t-e.pos[0])/r,e.vel[2]=(n-e.pos[2])/r,e.vel[1]=(F+.12-e.pos[1]+1.8*r*r)/r+.9}}else if(U===`tub`&&!Ur){if(vi(e.clientX,e.clientY))N.triggerSqueak(),yr=.45,V[1]-=.18,gr+=(Math.random()>.5?1:-1)*.45,H={pos:[B[0],F,B[2]],rad:.055};else if(_i(e.clientX,e.clientY))di(!ir),N.triggerSplash(.32);else if(Zr&&Qr>.35){Z(R,K[0],K[2],K[1],ei),Qr=0;let e=Ne();ei[0]=e[0],ei[1]=e[1],ei[2]=e[2],ei[3]=e[3]}else{let t=xi(e.clientX,e.clientY);t.inBath&&Z(R,t.waterPos[0],t.waterPos[2])}}U=`none`,Wr=!1,G=[0,0,0],Rr=-1;let t=yi(e.clientX,e.clientY)!==null,n=xi(e.clientX,e.clientY);A.className=!t&&n.inBath?`over-bath`:``}}A.addEventListener(`pointerup`,Ii),A.addEventListener(`pointercancel`,Ii),A.addEventListener(`wheel`,e=>{e.preventDefault(),Fr=Math.max(2.2,Math.min(8.5,Fr*(1+e.deltaY*.001)))},{passive:!1});let Li=k.has(`drawing`),Ri=0,zi=0,Bi=!1,Vi=!0,Hi=k.has(`loading`);function Ui(e){Li=e,document.body.classList.toggle(`drawing`,e),Bi&&!Vi&&(Ri=+!e,j.hidden=!e,j.style.opacity=e?`1`:`0`)}Li&&document.body.classList.add(`drawing`),window.addEventListener(`keydown`,e=>{if(e.key>=`1`&&e.key<=`7`){N.unlock();let t=Number(e.key)-1;Fi(t),Z(t)}else if(e.key===` `)e.preventDefault(),N.unlock(),Z(R);else if(e.key===`Escape`&&!Ye.hidden)jt(!1);else if(e.key===`=`){let e=u.indexOf(f);At(u[(e+1)%u.length],!0)}else e.key===`w`||e.key===`W`?Ui(!Li):e.key===`d`||e.key===`D`?(N.unlock(),di(!ir),N.triggerSplash(.32)):e.key===`f`||e.key===`F`?(N.unlock(),fi(!rr)):e.key===`v`||e.key===`V`?(N.unlock(),Ir(Or+1)):e.key===`r`||e.key===`R`?(N.unlock(),wi()):e.key===`m`||e.key===`M`?(N.unlock(),N.setMuted(!N.isMuted),Ke.classList.toggle(`muted`,N.isMuted)):e.key===`ArrowLeft`?Nr+=.32:e.key===`ArrowRight`?Nr-=.32:e.key===`ArrowUp`?Pr=Math.min(1.49,Pr+.18):e.key===`ArrowDown`&&(Pr=Math.max(.08,Pr-.18))}),window.bath={toss:(e=0,t,n)=>Z(e,t,n),setDrain:e=>di(e),setFill:e=>fi(e),setDpr:e=>At(e),setDrawing:e=>Ui(e),setView:(e,t=!1)=>Ir(e,t),setCamera:(e,t,n)=>{Ar=Nr=e,jr=Pr=t,Mr=Fr=n},slosh:(e=.2,t=1,n=1.8)=>{let r=Math.hypot(e,t)||1;wr=e/r,Tr=t/r,Sr=Math.min(2.5,Sr+n)},fresh:()=>wi()},k.has(`fill`)&&fi(!0),(k.has(`party`)||k.has(`demo`))&&(P=De,F=De,B[1]=.5449999999999999,Z(0,-.22,.08),setTimeout(()=>Z(1,.25,-.14),350),setTimeout(()=>Z(5,-.45,-.12),750)),k.has(`drain`)&&(P=De,F=De,B[1]=.5449999999999999,Z(0,-.22,.08),setTimeout(()=>Z(5,-.52,.04),180),setTimeout(()=>Z(3,-.26,-.08),520),setTimeout(()=>di(!0),1600)),k.has(`overflow`)&&(P=.64,F=.64,B[1]=.6,Z(0,-.22,.08),setTimeout(()=>Z(1,.22,.12),180),setTimeout(()=>Z(2,-.46,-.1),360),setTimeout(()=>Z(3,.02,.24),540),setTimeout(()=>Z(4,-.12,-.22),720),setTimeout(()=>Z(5,.36,-.16),900),setTimeout(()=>{wr=.25,Tr=.96,Sr=2.2},1100),setTimeout(()=>{wr=-.55,Tr=.83,Sr=2},1900)),k.has(`foam`)&&(P=.625,F=.625,B[1]=.6,Z(0,-.22,.08),setTimeout(()=>Z(5,-.35,-.1),200),setTimeout(()=>Z(6,.14,.04),380),setTimeout(()=>Z(6,-.2,.16),700),setTimeout(()=>Z(6,.42,.14),1050)),k.has(`carve`)&&(P=De,F=De,B[1]=.5449999999999999,Z(0,-.45,.06),z[0].pos=[-.45,.56,.06],z[0].splashed=!0,Z(1,0,.04),z[1].pos=[0,.56,.04],z[1].radius=.048,z[1].splashed=!0,Z(5,.42,.02),z[2].pos=[.42,.56,.02],z[2].radius=.032,z[2].splashed=!0);let Wi=k.get(`view`);Wi===`side`?Ir(1,!0):Wi===`top`&&Ir(2,!0);let Gi=performance.now();function Ki(e){let t=Math.min(.025,Math.max(.005,(e-Gi)*.001));Gi=e;let n=e*.001;nr++;let r=1-Math.exp(-11*t);if(Ar+=(Nr-Ar)*r,jr+=(Pr-jr)*r,Mr+=(Fr-Mr)*r,L+=(+!!ir-L)*Math.min(1,7.5*t),I+=(+!!rr-I)*Math.min(1,7*t),I>.005){let e=I*Ae*t;P+=e,sr+=e*je,ur(),sr-lr>=2&&dr()}else sr!==lr&&dr();Qe.classList.toggle(`flowing`,I>.05),ir&&(P-=L*.145*t,P<=ke&&(P=ke,di(!1),Ci())),P<ke&&(P=ke);let i=0;for(let e=0;e<z.length;e++){let t=z[e];!t.onFloor&&t.pos[1]-t.radius<P+.08&&i++}if(Wr){let e=Math.hypot(G[0],G[2]);if(e>.65){Sr=Math.min(2.6,Sr+(e-.65)*1.45*t);let n=G[0]/e,r=G[2]/e,i=Math.min(1,9*t);wr=wr*(1-i)+n*i,Tr=Tr*(1-i)+r*i;let a=Math.hypot(wr,Tr)||1;wr/=a,Tr/=a}}Sr*=Math.exp(-2*t);let a=P,o=Math.max(0,a-Ee),l=Math.min(1,o*24);xr+=(l-xr)*Math.min(1,9*t);let u=Sr*.095,d=Math.max(0,Math.min(Te,a)+u-Ee),f=Math.min(1,d*13);Cr+=(f-Cr)*Math.min(1,11*t),o>5e-4&&(P=Math.max(.10800000000000001,P-o*3.4*t)),P>.7060000000000001&&(P=.7060000000000001),Cr>.05&&(P=Math.max(.10800000000000001,P-Cr*.022*t),n-Er>.35&&Cr>.25&&(Er=n,N.triggerSplash(Math.min(.65,Cr*.55)))),F=Math.min(.7,P);let p=Math.max(0,Math.min(1,(F-ke)/.5129999999999999)),m=0;for(let e=z.length-1;e>=0;e--){let r=z[e];if(r===Gr){let e=1-Math.exp(-22*t);r.pos[0]+=(Kr[0]-r.pos[0])*e,r.pos[1]+=(Kr[1]-r.pos[1])*e,r.pos[2]+=(Kr[2]-r.pos[2])*e,r.vel[0]=0,r.vel[1]=0,r.vel[2]=0,Pe(r.quat,[.4,1.1,-.3],t);continue}if(r.onFloor){if(r.vel[1]-=4.8*t,r.pos[0]+=r.vel[0]*t,r.pos[1]+=r.vel[1]*t,r.pos[2]+=r.vel[2]*t,r.pos[1]<r.radius){r.pos[1]=r.radius,r.vel[1]<-.25?r.vel[1]=-r.vel[1]*.32:r.vel[1]=0,r.vel[0]*=Math.exp(-3.2*t),r.vel[2]*=Math.exp(-3.2*t);let e=1/Math.max(r.radius,.02);r.angVel[0]=r.vel[2]*e,r.angVel[1]*=Math.exp(-3*t),r.angVel[2]=-r.vel[0]*e;let n=Math.hypot(r.vel[0],r.vel[2]);r.spin=(r.spin+n*.8*t)%1}Pe(r.quat,r.angVel,t);let[n,i]=st(r.pos[0],r.pos[2],r.radius+.02);(n!==r.pos[0]||i!==r.pos[2])&&(r.pos[0]=n,r.pos[2]=i,r.vel[0]*=.4,r.vel[2]*=.4),r.pos[0]=Math.max(-2.1,Math.min(2.1,r.pos[0])),r.pos[2]=Math.max(-1.45,Math.min(1.45,r.pos[2])),r.radius-=5e-4*Math.abs(r.recipe.fizzRate)*t,r.radius<=.006&&z.splice(e,1);continue}let a=it(r.pos[0],r.pos[2],xe,Ce)<0,o=F>.08600000000000001;if(!(a&&o&&r.pos[1]-r.radius<F))r.vel[1]-=3.6*t,a&&!o&&r.pos[1]<=we+r.radius+.01&&(r.vel[0]*=Math.exp(-5*t),r.vel[2]*=Math.exp(-5*t),r.angVel[0]*=Math.exp(-5*t),r.angVel[1]*=Math.exp(-5*t),r.angVel[2]*=Math.exp(-5*t),r.splashed=!1),Pe(r.quat,r.angVel,t);else{r.splashed||(r.splashed=!0,H={pos:[r.pos[0],F,r.pos[2]],rad:r.radius*1.45},N.triggerSplash(Math.min(1,Math.abs(r.vel[1])*.6+.5),p));let i=Math.max(we+r.radius,F-r.radius*.28)-r.pos[1];r.vel[1]+=i*16*t,r.vel[1]*=Math.exp(-4.5*t);let a=Math.abs(r.recipe.fizzRate);r.wanderAngle+=Math.sin(n*1.7+e*2.3)*1.8*t;let o=.24*a,s=-r.pos[2]*.32-(I>.1&&r.pos[0]>.3?.32*I:0),c=r.pos[0]*.12;if(r.vel[0]+=(Math.cos(r.wanderAngle)*o+s)*t,r.vel[2]+=(Math.sin(r.wanderAngle)*o+c)*t,L>.1){let e=-.62-r.pos[0],n=0-r.pos[2],i=Math.hypot(e,n)+.05;r.vel[0]+=e/i*.36*L*t,r.vel[2]+=n/i*.36*L*t}if(Wr){let e=r.pos[0]-W[0],n=r.pos[2]-W[2],i=Math.hypot(e,n);if(i<.32){let e=(1-i/.32)*3.4;r.vel[0]+=G[0]*e*t,r.vel[2]+=G[2]*e*t}}r.vel[0]*=Math.exp(-1.85*t),r.vel[2]*=Math.exp(-1.85*t),r.spin=(r.spin+r.spinVel*.25*t)%1,r.spin<0&&(r.spin+=1),r.angVel[0]+=(Math.sin(n*1.1+e*3.1)*.85-r.vel[2]*2.2)*t,r.angVel[1]+=(r.spinVel*.35-r.angVel[1])*1.4*t,r.angVel[2]+=(Math.cos(n*.95+e*2.7)*.85+r.vel[0]*2.2)*t,r.angVel[0]*=Math.exp(-1.4*t),r.angVel[2]*=Math.exp(-1.4*t),Pe(r.quat,r.angVel,t),r.radius-=.0033*a*t,m+=a*(r.radius/r.initRadius)}r.pos[0]+=r.vel[0]*t,r.pos[1]+=r.vel[1]*t,r.pos[2]+=r.vel[2]*t;let s=we+r.radius*.92;if(a&&r.pos[1]<s){let e=-r.vel[1];r.pos[1]=s,o?(p<.2&&e>.42&&N.triggerDryTubDrop(Math.min(.42,e*.18)),r.vel[1]=Math.abs(r.vel[1])*.25):(e>.22&&N.triggerDryTubDrop(Math.min(1,e*.48)),r.vel[1]=e>.24?e*.36:0)}if(r.pos[1]<Te+r.radius&&(a||r.splashed)){let[e,t]=ot(r.pos[0],r.pos[2],r.radius+.025);if(e!==r.pos[0]||t!==r.pos[2]){let n=Math.hypot(r.vel[0],r.vel[2]);if(Cr>.28&&n>.95&&F>.56||i>=6&&xr>.22&&r.pos[1]>.5980000000000001){let e=Math.max(-.56,Math.min(xe,r.pos[0])),t=r.pos[0]-e,n=r.pos[2],a=Math.hypot(t,n)||1,o=t/a,s=n/a;r.onFloor=!0,r.pos[0]=e+o*(Se+r.radius*.6),r.pos[1]=Te+r.radius*.5,r.pos[2]=s*(Se+r.radius*.6),r.vel[0]=o*(.75+Math.random()*.45),r.vel[1]=.65+Math.random()*.35,r.vel[2]=s*(.75+Math.random()*.45),i--}else r.vel[0]*=-.45,r.vel[2]*=-.45,r.pos[0]=e,r.pos[2]=t}}r.radius<=.005&&z.splice(e,1)}for(let e=0;e<z.length;e++)for(let t=e+1;t<z.length;t++){let n=z[e],r=z[t];if(n.onFloor!==r.onFloor)continue;let i=r.pos[0]-n.pos[0],a=r.pos[1]-n.pos[1],o=r.pos[2]-n.pos[2],s=Math.hypot(i,a,o)||.001,c=n.radius+r.radius+.01;if(s<c){let e=(c-s)*.5,t=i/s,l=a/s,u=o/s;n.pos[0]-=t*e,n.pos[1]-=l*e*.3,n.pos[2]-=u*e,r.pos[0]+=t*e,r.pos[1]+=l*e*.3,r.pos[2]+=u*e}}{let e=.10200000000000001,r=Math.max(e,F+.018);if(F>.10600000000000001){let e=r-B[1];V[1]+=(e*22+Math.sin(n*3.1)*.08)*t,V[1]*=Math.exp(-4.8*t),br+=Math.sin(n*.9)*.8*t;let i=-B[2]*.24-(I>.1&&B[0]>.35?.28*I:0),a=B[0]*.1;if(V[0]+=(Math.cos(br)*.06+i)*t,V[2]+=(Math.sin(br)*.06+a)*t,L>.1){let e=Me[0]-B[0],n=Me[2]-B[2],r=Math.hypot(e,n)+.06;V[0]+=e/r*.24*L*t,V[2]+=n/r*.24*L*t}if(Wr){let e=B[0]-W[0],n=B[2]-W[2],r=Math.hypot(e,n);if(r<.34){let i=(1-r/.34)*3;V[0]+=G[0]*i*t,V[2]+=G[2]*i*t,gr+=(e*G[2]-n*G[0])*4.5*t}}if(V[0]*=Math.exp(-2.1*t),V[2]*=Math.exp(-2.1*t),Math.hypot(V[0],V[2])>.04){let e=Math.atan2(V[0],V[2])-hr;for(;e>Math.PI;)e-=Math.PI*2;for(;e<-Math.PI;)e+=Math.PI*2;gr+=e*1.4*t}gr*=Math.exp(-2.6*t),hr+=gr*t;let o=Math.cos(hr),s=Math.sin(hr),c=V[0]*s+V[2]*o,l=V[0]*o-V[2]*s,u=Math.max(-.28,Math.min(.28,-c*.38+Math.sin(n*2.6)*.06)),d=Math.max(-.28,Math.min(.28,l*.38+Math.cos(n*2.1)*.06));_r+=(u-_r)*Math.min(1,6*t),vr+=(d-vr)*Math.min(1,6*t)}else V[1]-=3.5*t,V[0]*=Math.exp(-6*t),V[2]*=Math.exp(-6*t),_r*=Math.exp(-5*t),vr*=Math.exp(-5*t);B[0]+=V[0]*t,B[1]+=V[1]*t,B[2]+=V[2]*t,B[1]<e&&(B[1]=e,V[1]=Math.max(0,V[1]));let[i,a]=ot(B[0],B[2],.11);(i!==B[0]||a!==B[2])&&(V[0]*=-.5,V[2]*=-.5,B[0]=i,B[2]=a);for(let e=0;e<z.length;e++){let t=z[e];if(t.onFloor)continue;let n=t.pos[0]-B[0],r=t.pos[2]-B[2],i=Math.hypot(n,r)||.001,a=t.radius+.075;if(i<a&&Math.abs(t.pos[1]-B[1])<.12){let e=(a-i)*.55,o=n/i,s=r/i;t.pos[0]+=o*e,t.pos[2]+=s*e,B[0]-=o*e*.45,B[2]-=s*e*.45,t.vel[0]+=o*.25,t.vel[2]+=s*.25,V[0]-=o*.15,V[2]-=s*.15}}yr*=Math.exp(-7.5*t)}if(Zr=!1,Jr&&U===`none`&&!Gr){let e=mi(Yr,Xr),t=yi(Yr,Xr)!==null,r=vi(Yr,Xr),i=_i(Yr,Xr),a=xi(Yr,Xr);if(a.inBath&&!e&&!t&&!r&&!i){let e=.86,t=bi(Yr,Xr,e),[r,i]=ot(t?t[0]:a.waterPos[0],t?t[2]:a.waterPos[2],O[R].radius+.05);$r[0]=r,$r[1]=e+Math.sin(n*3.4)*.012,$r[2]=i,Qr<.02&&(K[0]=$r[0],K[1]=$r[1],K[2]=$r[2]),Zr=!0}}Qr+=(+!!Zr-Qr)*Math.min(1,16*t);let h=1-Math.exp(-24*t);K[0]+=($r[0]-K[0])*h,K[1]+=($r[1]-K[1])*h,K[2]+=($r[2]-K[2])*h,Pe(ei,[.35,.95,.2],t),X.fill(0);let _=Math.min(z.length,15);for(let e=0;e<_;e++){let t=z[e],n=e*20;X[n+0]=t.pos[0],X[n+1]=t.pos[1],X[n+2]=t.pos[2],X[n+3]=t.radius,X[n+4]=t.recipe.colorA[0],X[n+5]=t.recipe.colorA[1],X[n+6]=t.recipe.colorA[2],X[n+7]=t.initRadius,X[n+8]=t.recipe.colorB[0],X[n+9]=t.recipe.colorB[1],X[n+10]=t.recipe.colorB[2],X[n+11]=t.recipe.fizzRate,X[n+12]=t.recipe.colorC[0],X[n+13]=t.recipe.colorC[1],X[n+14]=t.recipe.colorC[2],X[n+15]=t.spin,X[n+16]=t.quat[0],X[n+17]=t.quat[1],X[n+18]=t.quat[2],X[n+19]=t.quat[3]}let v=_;if(Qr>.04&&v<ye){let e=O[R],t=v*20,n=e.radius*Qr;X[t+0]=K[0],X[t+1]=K[1],X[t+2]=K[2],X[t+3]=n,X[t+4]=e.colorA[0],X[t+5]=e.colorA[1],X[t+6]=e.colorA[2],X[t+7]=n,X[t+8]=e.colorB[0],X[t+9]=e.colorB[1],X[t+10]=e.colorB[2],X[t+11]=e.fizzRate,X[t+12]=e.colorC[0],X[t+13]=e.colorC[1],X[t+14]=e.colorC[2],X[t+15]=0,X[t+16]=ei[0],X[t+17]=ei[1],X[t+18]=ei[2],X[t+19]=ei[3],v++}s.queue.writeBuffer($t,0,X);let ee=Wr?Math.hypot(G[0],G[2]):0,y=(F-ke)/.5129999999999999;N.update(I*.85,L*(F>.082?.9:.1),m,ee,y);let{camPos:b,camFwd:x,camRight:C,camUp:T}=si(),se=Math.tan(34*Math.PI/360),ue=A.width/Math.max(1,A.height);lt(b,C,T,x,ue,se,.08,30,ai);let he=I>.02;if(!pr||!mr||he){let e=A.getBoundingClientRect();if(he){let t=pi([D[0]-.075,D[1]+.005,D[2]+.02],b,x,C,T,se,ue,e);if(t){Qe.classList.remove(`offscreen`);let n=Math.min(e.width-14,118),r=Math.max(n,Math.min(e.width-14,t[0])),i=Math.max(58,Math.min(e.height-116,t[1]));Qe.style.setProperty(`--x`,`${r.toFixed(1)}px`),Qe.style.setProperty(`--y`,`${i.toFixed(1)}px`)}else Qe.classList.add(`offscreen`)}if(!pr){let t=pi([D[0]+.13,D[1],D[2]+.09],b,x,C,T,se,ue,e);if(t!==null&&t[0]+150<=e.width-10&&t){M.classList.remove(`offscreen`,`tip-left`),M.classList.add(`tip-right`);let n=Math.max(12,Math.min(e.width-152,t[0])),r=Math.max(58,Math.min(e.height-120,t[1]));M.style.setProperty(`--x`,`${n.toFixed(1)}px`),M.style.setProperty(`--y`,`${r.toFixed(1)}px`)}else{let n=pi([D[0]-.06,D[1],D[2]+.06],b,x,C,T,se,ue,e)??t;if(n){M.classList.remove(`offscreen`,`tip-right`),M.classList.add(`tip-left`);let t=Math.min(e.width-14,146),r=Math.max(t,Math.min(e.width-14,n[0])),i=Math.max(118,Math.min(e.height-130,n[1]));M.style.setProperty(`--x`,`${r.toFixed(1)}px`),M.style.setProperty(`--y`,`${i.toFixed(1)}px`)}else M.classList.add(`offscreen`)}}if(!mr){let t=pi(hi(),b,x,C,T,se,ue,e);if(t){Ge.classList.remove(`offscreen`);let n=t[0]<84;Ge.classList.toggle(`tip-down-right`,n),Ge.classList.toggle(`tip-down`,!n);let r=n?Math.max(12,Math.min(e.width-148,t[0])):Math.max(78,Math.min(e.width-78,t[0])),i=Math.max(76,Math.min(e.height-148,t[1]));Ge.style.setProperty(`--x`,`${r.toFixed(1)}px`),Ge.style.setProperty(`--y`,`${i.toFixed(1)}px`)}else Ge.classList.add(`offscreen`)}}q[0]=F,q[1]=I,q[2]=L,q[3]=t,q[4]=n,q[5]=nr,q[6]=.55,q[7]=_,q[8]=W[0],q[9]=W[1],q[10]=W[2],q[11]=+!!Wr,q[12]=G[0],q[13]=G[1],q[14]=G[2],q[15]=+!!H,q[16]=H?H.pos[0]:0,q[17]=H?H.pos[1]:0,q[18]=H?H.pos[2]:0,q[19]=H?H.rad:.1,q[20]=xr,q[21]=wr,q[22]=Tr,q[23]=Cr,H=null,s.queue.writeBuffer(nn,0,q),ar&&F>.44&&(or=!0);let _e=!1;for(let e=0;e<z.length;e++){let t=z[e];if(t.onFloor||Math.abs(t.pos[0])>1.12||Math.abs(t.pos[2])>.56){_e=!0;break}}let De=!!ar|(_e?2:0)|(or?4:0);J.set(ai,0),J[16]=b[0],J[17]=b[1],J[18]=b[2],J[19]=se,J[20]=C[0],J[21]=C[1],J[22]=C[2],J[23]=ue,J[24]=T[0],J[25]=T[1],J[26]=T[2],J[27]=n,J[28]=x[0],J[29]=x[1],J[30]=x[2],J[31]=F,J[32]=I,J[33]=L,J[34]=v,J[35]=nr,J[36]=A.width,J[37]=A.height,J[38]=1/A.width,J[39]=1/A.height,J[40]=Math.max(xr,Cr),J[41]=wr,J[42]=Tr,J[43]=Sr,J[44]=B[0],J[45]=B[1],J[46]=B[2],J[47]=hr,J[48]=_r,J[49]=vr,J[50]=yr,J[51]=De,s.queue.writeBuffer(rn,0,J),Y.set(ai,0),Y[16]=b[0],Y[17]=b[1],Y[18]=b[2],Y[19]=n,Y[20]=C[0],Y[21]=C[1],Y[22]=C[2],Y[23]=F,Y[24]=T[0],Y[25]=T[1],Y[26]=T[2],Y[27]=0,s.queue.writeBuffer(an,0,Y);let Oe=s.createCommandEncoder(),E=Oe.beginComputePass();E.setPipeline(pn),E.setBindGroup(0,Fn[Yn]),E.dispatchWorkgroups(ie/4,ae/4,oe/4),Yn^=1,E.setPipeline(mn),E.setBindGroup(0,In[Yn]),E.dispatchWorkgroups(ie/4,ae/4,oe/4),E.setPipeline(hn);for(let e=0;e<14;e++)E.setBindGroup(0,Ln[Yn|Qn<<1]),E.dispatchWorkgroups(ie/4,ae/4,oe/4),Qn^=1;E.setPipeline(gn),E.setBindGroup(0,Rn[Yn|Qn<<1]),E.dispatchWorkgroups(ie/4,ae/4,oe/4),Yn^=1,E.setPipeline(_n),E.setBindGroup(0,zn[Yn|Xn<<1]),E.dispatchWorkgroups(ie/4,ae/4,oe/4),Xn^=1,E.setPipeline(vn),E.setBindGroup(0,Bn[Yn|Zn<<1]),E.dispatchWorkgroups(ce/8,le/8),Zn^=1,E.setPipeline(yn);for(let e=0;e<2;e++)E.setBindGroup(0,Vn[$n]),E.dispatchWorkgroups(ie/8,oe/8),$n^=1;E.setPipeline(bn),E.setBindGroup(0,Hn[$n&1|(Zn&1)<<1]),E.dispatchWorkgroups(de/8,fe/8),E.setPipeline(xn);for(let e=0;e<2;e++)E.setBindGroup(0,Un[er&1|(Zn&1)<<1|($n&1)<<2|(Xn&1)<<3]),E.dispatchWorkgroups(pe/8,me/8),er^=1;E.setPipeline(Sn),E.setBindGroup(0,Wn[tr&1|(Xn&1)<<1|(Zn&1)<<2]),E.dispatchWorkgroups(ge/64),tr^=1,E.setPipeline(Cn),E.setBindGroup(0,Gn),E.dispatchWorkgroups(8),E.setPipeline(wn),E.setBindGroup(0,Kn[Yn]),E.dispatchWorkgroups(be/128),E.end();let Ne=qn[Xn&1|($n&1)<<1|(Zn&1)<<2|(er&1)<<3|(tr&1)<<4],k=Oe.beginRenderPass({colorAttachments:[{view:S,loadOp:`clear`,storeOp:`store`,clearValue:{r:0,g:0,b:0,a:100}},{view:w,loadOp:`clear`,storeOp:`store`,clearValue:{r:1,g:1,b:1,a:0}},{view:te,loadOp:`clear`,storeOp:`store`,clearValue:{r:0,g:0,b:0,a:1}}]});k.setPipeline(Dn),k.setBindGroup(0,Ne),k.draw(3),k.end();let Ie=Oe.beginRenderPass({colorAttachments:[{view:ve,loadOp:`clear`,storeOp:`store`,clearValue:{r:.45,g:.65,b:.72,a:1}}],depthStencilAttachment:{view:g,depthClearValue:1,depthLoadOp:`clear`,depthStoreOp:`store`}});Ie.setPipeline(On),Ie.setBindGroup(0,Ne),Ie.setBindGroup(1,ne),Ie.draw(3),Ie.setPipeline(kn),Ie.setBindGroup(0,Jn),Ie.draw(6,be),Ie.end();let Le=(e,t,n)=>{let r=Oe.beginRenderPass({colorAttachments:[{view:e,loadOp:`clear`,storeOp:`store`,clearValue:{r:0,g:0,b:0,a:1}}]});r.setPipeline(t),r.setBindGroup(0,n),r.draw(3),r.end()};Le(mt,An,xt),Le(gt,Mn,St),Le(mt,Nn,Ct),Le(vt,jn,St),Le(bt,Mn,wt),Le(vt,Nn,Tt);let Re=c.getCurrentTexture().createView(),ze=Oe.beginRenderPass({colorAttachments:[{view:Re,loadOp:`clear`,storeOp:`store`,clearValue:{r:.918,g:.898,b:.863,a:1}}]});if(ze.setPipeline(Pn),ze.setBindGroup(0,xt),ze.setBindGroup(1,Et),ze.draw(3),ze.end(),s.queue.submit([Oe.finish()]),Bi&&Vi&&!Li&&!Hi){Ri=Math.min(1,(e-zi)/1100);let t=Ri*Ri*(3-2*Ri);j.style.opacity=String(Math.max(0,1-t)),Ri>=1&&(Vi=!1,j.hidden=!0)}if(Fe&&!j.hidden&&(Li||Hi||Ri<1)){let{cssW:e,cssH:t,dpr:r}=ft();re(Fe,e,t,r,{camPos:b,camFwd:x,camRight:C,camUp:T,fovTan:se,aspect:ue,waterY:F,tapSmooth:I,drainSmooth:L,duckPos:B,duckYaw:hr,duckPitch:_r,duckRoll:vr,tubePts:ut,bombs:z,timeSec:n})}}function qi(e){requestAnimationFrame(qi),Ki(e)}window.removeEventListener(`resize`,pt),Ki(performance.now()),await s.queue.onSubmittedWorkDone(),fn(`100%`),Hi||(document.body.classList.remove(`loading`),Bi=!0,zi=performance.now(),Li?(Vi=!1,Ri=0,j.hidden=!1,j.style.opacity=`1`):k.has(`clean`)&&(Vi=!1,Ri=1,j.hidden=!0,j.style.opacity=`0`)),Gi=performance.now(),requestAnimationFrame(qi)}mt();