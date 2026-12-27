#!/usr/bin/env node
// Paints the galaxy pictures of the map from ../categories.yml. No photographs: every picture is computed here.
//
//   npm run galaxies            paint the galaxies that are missing or whose look has changed
//   npm run galaxies -- plan    paint these again
//   npm run galaxies -- --all   paint all of them again
//
// Each galaxy is a small 3D model: a disc of old stars, a thinner one of young stars and glowing gas, a layer of
// dust that dims and reddens what lies behind it, and round bodies (bulge, companions). The camera looks at it
// from the side that `tilt` gives and adds up the light along every line of sight.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { fileURLToPath } from 'node:url';
import { parse } from 'yaml';
import sharp from 'sharp';

const TAU = Math.PI * 2;
/** Radius of the galaxy inside its square picture, as a share of the side. Keep in step with src/lib/galaxy.ts. */
const REACH = 0.4, EXTENT = 0.5 / REACH;
/** Bump when the painting code changes what a picture looks like, so that all of them are made again. */
const VERSION = 1;
const SIDE = 2048;

/** What each `type` in categories.yml means. Lengths are shares of the galaxy radius. */
const TYPES = {
  // Two long arms with dust on their inner edges, like M51.
  'grand-design': { arms: 2, pitch: 17, width: 0.05, start: 0.13, uneven: 0.1, warp: 0.22, flocks: 0.45, between: 0.3, lopsided: 0.04,
    bulge: [0.05, 5, 0.8], nucleus: [0.011, 1.6], haze: 0.27, old: 0.75, young: 1, dust: 1.6, knots: 320, knot: 1 },
  // Many branching arms, lopsided, with large pink clouds, like M101.
  'multi-arm': { arms: 4, pitch: 24, width: 0.05, start: 0.1, uneven: 0.5, warp: 0.5, flocks: 0.6, between: 0.42, lopsided: 0.16, branch: 3,
    bulge: [0.04, 3.4, 0.8], nucleus: [0.009, 1.2], haze: 0.3, old: 0.55, young: 1.1, dust: 1.0, knots: 420, knot: 1.5 },
  // No long arms, only many short pieces, like M63.
  flocculent: { arms: 2, pitch: 13, width: 0.06, start: 0.1, uneven: 0.4, warp: 0.4, flocks: 1.7, between: 0.75, armless: 0.75, lopsided: 0.05,
    bulge: [0.04, 0.5, 0.75], old: 0.6, young: 0.9, dust: 1.4, knots: 260, knot: 0.7 },
  // A straight bar with an arm from each end, like NGC 1300.
  barred: { arms: 2, pitch: 18.5, width: 0.045, start: 0.47, bar: 0.47, reach: 0.42, to: 0.9, uneven: 0.08, warp: 0.15, flocks: 0.3, between: 0.3, lopsided: 0.02,
    bulge: [0.04, 2.2, 0.85], nucleus: [0.01, 0.9], haze: 0.36, old: 0.42, young: 1, dust: 1.4, knots: 240, knot: 1 },
  // Tightly wound and dusty with a large bulge, like M31. Seen edge-on it is a needle with a dark lane.
  dusty: { arms: 2, pitch: 9.5, width: 0.035, start: 0.14, uneven: 0.2, warp: 0.25, flocks: 0.5, between: 0.3, lopsided: 0.03, belt: 0.62,
    bulge: [0.1, 3.2, 0.62], old: 0.7, young: 1.0, dust: 3.0, knots: 260, knot: 0.6 },
  // A round yellow core inside a detached blue ring, like Hoag's Object.
  ring: { ring: 0.7, bulge: [0.065, 1.1, 0.95], old: 0.1, young: 0.13, dust: 0.04, knots: 50, knot: 0.6, pitch: 7, flocks: 0.6, lopsided: 0.01 },
  // A smooth ball of old stars with a swarm of globular clusters and a jet, like M87.
  elliptical: { bulge: [0.24, 1.6, 0.8], globulars: 280, jet: 0.1 },
};

const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const random = (seed) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const hash = (s) => [...s].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619), 2166136261);

