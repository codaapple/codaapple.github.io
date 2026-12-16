import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  // Der Dateiname wird zur Adresse: hallo-welt.md → /blog/hallo-welt/
  loader: glob({ pattern: '*.md', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      titel: z.string(),
      kurz: z.string(),
      datum: z.coerce.date(),
      sprache: z.enum(['de', 'en']).default('de'),
      // Dateiname der Übersetzung, ohne .md
      uebersetzung: z.string().optional(),
      bild: image().optional(),
      hinweis: z.string().optional(),
      // true = nur bei "npm run dev" sichtbar, geht nicht online
      entwurf: z.boolean().default(false),
    }),
});

export const collections = { blog };
