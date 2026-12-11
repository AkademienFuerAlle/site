import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const text = z.string().trim().min(1);
const website = z.url({ protocol: /^https?$/ });
const akademien = defineCollection({
  loader: glob({ base: './src/content/akademien', pattern: '*.json' }),
  schema: z.strictObject({
    name: text,
    beschreibung: text,
    zielgruppe: text,
    veranstalter: text,
    website: website.optional(),
    // feste Erkennungsfarbe je Akademie für die Punkte in Listen und auf der Akademieseite
    farbe: z.enum(['tuerkis', 'lila', 'gelb', 'minze', 'violett']).default('tuerkis'),
  }),
});

const edition = z.object({
  akademie: reference('akademien'),
  veranstalter: text,
  quelle: text,
  website: website.optional(),
  hinweis: text.optional(),
});
const termine = defineCollection({
  loader: glob({ base: './src/content/termine', pattern: '*.json' }),
  schema: z.discriminatedUnion('status', [
    edition.extend({
      status: z.literal('fest'),
      beginn: z.iso.date(),
      ende: z.iso.date(),
      ort: text,
    }).strict(),
    edition.extend({
      status: z.literal('verschoben'),
      jahr: z.number().int().positive(),
      hinweis: text,
    }).strict(),
  ]).refine(e => e.status !== 'fest' || e.ende >= e.beginn, {
    message: 'Das Ende muss am oder nach dem Beginn liegen.',
  }),
});

export const collections = { akademien, termine };
