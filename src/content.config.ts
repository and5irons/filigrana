import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const grafico = z.object({
  tipo: z.enum(['barre', 'linea']).default('barre'),
  titolo: z.string(),
  nota: z.string(),
  barre: z.array(z.object({
    nome: z.string(), valore: z.number(), testo: z.string(), forte: z.boolean().default(false),
  })),
});

const articoli = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/articoli' }),
  schema: z.object({
    titolo: z.string(),
    sommario: z.string(),
    data: z.coerce.date(),
    ordine: z.number(),
    tema: z.string(),
    foto: z.string(), // file in public/foto
    alt: z.string(),
    evidenza: z.boolean().default(false),
    numero: z.string(),
    didascalia: z.string(),
    grafico, // apre la pagina
    grafici: z.array(grafico).default([]), // nel testo, dove c'è scritto [[grafico]]
    // Senza almeno una fonte il blog non compila.
    fonti: z.array(z.object({ nome: z.string(), url: z.string().url(), dato: z.string() })).min(1),
    note: z.array(z.string()).default([]),
  }),
});

export const collections = { articoli };