/** Perlin noise in three dimensions, from -1 to 1. */
function noiseOf(r) {
  const p = new Uint8Array(512);
  for (let i = 0; i < 256; i++) p[i] = i;
  for (let i = 255; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [p[i], p[j]] = [p[j], p[i]]; }
  for (let i = 0; i < 256; i++) p[i + 256] = p[i];
  const fade = (t) => t * t * t * (t * (t * 6 - 15) + 10);
  const grad = (h, x, y, z) => { h &= 15; const u = h < 8 ? x : y, v = h < 4 ? y : h === 12 || h === 14 ? x : z; return (h & 1 ? -u : u) + (h & 2 ? -v : v); };
  const noise = (x, y, z) => {
    const fx = Math.floor(x), fy = Math.floor(y), fz = Math.floor(z), X = fx & 255, Y = fy & 255, Z = fz & 255;
    x -= fx; y -= fy; z -= fz;
    const u = fade(x), v = fade(y), w = fade(z), A = p[X] + Y, B = p[X + 1] + Y, AA = p[A] + Z, AB = p[A + 1] + Z, BA = p[B] + Z, BB = p[B + 1] + Z;
    const l = (a, b, t) => a + (b - a) * t;
    return l(l(l(grad(p[AA], x, y, z), grad(p[BA], x - 1, y, z), u), l(grad(p[AB], x, y - 1, z), grad(p[BB], x - 1, y - 1, z), u), v),
      l(l(grad(p[AA + 1], x, y, z - 1), grad(p[BA + 1], x - 1, y, z - 1), u), l(grad(p[AB + 1], x, y - 1, z - 1), grad(p[BB + 1], x - 1, y - 1, z - 1), u), v), w);
  };
  /** Several layers of noise, each twice as fine and half as strong. */
  const fbm = (x, y, z, layers) => {
    let sum = 0, amp = 0.5;
    for (let i = 0; i < layers; i++) { sum += amp * noise(x, y, z); x = x * 2.03 + 11.7; y = y * 2.03 + 5.3; z = z * 2.03 + 3.1; amp *= 0.5; }
    return sum;
  };
  /** Thin bright threads, 0 to 1. */
  const threads = (x, y, z, layers) => {
    let sum = 0, amp = 0.5, total = 0;
    for (let i = 0; i < layers; i++) { const n = 1 - Math.abs(noise(x, y, z)); sum += amp * n * n * n; total += amp; x = x * 2.1 + 7.1; y = y * 2.1 + 3.3; z = z * 2.1 + 9.2; amp *= 0.55; }
    return sum / total;
  };
  return { noise, fbm, threads };
}

/**
 * The disc seen from above, as four layers per point: old stars, young stars, dust, glowing gas.
 * Coordinates run from -EXTENT to EXTENT.
 */
