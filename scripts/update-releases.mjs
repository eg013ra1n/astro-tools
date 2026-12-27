// Writes data/releases.json: the latest stable release of every tool that has a `repo` field.
// GITHUB_TOKEN is optional; without it GitHub allows 60 requests an hour.
import { readFile, writeFile } from 'node:fs/promises';
import { readTools } from './tools.mjs';

const file = new URL('../data/releases.json', import.meta.url);
const old = JSON.parse(await readFile(file, 'utf8'));
const isTest = (tag) => /(^|[-._\d])(dev|alpha|beta|nightly|preview|snapshot|rc)(?![a-z])/i.test(tag);
const clean = (tag) => tag.replace(/^(version|release|v)[-_ ]?(?=\d)/i, '');

async function get(url, headers = {}) {
  const r = await fetch(url, { headers: { 'User-Agent': 'astro-tools-catalog', ...headers }, signal: AbortSignal.timeout(20000) });
  if (!r.ok) throw new Error(`${r.status} from ${url}`);
  return r.json();
}
async function latest(repo) {
  const [host, path] = repo.split(':');
  if (host === 'github') {
    const token = process.env.GITHUB_TOKEN;
    const list = await get(`https://api.github.com/repos/${path}/releases?per_page=30`, token ? { Authorization: `Bearer ${token}` } : {});
    const r = list.find((x) => !x.draft && !x.prerelease && !isTest(x.tag_name));
    return r && { version: clean(r.tag_name), date: r.published_at.slice(0, 10), url: r.html_url };
  }
  const list = await get(`https://gitlab.com/api/v4/projects/${encodeURIComponent(path)}/releases?per_page=30`);
  const r = list.find((x) => !x.upcoming_release && !isTest(x.tag_name));
  return r && { version: clean(r.tag_name), date: r.released_at.slice(0, 10), url: r._links.self };
}

const next = {};
let failed = 0, asked = 0;
for (const t of await readTools()) {
  if (!t.repo) continue;
  asked++;
  try {
    const r = await latest(t.repo);
    if (r) next[t.id] = r;
    console.log(`${t.id}: ${r ? `${r.version} (${r.date})` : 'no stable release'}`);
  } catch (e) {
    // Keep the version we knew: a network error must not erase it.
    failed++;
    if (old[t.id]) next[t.id] = old[t.id];
    console.error(`${t.id}: ${e.message}`);
  }
}
await writeFile(file, `${JSON.stringify(next, null, 2)}\n`);
if (failed && failed === asked) process.exitCode = 1;
