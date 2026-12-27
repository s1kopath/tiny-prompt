import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const promptType = z.enum([
  'general',
  'coding-agent',
  'research',
  'writing',
  'product-planning',
  'qa',
]);

const promptStatus = z.enum(['draft', 'tested', 'starter']);

export const collections = {
  prompts: defineCollection({
    loader: glob({ pattern: '**/[^_]*.md', base: './prompts' }),
    schema: z.object({
        title: z.string().min(1),
        description: z.string().min(1),
        category: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
        subcategory: z
          .string()
          .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
          .optional(),
        type: promptType,
        difficulty: z.enum(['beginner', 'intermediate', 'advanced']).optional(),
        tools: z.array(z.string().min(1)).default([]),
        tags: z.array(z.string().min(1)).default([]),
        featured: z.boolean().default(false),
        status: promptStatus.default('draft'),
        updated: z.coerce.date().optional(),
      }),
  }),
};
