import { getCollection } from 'astro:content';
import releases from '../../../data/releases.json';
import { slug } from './galaxy';

export const REPO = 'https://github.com/eg013ra1n/astro-tools';

export const PLATFORM_NAMES: Record<string, string> = {
  windows: 'Windows', macos: 'macOS', linux: 'Linux', web: 'Web', ios: 'iOS', android: 'Android',
};
export const STATUS_NAMES = { active: '', dormant: 'Works, but gets no regular updates', discontinued: 'No longer developed' } as const;
export const PRICE_NAMES = { free: 'Free', freemium: 'Free, with a paid version', paid: 'Paid' } as const;

/** Addresses the site itself uses. */
const RESERVED = ['404', 'pagefind'];

// Tool files come from strangers through pull requests, so their HTML is checked against a list of
// what Markdown produces. Anything else, such as a script, an onclick or a javascript: link, fails the build.
const ELEMENT = /^<\/?(?:p|h[1-6]|ul|ol|li|a|strong|em|del|code|pre|blockquote|hr|br|img|table|thead|tbody|tr|th|td)((?:\s+[\w-]+="[^"<>]*")*)\s*\/?>/;
const ATTRIBUTES = ['id', 'class', 'href', 'title', 'src', 'alt', 'start', 'align', '__ASTRO_IMAGE_'];
function findUnsafe(html: string): string | undefined {
  for (let i = html.indexOf('<'); i >= 0; i = html.indexOf('<', i + 1)) {
    const m = html.slice(i).match(ELEMENT);
    if (!m) return html.slice(i, i + 40);
    // Tables set the alignment of a column this way.
    const attributes = m[1].replace(/\sstyle="text-align: ?(left|center|right);?"/, '');
    for (const [, name, value] of attributes.matchAll(/([\w-]+)="([^"]*)"/g))
      if (!ATTRIBUTES.includes(name) || (['href', 'src'].includes(name) && !/^(https?:\/\/|\/(?!\/)|#|\.\.?\/)/.test(value))) return `${name}="${value}"`;
  }
}

export interface Release { version: string; date: string; url: string }

/** Everything the pages need, with cross references checked. Throws with a readable list of mistakes. */
export async function loadCatalog() {
  const tools = (await getCollection('tools')).sort((a, b) => a.data.name.localeCompare(b.data.name, 'en', { sensitivity: 'base' }));
  const categories = (await getCollection('categories')).sort((a, b) => a.data.order - b.data.order);
  const tags = (await getCollection('tags')).sort((a, b) => a.data.order - b.data.order);
  const ids = new Set(tools.map((t) => t.id));
  const cats = new Map(categories.map((c) => [c.id, c.data]));
  const tagNames = new Map(tags.map((t) => [t.id, t.data.name]));

  const errors: string[] = [], names = new Map<string, string>();
  for (const c of categories) if (ids.has(c.id)) errors.push(`categories.yml: "${c.id}" is also a folder in tools/, and both would get the address /${c.id}/`);
  for (const { id, data: t, rendered } of tools) {
    const say = (m: string) => errors.push(`tools/${id}/index.md: ${m}`);
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id)) say('use only small letters, digits and hyphens in the folder name');
    if (RESERVED.includes(id)) say('the site uses this folder name itself, pick another');
    const twin = names.get(t.name.toLowerCase());
    if (twin) say(`tools/${twin} already has the name "${t.name}"`);
    names.set(t.name.toLowerCase(), id);
    const unsafe = findUnsafe(rendered?.html ?? '');
    if (unsafe) say(`write plain Markdown, without HTML and with full https:// links. Found: ${unsafe}`);
    const cat = cats.get(t.category);
    if (!cat) say(`unknown category "${t.category}"`);
    else if (!cat.groups[t.group]) say(`category "${t.category}" has no group "${t.group}"`);
    for (const c of t.also) if (!cats.has(c)) say(`unknown category "${c}" in also`);
    for (const g of t.tags) if (!tagNames.has(g)) say(`unknown tag "${g}", add it to tags.yml first`);
    for (const key of ['alternatives', 'works_with'] as const)
      for (const other of t[key]) {
        if (!ids.has(other)) say(`${key} names "${other}", which is not in tools/`);
        if (other === id) say(`${key} names the tool itself`);
      }
    const parts = new Set<string>();
    const modules = t.modules.flatMap((p) => [p, ...(p.modules ?? [])]);
    for (const m of [...t.features, ...modules]) {
      if (parts.has(slug(m.name))) say(`features and modules have "${m.name}" twice, or two names that differ only in signs`);
      parts.add(slug(m.name)); // addresses are made from it
      if (m.tool && (!ids.has(m.tool) || m.tool === id)) say(`module "${m.name}" points to "${m.tool}", which is not another tool in tools/`);
    }
    for (const m of modules)
      if ('modules' in m && m.modules ? m.kind || m.tool : !m.kind)
        say(`module "${m.name}" needs either a kind (built-in or add-on), or modules of its own without kind and tool`);
  }
  if (errors.length) throw new Error(`The catalog has mistakes:\n  ${errors.join('\n  ')}`);

  /** Tag ids of a tool, including the ones that follow from its price and license. */
  const tagsOf = (t: (typeof tools)[number]) => [
    ...(t.data.pricing === 'free' || t.data.pricing === 'freemium' ? ['free'] : []),
    ...(t.data.pricing === 'paid' || t.data.pricing === 'freemium' ? ['paid'] : []),
    ...(t.data.open_source ? ['open-source'] : []),
    ...t.data.tags,
  ];
  tagNames.set('free', 'Free').set('paid', 'Paid').set('open-source', 'Open source');
  /** The buttons at the top. Within a row any may match, between rows all must. */
  const filters = [
    { name: 'Runs on', key: 'on', options: Object.keys(PLATFORM_NAMES).filter((p) => tools.some((t) => t.data.platforms.includes(p as never))).map((id) => ({ id, name: PLATFORM_NAMES[id] })) },
    { name: 'License', key: 'tag', options: ['free', 'open-source', 'paid'].map((id) => ({ id, name: tagNames.get(id)! })) },
    { name: 'Made for', key: 'tag', options: tags.filter((t) => t.data.featured).map((t) => ({ id: t.id, name: t.data.name })) },
  ];

  return { tools, categories, tagNames, tagsOf, filters, releases: releases as Record<string, Release> };
}
