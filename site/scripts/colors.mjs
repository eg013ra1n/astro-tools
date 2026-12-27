#!/usr/bin/env node
// Checks the rules of COLORS.md that a machine can check: every color comes from src/styles/tokens.css,
// the allowed pairs have enough contrast, and gold and blue stay apart for color-blind eyes.
import { readdirSync, readFileSync } from 'node:fs';

const root = new URL('../src/', import.meta.url), mistakes = [];
for (const file of readdirSync(root, { recursive: true }).filter((f) => /\.(astro|ts|css)$/.test(f) && !/tokens\.css$/.test(f)))
  readFileSync(new URL(file, root), 'utf8').split('\n').forEach((line, i) => {
    const color = line.replace(/href="#[^"]*"|\(['"`]#[\w-]+/g, '').match(/#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})\b(?![\w-])|\b(?:rgb|hsl)a?\(/i);
    if (color) mistakes.push(`src/${file}:${i + 1}: "${color[0]}" is a color. Use a token from src/styles/tokens.css`);
  });

const tokens = Object.fromEntries([...readFileSync(new URL('styles/tokens.css', root), 'utf8').matchAll(/--([\w-]+):\s*(#[0-9a-f]{6})/gi)].map((m) => [m[1], m[2]]));
const light = (name) => {
  if (!tokens[name]) throw new Error(`tokens.css has no --${name}`);
  return [1, 3, 5].map((i) => parseInt(tokens[name].slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
};
const bright = (name) => { const [r, g, b] = light(name); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const contrast = (a, b) => { const [x, y] = [bright(a), bright(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const TEXT = 4.5, SIGN = 3;
const pairs = [
  ...['hull', 'hull-raised', 'hull-pressed'].flatMap((s) => [['ink', s, TEXT], ['ink-soft', s, TEXT]]),
  ['ink-off', 'hull', TEXT], ['ink-off', 'hull-raised', TEXT], ['ink-on-light', 'action', TEXT], ['ink-on-light', 'action-over', TEXT],
  ['chosen-ink', 'chosen-fill', TEXT], ['chosen-fill', 'hull', TEXT], ['chosen-fill', 'chosen-surface', TEXT], ['ink', 'chosen-surface', TEXT], ['ink-soft', 'chosen-surface', TEXT],
  ['map-ink', 'space', TEXT], ['map-soft', 'space', TEXT], ['chosen-fill', 'space', TEXT], ['disc-ink', 'disc-halo', TEXT], ['disc-soft', 'disc-halo', TEXT], ['disc-off', 'disc-halo', TEXT],
  ...['hull', 'chosen-surface', 'space'].map((s) => ['chosen', s, SIGN]), ['edge', 'hull', SIGN], ['edge', 'hull-raised', SIGN], ['action', 'hull', SIGN],
  ['focus', 'hull', SIGN], ['focus', 'space', SIGN], ['focus-gap', 'action', SIGN], ['focus-gap', 'chosen-fill', SIGN], ['addon', 'space', SIGN], ['builtin', 'space', SIGN],
];
for (const [a, b, least] of pairs) if (contrast(a, b) < least) mistakes.push(`tokens.css: --${a} on --${b} has a contrast of ${contrast(a, b).toFixed(2)}, it needs ${least}`);

// Machado, Oliveira and Fernandes 2009, full severity.
const EYES = {
  protanopia: [[0.152286, 1.052583, -0.204868], [0.114503, 0.786281, 0.099216], [-0.003882, -0.048116, 1.051998]],
  deuteranopia: [[0.367322, 0.860646, -0.227968], [0.280085, 0.672501, 0.047413], [-0.01182, 0.04294, 0.968881]],
  tritanopia: [[1.255528, -0.076749, -0.178779], [-0.078411, 0.930809, 0.147602], [0.004733, 0.691367, 0.3039]],
};
const lab = ([r, g, b]) => {
  const f = (t) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116);
  const [x, y, z] = [(0.4124 * r + 0.3576 * g + 0.1805 * b) / 0.95047, 0.2126 * r + 0.7152 * g + 0.0722 * b, (0.0193 * r + 0.1192 * g + 0.9505 * b) / 1.08883].map(f);
  return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
};
for (const [eyes, m] of Object.entries(EYES)) {
  const [a, b] = ['addon', 'builtin'].map((n) => lab(m.map((row) => Math.min(1, Math.max(0, row.reduce((s, v, i) => s + v * light(n)[i], 0))))));
  const apart = Math.hypot(...a.map((v, i) => v - b[i]));
  if (apart < 40) mistakes.push(`tokens.css: --addon and --builtin look alike with ${eyes} (difference ${apart.toFixed(0)}, it needs 40)`);
}

if (mistakes.length) { console.error(`Colors have mistakes:\n  ${mistakes.join('\n  ')}\nThe rules are in site/COLORS.md.`); process.exit(1); }
console.log(`Colors: ${pairs.length} pairs checked, no stray values`);
