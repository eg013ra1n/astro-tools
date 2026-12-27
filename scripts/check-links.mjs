// Checks every link in tools/. Prints a Markdown report and exits with 1 when a link is broken.
// 403, 429 and 5xx are listed apart: sites often answer them to scripts while people get the page.
import { readTools } from './tools.mjs';

const links = new Map();
const add = (url, id) => links.set(url, [...new Set([...(links.get(url) ?? []), id])]);
for (const t of await readTools()) {
  for (const u of Object.values(t.links ?? {})) add(u, t.id);
  for (const v of [...(t.videos ?? []), ...(t.features ?? []), ...(t.modules ?? []).flatMap((m) => [m, ...(m.modules ?? [])])]) if (v.url) add(v.url, t.id);
  for (const [, u] of t.body.matchAll(/\]\((https?:\/\/[^)\s]+)\)/g)) add(u, t.id);
}

async function check(url) {
  for (let turn = 0; ; turn++) {
    try {
      const r = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (compatible; astro-tools-catalog link check)' }, signal: AbortSignal.timeout(25000) });
      await r.body?.cancel();
      if (r.ok) return null;
      if (r.status < 500 || turn) return { status: String(r.status), broken: [404, 410].includes(r.status) };
    } catch (e) {
      if (turn) return { status: e.cause?.code ?? e.name, broken: e.cause?.code === 'ENOTFOUND' };
    }
    await new Promise((ok) => setTimeout(ok, 3000));
  }
}

const queue = [...links], bad = [];
await Promise.all(Array.from({ length: 8 }, async () => {
  for (let next; (next = queue.pop());) {
    const r = await check(next[0]);
    if (r) bad.push({ url: next[0], ids: next[1], ...r });
  }
}));
const list = (l) => l.sort((a, b) => a.url.localeCompare(b.url)).map((b) => `- ${b.url} (${b.status}) in ${b.ids.join(', ')}`).join('\n');
const broken = bad.filter((b) => b.broken), unsure = bad.filter((b) => !b.broken);
console.log(`Checked ${links.size} links.`);
if (broken.length) console.log(`\n## Broken\n\n${list(broken)}`);
if (unsure.length) console.log(`\n## Could not check\n\nOpen these in a browser.\n\n${list(unsure)}`);
process.exitCode = broken.length ? 1 : 0;
