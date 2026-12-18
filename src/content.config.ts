import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Projects — one Markdown file per showcase project in src/content/projects/.
 * Files starting with "_" (e.g. _template.md) are ignored.
 * Rules: no GitHub/source links (live demo only); never list FixMyCity.
 */
const projects = defineCollection({
  loader: glob({ pattern: '[^_]*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      outcome: z.string().max(120),
      order: z.number().int(),
      tint: z.enum(['accent', 'ochre', 'clay', 'sage']).default('accent'),
      problem: z.string(),
      approach: z.string(),
      result: z.string(),
      stack: z.array(z.string()).min(1),
      liveUrl: z.url().optional(),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      draft: z.boolean().default(false),
    }),
});

export const collections = { projects };
