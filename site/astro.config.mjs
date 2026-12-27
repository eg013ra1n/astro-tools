// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://tools.artfrom.space',
  // Plain code blocks: highlighting would need inline styles, which src/lib/catalog.ts does not allow.
  markdown: { syntaxHighlight: false },
  // Tool files and data live one level up, next to this folder.
  vite: { server: { fs: { allow: ['..'] } } },
});