function paintDisc(T, seed, M) {
  const r = random(seed), { noise, fbm, threads } = noiseOf(r);
  const map = new Float32Array(M * M * 4);
  if (!T.arms && !T.ring) return { map, tip: 0, stars: [] };
  const tanP = Math.tan(((T.pitch ?? 15) * Math.PI) / 180), sinP = Math.sin(Math.atan(tanP));
  const n = T.arms ?? 0, turn = r() * TAU, lean = r() * TAU;
  const arm = Array.from({ length: n + (T.branch ?? 0) }, (_, k) => {
    const side = k >= n; // a branch: it leaves a main arm half way out
    return {
      phase: side ? r() * TAU : (k * TAU) / n + (r() - 0.5) * T.uneven * 1.6,
      power: side ? 0.45 + r() * 0.3 : 1 - r() * T.uneven * 0.9,
      from: side ? 0.3 + r() * 0.25 : T.start, to: side ? 0.8 + r() * 0.3 : (T.to ?? 0.92) + r() * 0.2,
      tan: side ? tanP * (1.3 + r() * 0.5) : tanP * (1 + (r() - 0.5) * T.uneven * 0.5), key: r() * 100,
    };
  });
  const barAngle = turn, cb = Math.cos(barAngle), sb = Math.sin(barAngle);
  // Noise that follows the winding of the arms: `around` features per radian, stretched along the spiral.
  const wound = (th, lr, tan, around, along, key) => {
    const f = th - lr / tan;
    return [Math.cos(f) * around + key, Math.sin(f) * around, lr * along];
  };

  /** Strength of the arms at a point: [stars, dust lane, broad swell of old stars]. */
  const armsAt = (rad, th, lr) => {
    let stars = 0, lane = 0, swell = 0;
    const bend = T.warp * (0.25 + rad) * fbm(Math.cos(th) * 0.9 + 3, Math.sin(th) * 0.9, lr * 0.9, 3);
    for (const a of arm) {
      if (rad < a.from * 0.85 || rad > a.to + 0.25) continue;
      // How far this point is from the ridge of the arm, in radians of winding. Positive is the inner side.
      let d = (th - (lr - Math.log(T.bar ?? T.start)) / a.tan - a.phase - turn + bend) % TAU;
      if (d > Math.PI) d -= TAU; else if (d < -Math.PI) d += TAU;
      const across = d * rad * sinP, w = T.width * (0.45 + rad * 0.9);
      const life = smooth(a.from * 0.85, a.from * 1.15, rad) * (1 - smooth(a.to - 0.15, a.to + 0.2, rad)) * a.power *
        (0.6 + 0.55 * noise(a.key, lr * 2.3, 0.5));
      if (life <= 0) continue;
      // Stars pile up sharply on the inner edge and thin out slowly behind it.
      const q = across / (across > 0 ? w * 0.55 : w * 1.5);
      stars += life * Math.exp(-q * q);
      const l = (across - w * 0.62) / (w * 0.3);
      lane += life * Math.exp(-l * l);
      const s = across / (w * 3.2);
      swell += life * Math.exp(-s * s);
      if (across < 0) stars += life * 0.3 * Math.exp(-((across / (w * 2.6)) ** 2)) * (1 - Math.exp(-q * q)); // a soft wake behind the arm
    }
    return [stars, lane, swell];
  };

  const step = (2 * EXTENT) / M, more = M >= 1024 ? 2 : 0; // finer detail for the large picture
  for (let j = 0; j < M; j++) for (let i = 0; i < M; i++) {
    let x = -EXTENT + (i + 0.5) * step, y = -EXTENT + (j + 0.5) * step;
    // A lopsided disc: the outer parts are pulled to one side.
    const pull = T.lopsided * (x * x + y * y);
    x += pull * Math.cos(lean); y += pull * Math.sin(lean);
    const rad = Math.hypot(x, y), o = (j * M + i) * 4;
    if (rad > EXTENT) continue;
    const th = Math.atan2(y, x), lr = Math.log(Math.max(rad, 0.012));
    const edge = 1 - smooth(0.68, 1.18, rad * (1 + 0.1 * noise(Math.cos(th) * 1.3, Math.sin(th) * 1.3, 7)));
    const clouds = fbm(x * 9, y * 9, 1.7, 5), fine = fbm(x * 38, y * 38, 4.2, 4 + more);

    if (T.ring) {
      const q = (rad - T.ring * (1 + 0.035 * noise(Math.cos(th), Math.sin(th), 2))) / 0.085;
      const band = Math.exp(-q * q * (q > 0 ? 0.8 : 1.8));
      const weave = threads(...wound(th, lr, tanP, 2.2, 2.5, 5), 4);
      map[o] = T.old * (0.5 * band + 0.3 * Math.exp(-rad / 0.3) * edge);
      map[o + 1] = T.young * band * Math.max(0.1, 0.62 + 0.35 * weave + 1.7 * clouds + 1.2 * fbm(x * 3.2, y * 3.2, 6.6, 3) + 0.5 * fine) + 0.012 * Math.exp(-rad / 0.25) * edge;
      map[o + 2] = T.dust * band * threads(...wound(th, lr, tanP * 1.6, 3, 3, 9), 3) * 0.6;
      continue;
    }

    const [stars, lane, swell] = armsAt(rad, th, lr);
    // Short pieces of arm everywhere, wound a little more openly than the arms themselves.
    const flock = Math.max(0, fbm(...wound(th, lr, tanP * 1.25, 2.6, 1.6, 20), 4) + 0.5 * fbm(...wound(th, lr, tanP * 1.6, 6, 3, 40), 3) + 0.08);
    const lumps = fbm(x * 4.5, y * 4.5, 8.1, 3);
    const beads = Math.max(0.1, 0.55 + 0.6 * fbm(...wound(th, lr, tanP, 4, 5, 60), 3) + 1.5 * clouds + 1.1 * lumps + 0.6 * fine);
    const armLight = stars * (1 - (T.armless ?? 0)), inner = T.bar ? smooth(0.08, 0.8, rad) : smooth(T.start * 0.5, T.start * 1.4, rad);
    const belt = T.belt ? 0.55 + 1.25 * Math.exp(-(((rad - T.belt) / 0.17) ** 2)) : 1;
    let young = Math.exp(-rad / (T.reach ?? 0.36)) * belt * edge * inner *
      (armLight * beads * 4.2 + T.between * (0.45 + T.flocks * 3.2 * flock * (0.6 + 1.5 * swell)) * (0.75 + 0.9 * clouds + 0.6 * lumps + 0.5 * fine));
    let old = Math.exp(-rad / (T.haze ?? 0.22)) * (1 + 0.7 * swell + 0.2 * clouds);
    // Dust: a lane along the inner edge of each arm, threads that leave it across the arm, and thin patches.
    const web = threads(...wound(th, lr, tanP * 2.6, 4.5, 3.5, 80), 4), fibre = threads(x * 14, y * 14, 2.2, 4 + more);
    let dust = smooth(0.02, 0.09, rad) * Math.exp(-rad / 0.5) * edge *
      (lane * (0.55 + 1.6 * fibre) * 2.6 + (stars + 0.6 * swell) * web * web * 3.0 + T.flocks * flock * fibre * 2.2 + 0.25 * Math.max(0, clouds + 0.15));

    if (T.bar) {
      // The bar: old stars in a long box, and two straight dust lanes on its leading edges.
      const u = (x * cb + y * sb) / T.bar, v = (-x * sb + y * cb) / (T.bar * 0.13);
      // Tapered: wide and bright at the bulge, narrow where the arms take over.
      const box = Math.exp(-Math.pow(u * u, 3) - (v * (1 + 1.2 * u * u)) ** 2) * (0.35 + 0.65 * Math.exp(-Math.abs(u) * 2.5));
      old += 5.5 * box;
      const off = (-x * sb + y * cb) + T.bar * Math.sign(u) * (0.035 + 0.1 * u * u);
      const l = off / (T.bar * 0.032);
      dust += 0.9 * Math.exp(-l * l) * smooth(0.1, 0.3, Math.abs(u)) * (1 - smooth(0.75, 1.05, Math.abs(u))) * (0.6 + 1.2 * fibre);
      const inside = 1 - smooth(T.bar * 0.3, T.bar * 1.3, rad);
      young *= 1 - 0.5 * inside * (1 - Math.exp(-v * v)); // little star formation next to the bar
    }
    map[o] = T.old * old;
    map[o + 1] = T.young * young;
    map[o + 2] = T.dust * dust;
  }

  // Glowing clouds and clusters of new stars, scattered where the arms are bright.
  const splat = (layer, x, y, size, power) => {
    const reach = Math.ceil((size * 3) / step), ci = (x + EXTENT) / step - 0.5, cj = (y + EXTENT) / step - 0.5;
    for (let j = Math.max(0, Math.floor(cj - reach)); j <= Math.min(M - 1, cj + reach); j++)
      for (let i = Math.max(0, Math.floor(ci - reach)); i <= Math.min(M - 1, ci + reach); i++) {
        const d2 = ((i - ci) ** 2 + (j - cj) ** 2) * step * step;
        map[(j * M + i) * 4 + layer] += power * Math.exp(-d2 / (size * size));
      }
  };
  const youngAt = (x, y) => {
    const i = clamp(Math.round((x + EXTENT) / step - 0.5), 0, M - 1), j = clamp(Math.round((y + EXTENT) / step - 0.5), 0, M - 1);
    return map[(j * M + i) * 4 + 1];
  };
  let top = 0;
  for (let k = 1; k < map.length; k += 4) if (map[k] > top) top = map[k];
  const scatter = (count, sharpness, put) => {
    for (let made = 0, tries = 0; made < count && tries < count * 400; tries++) {
      const rad = Math.sqrt(r()) * 1.05, th = r() * TAU, x = rad * Math.cos(th), y = rad * Math.sin(th);
      // Outer clouds are rarer but larger, as in real spirals.
      if (r() < Math.pow(youngAt(x, y) / top, sharpness) * (0.5 + 2.5 * rad)) { put(x, y, rad); made++; }
    }
  };
  scatter(T.knots ?? 0, 1.3, (x, y, rad) => {
    const size = (0.003 + 0.009 * Math.pow(r(), 4)) * T.knot * (0.7 + rad * 0.6), glow = 0.25 + r() * 0.75;
    splat(3, x, y, size, glow * 0.3);
    splat(3, x, y, size * 2.6, glow * 0.04);
    splat(1, x + (r() - 0.5) * size, y + (r() - 0.5) * size, size * 0.6, glow * 0.6 * top);
  });
  // Single bright stars and small clusters. They only show when the picture is large.
  const stars = [];
  scatter((T.knots ?? 0) * 40, 1.6, (x, y) => stars.push([x, y, top * (0.12 + 3 * Math.pow(r(), 8))]));
  const a = arm[0];
  const tip = a ? -Math.log(T.bar ?? T.start) / a.tan + a.phase + turn : 0;
  return { map, tip, stars };
}

