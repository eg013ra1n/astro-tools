import type { APIContext } from 'astro';
import { loadCatalog } from '../lib/catalog';
import { slug } from '../lib/galaxy';

export async function GET({ site }: APIContext) {
  const { tools, categories } = await loadCatalog();
  const paths = ['', ...categories.map((c) => `${c.id}/`), ...tools.flatMap((t) => [`${t.id}/`, ...t.data.modules.filter((m) => m.modules).map((m) => `${t.id}/${slug(m.name)}/`)])];
  const urls = paths.map((p) => `<url><loc>${new URL(p, site)}</loc></url>`);
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join('')}</urlset>`, { headers: { 'content-type': 'application/xml' } });
}
