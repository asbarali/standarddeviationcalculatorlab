import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    h1: z.string().optional(),
    description: z.string(),
    silo: z.enum(['standard-deviation', 'averages', 'spread', 'advanced']),
    pubDate: z.coerce.date(),
    updated: z.coerce.date().optional(),
    motif: z.enum(['bell', 'dots', 'box', 'bars', 'scale']).default('bell'),
    kicker: z.string().default('Guide'),
    answer: z.string(),
    tool: z.string().optional(),
    info: z.any(),
    faqs: z.array(z.tuple([z.string(), z.string()])).default([]),
    related: z.array(z.string()).default([]),
  }),
});
export const collections = { guides };