/** Renders one galaxy as light per pixel (red, green, blue, not yet stretched). */
function render(id, look, S) {
  const T = TYPES[look.type], seed = hash(id) + (look.seed ?? 0) * 7919, r = random(seed ^ 0x5bd1e995), M = Math.min(S, 2048);
  const { map, tip, stars } = paintDisc(T, seed, M);
  const out = new Float32Array(S * S * 3);
  const cosI = clamp(look.tilt, 0.02, 1), sinI = Math.sqrt(1 - cosI * cosI), ca = Math.cos(look.angle), sa = Math.sin(look.angle);
  const tint = look.color.map((c) => c / 255);
  const OLD = [1.0, 0.8, 0.56], YOUNG = tint.map((c, k) => 0.45 * c + 0.55 * [0.72, 0.84, 1][k]), GAS = [1.0, 0.22, 0.42], BULGE = [1.0, 0.76, 0.5];
  const DIM = [0.82, 1.0, 1.16]; // dust takes more blue than red
  const hOld = 0.024, hYoung = 0.007, hDust = 0.009;

  const balls = [];
  if (T.bulge) balls.push({ x: 0, y: 0, z: 0, a: T.bulge[0], power: T.bulge[1], flat: T.bulge[2], color: BULGE });
  // The nucleus: a small, nearly white point in the middle of the bulge.
  if (T.nucleus) balls.push({ x: 0, y: 0, z: 0, a: T.nucleus[0], power: T.nucleus[1], flat: 1, color: [1, 0.93, 0.8] });
  // Companions sit near the edge of the disc, a little behind or in front of it.
  for (let k = 0; k < (look.companions ?? 0); k++) {
    const th = k ? r() * TAU : tip, d = k ? 0.55 + r() * 0.35 : 1, a = k ? 0.012 : 0.06;
    balls.push({ x: d * Math.cos(th), y: d * Math.sin(th), z: k ? 0.12 : -0.05, a, power: k ? 0.5 : 1.3, flat: 0.75 + r() * 0.2, color: [1.0, 0.8, 0.58] });
  }

  // Depths to sample along each line of sight: close together inside the thin disc, and around the point nearest to the core.
  const layers = [-11, -7, -4.5, -2.8, -1.7, -0.9, -0.3, 0.3, 0.9, 1.7, 2.8, 4.5, 7, 11].map((v) => v * hDust);
  const near = [];
  for (let t = 0.004; t < EXTENT * 1.2; t *= 1.62) near.push(t);
  const depth = [...near.map((t) => -t).reverse(), 0, ...near], N = depth.length + layers.length, ts = new Float64Array(N);
  const SUB = (S >= 1024 ? 2 : 3) * (cosI < 0.2 ? 2 : 1), step = (2 * EXTENT) / S, mstep = (2 * EXTENT) / M, flat = cosI > 0.035;

  for (let py = 0; py < S; py++) for (let px = 0; px < S; px++) {
    let R = 0, G = 0, B = 0;
    for (let s = 0; s < SUB; s++) {
      const X = -EXTENT + (px + r()) * step, Y = -EXTENT + (py + r()) * step;
      const u = X * ca + Y * sa, v = -X * sa + Y * ca;
      // Merge the two sorted lists of depths.
      const shift = (r() - 0.5) * hDust * 0.6;
      let a = 0, b = 0, n = 0;
      while (a < depth.length || b < layers.length) {
        const ta = a < depth.length ? depth[a] : Infinity, tb = b < layers.length && flat ? (layers[b] + shift + v * sinI) / cosI : Infinity;
        if (ta === Infinity && tb === Infinity) break;
        if (ta <= tb) { ts[n++] = ta; a++; } else { ts[n++] = tb; b++; }
      }
      let tr = 1, tg = 1, tb = 1;
      // From the viewer into the depth.
      for (let k = n - 1; k >= 0; k--) {
        const t = ts[k], w = ((k < n - 1 ? ts[k + 1] : t) - (k > 0 ? ts[k - 1] : t)) / 2;
        if (w <= 0) continue;
        const x = u, y = v * cosI + t * sinI, z = -v * sinI + t * cosI, az = Math.abs(z);
        let er = 0, eg = 0, eb = 0, dust = 0;
        if (az < 0.2 && Math.abs(x) < EXTENT && Math.abs(y) < EXTENT) {
          const fi = clamp((x + EXTENT) / mstep - 0.5, 0, M - 1.001), fj = clamp((y + EXTENT) / mstep - 0.5, 0, M - 1.001);
          const i = Math.floor(fi), j = Math.floor(fj), dx = fi - i, dy = fj - j, o = (j * M + i) * 4, o2 = o + M * 4;
          const w00 = (1 - dx) * (1 - dy), w10 = dx * (1 - dy), w01 = (1 - dx) * dy, w11 = dx * dy;
          const old = (map[o] * w00 + map[o + 4] * w10 + map[o2] * w01 + map[o2 + 4] * w11) * Math.exp(-az / hOld) / (2 * hOld);
          const thin = Math.exp(-((az / hYoung) ** 2)) / (hYoung * 1.7725);
          const young = (map[o + 1] * w00 + map[o + 5] * w10 + map[o2 + 1] * w01 + map[o2 + 5] * w11) * thin;
          const gas = (map[o + 3] * w00 + map[o + 7] * w10 + map[o2 + 3] * w01 + map[o2 + 7] * w11) * thin;
          dust = (map[o + 2] * w00 + map[o + 6] * w10 + map[o2 + 2] * w01 + map[o2 + 6] * w11) * Math.exp(-az / hDust) / (2 * hDust);
          er = old * OLD[0] + young * YOUNG[0] + gas * GAS[0];
          eg = old * OLD[1] + young * YOUNG[1] + gas * GAS[1];
          eb = old * OLD[2] + young * YOUNG[2] + gas * GAS[2];
        }
        for (const q of balls) {
          const m = Math.sqrt((x - q.x) ** 2 + (y - q.y) ** 2 + ((z - q.z) / q.flat) ** 2) / q.a;
          if (m > 60) continue;
          const e = q.power / ((m + 0.25) * (1 + m) ** 3) / q.a;
          er += e * q.color[0]; eg += e * q.color[1]; eb += e * q.color[2];
        }
        // Half of the dust of this step lies in front of its light.
        if (dust > 0) { const d = dust * w * 0.5; tr *= Math.exp(-d * DIM[0]); tg *= Math.exp(-d * DIM[1]); tb *= Math.exp(-d * DIM[2]); }
        R += er * w * tr; G += eg * w * tg; B += eb * w * tb;
        if (dust > 0) { const d = dust * w * 0.5; tr *= Math.exp(-d * DIM[0]); tg *= Math.exp(-d * DIM[1]); tb *= Math.exp(-d * DIM[2]); }
      }
    }
    const o = (py * S + px) * 3;
    out[o] = R / SUB; out[o + 1] = G / SUB; out[o + 2] = B / SUB;
  }

  // Things drawn straight onto the picture.
  const dot = (X, Y, size, c, power) => {
    const cx = (X + EXTENT) / step, cy = (Y + EXTENT) / step, reach = Math.ceil((size * 3) / step) + 1;
    for (let j = Math.max(0, Math.floor(cy - reach)); j <= Math.min(S - 1, cy + reach); j++)
      for (let i = Math.max(0, Math.floor(cx - reach)); i <= Math.min(S - 1, cx + reach); i++) {
        const e = power * Math.exp(-(((i + 0.5 - cx) ** 2 + (j + 0.5 - cy) ** 2) * step * step) / (size * size)), o = (j * S + i) * 3;
        out[o] += e * c[0]; out[o + 1] += e * c[1]; out[o + 2] += e * c[2];
      }
  };
  // Stars lie in the plane of the disc. Edge-on they would sit on top of the dust lane, so they are left out there.
  for (const [x, y, power] of stars) {
    const v = y * cosI;
    dot(x * ca - v * sa, x * sa + v * ca, Math.max(step * 0.6, 0.001), YOUNG, power * smooth(0.1, 0.4, cosI));
  }
  const pixel = Math.max(step * 0.75, 0.0022);
  for (let k = 0; k < (T.globulars ?? 0); k++) {
    const d = 0.06 + Math.pow(r(), 2.4) * 1.0, th = r() * TAU;
    dot(d * Math.cos(th), d * Math.sin(th) * 0.9, pixel, [1, 0.9, 0.75], 0.12 + 1.0 * Math.pow(r(), 6));
  }
  if (T.jet) {
    const th = look.angle - 1.15;
    for (let d = 0.012; d < T.jet; d += pixel * 0.5) {
      const knot = 0.35 + Math.max(0, noiseOf(random(seed + 9)).noise(d * 46, 1.5, 2.5)) * 3.2, fade = Math.pow(1 - d / T.jet, 0.8);
      dot(d * Math.cos(th), d * Math.sin(th), pixel * (0.8 + d * 4), [0.72, 0.85, 1], 0.9 * knot * fade);
    }
  }
  return out;
}

