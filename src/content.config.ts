import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';


// New gallery collection
const gallery = defineCollection({
  loader: glob({ base: './src/content/gallery', pattern: '**/*.{md,mdx}' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string().optional(),
      image: image(), // required image for the art piece
    }),
});

export const collections = { gallery };

