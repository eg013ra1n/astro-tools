import type { loadCatalog } from './catalog';
import { slug, type GalaxyLook, type Pictures } from './galaxy';
import { galaxyPictures } from './pictures';

/** What the browser needs to draw the map and the dial and to search. Served as /atlas.json. */
export interface Plug { key: string; name: string; about: string; addOn: boolean }
/** Something that orbits a star: a group of plug-ins (its moons are the plug-ins) or a single plug-in. */
export interface Planet extends Plug { moons: Plug[] }
export interface Tool {
  id: string; name: string; about: string; category: string; group: string;
  on: string[]; tags: string[]; words: string; features: [name: string, about: string][]; planets: Planet[];
}
export interface Category { id: string; name: string; galaxy: GalaxyLook; art: Pictures; groups: { id: string; name: string }[] }
export interface Atlas { categories: Category[]; tools: Tool[] }

type Catalog = Awaited<ReturnType<typeof loadCatalog>>;
type Module = Catalog['tools'][number]['data']['modules'][number];

/** Tools of a category in the order of its groups. The dial, the map and the tables all use this order. */
export const toolsIn = <T extends { data: { category: string; group: string } }>(tools: T[], c: Catalog['categories'][number]) =>
  Object.keys(c.data.groups).flatMap((g) => tools.filter((t) => t.data.category === c.id && t.data.group === g));

export function atlas({ tools, categories, tagNames, tagsOf }: Catalog): Atlas {
  const art = galaxyPictures(categories);
  const plug = (m: Pick<Module, 'name' | 'about' | 'kind'>): Plug => ({ key: slug(m.name), name: m.name, about: m.about, addOn: m.kind === 'add-on' });
  return {
    categories: categories.map((c) => ({
      id: c.id, name: c.data.name, galaxy: c.data.galaxy, art: art.get(c.id)!,
      groups: Object.entries(c.data.groups).map(([id, name]) => ({ id, name })),
    })),
    tools: categories.flatMap((c) => toolsIn(tools, c)).map((t) => ({
      id: t.id, name: t.data.name, about: t.data.summary, category: t.data.category, group: t.data.group,
      on: t.data.platforms, tags: tagsOf(t), words: tagsOf(t).map((g) => tagNames.get(g)).join(' '),
      features: t.data.features.map((f) => [f.name, f.about]),
      planets: t.data.modules.map((m) => ({ ...plug(m), moons: (m.modules ?? []).map(plug) })),
    })),
  };
}