/** Stretches light into picture values the way a deep-sky photograph is stretched: faint parts are lifted, the core is held. */
function stretch(light, S, { white, soft, ceiling, vivid }) {
  const px = new Uint8Array(S * S * 3), half = S / 2, r = random(S);
  const curve = (l) => Math.asinh(l / soft) / Math.asinh(1 / soft);
  for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) {
    const o = (j * S + i) * 3;
    let R = light[o] / white, G = light[o + 1] / white, B = light[o + 2] / white;
    const l = 0.25 * R + 0.6 * G + 0.15 * B;
    if (l <= 0) continue;
    // The picture must end in pure black at its sides, because it is added to the sky.
    const far = Math.hypot(i + 0.5 - half, j + 0.5 - half) / half;
    let s = curve(l) * (1 - smooth(0.86, 0.995, far));
    s = Math.max(0, s - 0.012) / 0.988;
    if (ceiling < 1) s = ceiling * Math.pow(s, 0.65); // the quiet pictures stay dark enough for text to lie on them
    const k = s / l;
    R = l + (R - l) * vivid; G = l + (G - l) * vivid; B = l + (B - l) * vivid;
    // Brightest parts lose color, as on a sensor that is nearly full.
    const wash = smooth(0.75, 1.25, Math.max(R, G, B) * k);
    const put = (v) => clamp(Math.round(255 * ((1 - wash) * Math.max(0, v * k) + wash * Math.max(s, v * k * 0.9)) + r() - 0.5), 0, 255);
    px[o] = put(R); px[o + 1] = put(G); px[o + 2] = put(B);
  }
  return px;
}

