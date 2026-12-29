import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

export const POST_TAGS = [
  'Projects',
  'Builds',
  'Experiments',
  'Code & AI',
  'Games',
  'Hobbies',
  'Notes',
] as const;

const posts = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/posts' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      tag: z.enum(POST_TAGS),
      excerpt: z.string().optional(),
      heroImage: image().optional(),
      heroAlt: z.string().optional(),
      draft: z.boolean().default(true),
    }),
});

export const collections = { posts };
