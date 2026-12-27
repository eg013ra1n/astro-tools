export interface GalaxyLook {
  type: string; x: number; y: number; size: number; tilt: number; angle: number;
  color: [number, number, number]; companions?: number; seed?: number;
}
/** Addresses of the three pictures of a galaxy: for a phone, for the overview on a large screen, for flying in. */
export interface Pictures { s: string; m: string; l: string }
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Small seeded generator, so every visit draws the same sky. */
export const random = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
/** A name as it stands in an address. */
export const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const hash = (s: string) => [...s].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619), 2166136261);

/** Radius of the galaxy inside its square picture, as a share of the side. Keep in step with scripts/galaxies.mjs. */
export const REACH = 0.4;