/** Halves the picture by averaging light, which is the right way to shrink it. */
function shrink(light, S, to) {
  const f = S / to, out = new Float32Array(to * to * 3);
  for (let j = 0; j < to; j++) for (let i = 0; i < to; i++) {
    const x0 = Math.floor(i * f), x1 = Math.max(x0 + 1, Math.floor((i + 1) * f)), y0 = Math.floor(j * f), y1 = Math.max(y0 + 1, Math.floor((j + 1) * f));
    for (let c = 0; c < 3; c++) {
      let sum = 0;
      for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) sum += light[(y * S + x) * 3 + c];
      out[(j * to + i) * 3 + c] = sum / ((x1 - x0) * (y1 - y0));
    }
  }
  return out;
}

/** Light level that the stretch treats as full white: a little below the brightest spot of the core. */
function whiteOf(light) {
  const l = [];
  for (let o = 0; o < light.length; o += 3) l.push(0.25 * light[o] + 0.6 * light[o + 1] + 0.15 * light[o + 2]);
  l.sort((a, b) => a - b);
  return l[Math.floor(l.length * 0.99985)];
}

export const LOOKS = { far: { soft: 0.09, ceiling: 1, vivid: 1.12 }, near: { soft: 0.11, ceiling: 0.32, vivid: 1.15 } };
/** Sides of the three pictures of a galaxy: for a phone, for the overview on a large screen, for flying in. */
export const sides = (look) => {
  const m = clamp(Math.round((look.size * 660 * 2) / REACH / 32) * 32, 256, 1024);
  return { s: Math.min(m, 448), m, l: SIDE };
};

