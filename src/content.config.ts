import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { resourceSchema } from './lib/schema';

const resources = defineCollection({
  loader: glob({
    base: './content/resources',
    pattern: '*.md',
    // Keep the exact filename stem, regardless of casing or a `slug` field.
    generateId: ({ entry }) => entry.replace(/\.md$/, ''),
  }),
  schema: resourceSchema,
});

export const collections = { resources };
