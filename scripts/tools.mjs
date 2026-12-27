// Reads the front matter of every tool file. Run scripts from the repository root.
import { readdir, readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';

const { parse } = createRequire(new URL('../site/package.json', import.meta.url))('yaml');

export async function readTools() {
  const root = new URL('../tools/', import.meta.url);
  const dirs = (await readdir(root, { withFileTypes: true })).filter((d) => d.isDirectory()).map((d) => d.name).sort();
  return Promise.all(dirs.map(async (id) => {
    const text = await readFile(new URL(`${id}/index.md`, root), 'utf8');
    const [, head, body] = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/) ?? [];
    if (!head) throw new Error(`tools/${id}/index.md has no front matter`);
    return { id, body, ...parse(head) };
  }));
}