async function paint({ id, look, dir, side, png }) {
  const S = side ?? SIDE, light = render(id, look, S), white = whiteOf(light), all = sides(look);
  const save = async (name, to, tone, quality) => {
    const small = to === S ? light : shrink(light, S, to), image = sharp(Buffer.from(stretch(small, to, { white, ...tone })), { raw: { width: to, height: to, channels: 3 } });
    if (png) await image.png().toFile(`${dir}/${id}-${name}.png`);
    else await image.webp({ quality, effort: 6, smartSubsample: true }).toFile(`${dir}/${id}-${name}.webp`);
  };
  if (side) return save('far', S, LOOKS.far, 80).then(() => save('near', S, LOOKS.near, 80));
  await save('s', all.s, LOOKS.far, 88);
  await save('m', all.m, LOOKS.far, 90);
  await save('l', all.l, LOOKS.near, 88);
}

if (!isMainThread) {
  await paint(workerData);
  parentPort.postMessage('done');
} else if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2), flag = (name) => { const i = args.indexOf(name); return i < 0 ? undefined : args.splice(i, 2)[1]; };
  const side = Number(flag('--side')) || undefined, out = flag('--out'), png = args.includes('--png'), every = args.includes('--all');
  const names = args.filter((a) => !a.startsWith('--'));
  const root = fileURLToPath(new URL('..', import.meta.url)), dir = out ?? `${root}src/assets/galaxies`, list = `${dir}/looks.json`;
  const categories = parse(readFileSync(`${root}../categories.yml`, 'utf8'));
  for (const n of names) if (!categories[n]) { console.error(`categories.yml has no category "${n}".`); process.exit(1); }
  mkdirSync(dir, { recursive: true });
  // looks.json remembers the look each picture was painted from. The build compares it with categories.yml.
  const saved = existsSync(list) && !out ? JSON.parse(readFileSync(list, 'utf8')) : {}, known = saved.version === VERSION ? saved.looks : {};
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const todo = Object.keys(categories).filter((id) => names.length ? names.includes(id) : every || out || !same(known[id], categories[id].galaxy)
    || ['s', 'm', 'l'].some((k) => !existsSync(`${dir}/${id}-${k}.webp`)));
  if (!todo.length) console.log('All galaxy pictures are up to date.');
  await Promise.all(todo.map((id) => new Promise((done, fail) => {
    const started = Date.now();
    new Worker(new URL(import.meta.url), { workerData: { id, look: categories[id].galaxy, dir, side, png } })
      .on('message', () => { console.log(`${id}: painted in ${Math.round((Date.now() - started) / 1000)} s`); done(); }).on('error', fail);
  })));
  if (!out) writeFileSync(list, JSON.stringify({ version: VERSION, looks: Object.fromEntries(Object.keys(categories).map((id) => [id, todo.includes(id) ? categories[id].galaxy : known[id]])) }, null, 2) + '\n');
}
