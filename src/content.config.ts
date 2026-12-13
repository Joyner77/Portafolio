import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    lang: z.enum(['es', 'en']),
    projectSlug: z.string(),
    title: z.string(),
    summary: z.string(),
    category: z.enum(['fullstack', 'frontend', 'backend', 'tools']),
    year: z.string(),
    featured: z.boolean().default(false),
    order: z.number().default(99),
    status: z.enum(['production', 'open-source', 'prototype']).default('production'),
    metrics: z.string().optional(),
    stack: z.array(z.string()),
    repoUrl: z.string().url().optional(),
    demoUrl: z.string().url().optional(),
  }),
});

export const collections = { projects };
