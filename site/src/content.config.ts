import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { parse } from 'yaml';

export const PLATFORMS = ['windows', 'macos', 'linux', 'web', 'ios', 'android'] as const;

/** Reads a YAML map and remembers the order of its entries, which Astro itself does not keep. */
const ordered = (path: string) => file(path, {
  parser: (text) => Object.fromEntries(
    Object.entries(parse(text) as Record<string, object>).map(([id, v], order) => [id, { ...v, order }])),
});

const categories = defineCollection({
  loader: ordered('../categories.yml'),
  schema: z.strictObject({
    order: z.number(),
    name: z.string(),
    about: z.string(),
    groups: z.record(z.string(), z.string()),
    galaxy: z.strictObject({
      type: z.enum(['grand-design', 'multi-arm', 'flocculent', 'barred', 'dusty', 'ring', 'elliptical']),
      x: z.number().min(0).max(1),
      y: z.number().min(0).max(1),
      size: z.number().min(0.05).max(0.5),
      tilt: z.number().min(0.03).max(1),
      angle: z.number(),
      color: z.tuple([z.number(), z.number(), z.number()]),
      companions: z.number().int().min(0).max(3).optional(),
      seed: z.number().int().optional(),
    }),
  }),
});

const tags = defineCollection({
  loader: ordered('../tags.yml'),
  schema: z.strictObject({ order: z.number(), name: z.string(), featured: z.boolean() }),
});

const url = z.url({ protocol: /^https?$/ });

const feature = {
  name: z.string().max(40),
  about: z.string().max(90),
  url: url.optional(),
  tool: z.string().optional(), // it has its own folder in tools/
};
// add-on: installed separately, built-in: a plug-in that ships with the program. A category of modules has neither.
const module = { ...feature, kind: z.enum(['built-in', 'add-on']).optional() };

const tools = defineCollection({
  loader: glob({ base: '../tools', pattern: '*/index.md', generateId: ({ entry }) => entry.split('/')[0] }),
  // strictObject: a misspelled field fails the build instead of being ignored.
  schema: ({ image }) =>
    z.strictObject({
      name: z.string(),
      summary: z.string().max(90),
      category: z.string(),
      group: z.string(),
      also: z.array(z.string()).default([]),
      platforms: z.array(z.enum(PLATFORMS)).min(1),
      pricing: z.enum(['free', 'freemium', 'paid']).optional(),
      price_note: z.string().optional(),
      open_source: z.boolean().default(false),
      license: z.string().optional(),
      status: z.enum(['active', 'dormant', 'discontinued']),
      tags: z.array(z.string()).default([]),
      links: z.strictObject({
        website: url,
        download: url.optional(),
        docs: url.optional(),
        source: url.optional(),
        forum: url.optional(),
      }),
      repo: z.string().regex(/^(github|gitlab):[\w.-]+\/[\w.-]+$/).optional(),
      videos: z.array(z.strictObject({ title: z.string().max(70), url, by: z.string().optional(), minutes: z.number().int().positive().optional(), year: z.number().int().min(2005).optional() })).default([]),
      logo: image().optional(),
      screenshots: z.array(z.strictObject({ src: image(), alt: z.string() })).default([]),
      alternatives: z.array(z.string()).default([]),
      works_with: z.array(z.string()).default([]),
      // What the program does by itself. Listed on its page and found by the search, but not drawn on the map.
      features: z.array(z.strictObject(feature)).default([]),
      // What plugs into the program: the planets of the star.
      // A planet is mostly a category, such as polar alignment, and its modules are the moons.
      modules: z.array(z.strictObject({ ...module, modules: z.array(z.strictObject(module)).min(1).optional() })).default([]),
      verified: z.date().optional(),
    }),
});

export const collections = { categories, tags, tools };
