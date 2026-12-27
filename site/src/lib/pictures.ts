import painted from '../assets/galaxies/looks.json';
import type { GalaxyLook, Pictures } from './galaxy';

const files = import.meta.glob<string>('../assets/galaxies/*.webp', { eager: true, query: '?url', import: 'default' });
// Moving a galaxy on the map (x, y) does not change its picture.
const tidy = (look: object) => JSON.stringify(Object.entries(look).filter(([k]) => !['order', 'x', 'y'].includes(k)).sort(([a], [b]) => a.localeCompare(b)));

/** Pictures of every galaxy, made by scripts/galaxies.mjs. Throws when one is missing or older than its look in categories.yml. */
export function galaxyPictures(categories: { id: string; data: { galaxy: GalaxyLook } }[]) {
  const looks = painted.looks as Record<string, object | undefined>, stale: string[] = [];
  const all = new Map(categories.map(({ id, data }) => {
    const [s, m, l] = ['s', 'm', 'l'].map((size) => files[`../assets/galaxies/${id}-${size}.webp`]);
    if (!s || !m || !l || !looks[id] || tidy(looks[id]) !== tidy(data.galaxy)) stale.push(id);
    return [id, { s, m, l } as Pictures];
  }));
  if (stale.length) throw new Error(`categories.yml: no up-to-date picture of the galaxy for ${stale.join(', ')}.\n  Run "npm run galaxies" in site/ and commit the files it writes to site/src/assets/galaxies/.`);
  return all;
}
