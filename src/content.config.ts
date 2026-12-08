import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One Markdown file per page. The file path IS the URL: src/content/pages/parks/park-rules.md -> /parks/park-rules
const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    lead: z.string().optional(),
    description: z.string().optional(),
    heroImage: z.string().optional(),
    draft: z.boolean().default(false), // true = text still to be copied from the old site
    sidebar: z.boolean().default(true),
    tripleseat: z.boolean().default(false), // show the Tripleseat request form at the bottom
    bookings: z.boolean().default(false), // show the walkthrough booking button
  }),
});

// Neighborhood News posts: src/content/news/<slug>.md -> /neighborhood-news/<slug>
const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

// Parks, pools and venues: src/content/facilities/<slug>.md -> /facilities/<slug>
const facilities = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/facilities' }),
  schema: z.object({
    title: z.string(),
    type: z.enum(['Pool', 'Venue', 'Park', 'Pocket Park', 'Sports Field', 'Plaza', 'Parkway', 'Garden', 'Dog Park', 'Amphitheater']),
    summary: z.string().optional(),
    address: z.string().optional(),
    reservable: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

export const collections = { pages, news, facilities };
