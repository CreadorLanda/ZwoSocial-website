import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One Markdown file per article per language: src/content/articles/<lang>/<slug>.md
// `key` is shared by the translations of the same article, so each page can
// link to its other-language version (hreflang and the language switch).
const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string().max(70),
    description: z.string().min(70).max(170),
    lang: z.enum(['en', 'pt']),
    slug: z.string().regex(/^[a-z0-9-]+$/),
    key: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    /** Questions answered at the end of the article, also sent as FAQPage JSON-LD. */
    faq: z.array(z.object({ q: z.string().min(10).max(160), a: z.string().min(20).max(500) })).default([]),
  }),
});

export const collections = { articles };
