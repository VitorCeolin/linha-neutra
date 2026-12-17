import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    titulo: z.string(),
    resumo: z.string(),
    data: z.coerce.date(),
    categoria: z.enum(['Estudo', 'Obra', 'Artigo', 'Projeto', 'Nota']).default('Estudo'),
    rascunho: z.boolean().default(false),
  }),
});

export const collections = { posts };
