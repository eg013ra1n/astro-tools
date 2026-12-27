import type { Atlas, Category, Planet, Plug, Tool } from '../lib/atlas';

export type { Category, Planet, Plug, Tool };
/** Where someone is. Every place has an address: /capture/, /nina/, /nina/focus-and-optics/, /nina/focus-and-optics/#hocus-focus. */
export interface Place { category?: Category; tool?: Tool; planet?: Planet; moon?: Plug }
/** Anything that can be picked on the map or the dial. */
export type Thing = Category | Tool | Planet | Plug;

export const $ = <T extends Element = HTMLElement>(s: string, from: ParentNode = document) => from.querySelector<T>(s)!;
export const { categories, tools }: Atlas = await (await fetch('/atlas.json')).json();
export const byId = new Map(tools.map((t) => [t.id, t]));
const catOf = new Map(categories.map((c) => [c.id, c]));
export const toolsOf = (c: Category) => tools.filter((t) => t.category === c.id);
export const plugCount = (t: Tool) => t.planets.reduce((n, p) => n + (p.moons.length || 1), 0);

export const state = { place: {} as Place, q: '', on: new Set<string>() };

// ---- Addresses

/** The filters and the search that go along to the next page. */
function query(q = state.q) {
  const p = new URLSearchParams();
  if (q.trim()) p.set('q', q.trim());
  for (const f of state.on) p.append(...(f.split(':') as [string, string]));
  return p.size ? `?${p}` : '';
}
/** The page of a place, without filters. A single plug-in has no page of its own: it is a line on the page of its tool. */
export function pathOf({ category, tool, planet, moon }: Place) {
  const page = !tool ? (category ? `/${category.id}/` : '/') : planet?.moons.length ? `/${tool.id}/${planet.key}/` : `/${tool.id}/`;
  return page + (moon ? `#${moon.key}` : planet && !planet.moons.length ? `#${planet.key}` : '');
}
export const addressOf = (place: Place, q?: string) => { const [page, mark] = pathOf(place).split('#'); return page + query(q) + (mark ? `#${mark}` : ''); };

/** The place an address stands for, or nothing when it is not a page of the atlas. */
export function placeAt(url: URL): Place | undefined {
  const [id, group, more] = url.pathname.split('/').filter(Boolean), mark = url.hash.slice(1);
  if (!id) return {};
  if (more) return;
  const category = catOf.get(id), tool = byId.get(id);
  if (category) return group ? undefined : { category };
  if (!tool) return;
  const place: Place = { category: catOf.get(tool.category), tool };
  if (!group) return { ...place, planet: tool.planets.find((p) => !p.moons.length && p.key === mark) };
  const planet = tool.planets.find((p) => p.moons.length && p.key === group);
  return planet && { ...place, planet, moon: planet.moons.find((m) => m.key === mark) };
}
export function readQuery(url: URL, known: string[]) {
  state.q = url.searchParams.get('q') ?? '';
  state.on = new Set(['on', 'tag'].flatMap((k) => url.searchParams.getAll(k).map((v) => `${k}:${v}`)).filter((f) => known.includes(f)));
}
/** One level out. */
export function above({ category, tool, planet, moon }: Place): Place | undefined {
  if (moon) return { category, tool, planet };
  if (planet) return { category, tool };
  if (tool) return { category };
  if (category) return {};
}

// ---- Filters and search

/** Rows of filters: within a row any may match, between rows all must. */
export const rows: string[][] = [...document.querySelectorAll('#keys [role=group]')].map((g) => [...g.querySelectorAll('button')].map((b) => `${b.dataset.key}:${b.dataset.value}`));
export function passes(t: Tool) {
  return rows.every((row) => {
    const on = row.filter((f) => state.on.has(f));
    return !on.length || on.some((f) => (f.startsWith('on:') ? t.on : t.tags).includes(f.slice(f.indexOf(':') + 1)));
  });
}
export interface Hit { name: string; about: string; where: string; place: Place; tool: Tool; rank: number }
const SYSTEMS: Record<string, string> = Object.fromEntries([...document.querySelectorAll<HTMLElement>('#keys [data-key=on]')].map((b) => [b.dataset.value, b.textContent!]));
export function search(): Hit[] {
  const words = state.q.toLowerCase().split(/\s+/).filter(Boolean), hits: Hit[] = [];
  const has = (...s: string[]) => { const text = s.join(' ').toLowerCase(); return words.every((w) => text.includes(w)); };
  for (const tool of tools) {
    if (!passes(tool)) continue;
    const category = catOf.get(tool.category)!, group = category.groups.find((g) => g.id === tool.group)!.name;
    const add = (x: { name: string; about: string }, where: string, place: Place, rank: number) => hits.push({ name: x.name, about: x.about, where, place, tool, rank });
    if (has(tool.name, tool.about, category.name, group, tool.words, tool.on.map((o) => SYSTEMS[o]).join(' ')))
      add(tool, category.name, { category, tool }, !words.length || !has(tool.name) ? 2 : tool.name.toLowerCase().startsWith(words[0]) ? 0 : 1);
    if (!words.length) continue;
    const at = `${category.name} / ${tool.name}`;
    for (const [name, about] of tool.features) if (has(name, about)) add({ name, about }, at, { category, tool }, has(name) ? 1 : 3);
    for (const planet of tool.planets) {
      if (has(planet.name, planet.about)) add(planet, at, { category, tool, planet }, has(planet.name) ? 1 : 3);
      for (const moon of planet.moons) if (has(moon.name, moon.about)) add(moon, `${at} / ${planet.name}`, { category, tool, planet, moon }, has(moon.name) ? 1 : 3);
    }
  }
  return hits.sort((a, b) => a.rank - b.rank);
}

// ---- Colors: the canvas and the shader cannot read CSS variables themselves
const css = getComputedStyle(document.documentElement);
export const token = (name: string) => css.getPropertyValue(`--${name}`).trim();
export const calm = matchMedia('(prefers-reduced-motion: reduce)');
