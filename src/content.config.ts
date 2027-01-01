import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Expandable Content Collections for future growth.
 * Add Markdown/JSON entries into the matching folder under `src/content/`
 * without restructuring page templates.
 *
 * Honesty Guardrail:
 * - `testimonials` stays empty until real verified client feedback is supplied.
 * - `certifications` stays empty until real verified documents are supplied.
 */

const products = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/products' }),
  schema: ({ image }) =>
    z.object({
      slug: z.string(),
      order: z.number().default(0),
      nameEn: z.string(),
      nameMr: z.string(),
      categoryEn: z.string(),
      categoryMr: z.string(),
      image: image().optional(),
      imageAltEn: z.string().optional(),
      imageAltMr: z.string().optional(),
      featured: z.boolean().default(true),
    }),
});

const catalogues = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/catalogues' }),
  schema: z.object({
    titleEn: z.string(),
    titleMr: z.string(),
    fileUrl: z.string(),
    updatedAt: z.coerce.date().optional(),
    published: z.boolean().default(false),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      locale: z.enum(['en', 'mr']).default('en'),
      publishDate: z.coerce.date(),
      coverImage: image().optional(),
      draft: z.boolean().default(true),
    }),
});

const testimonials = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/testimonials' }),
  schema: z.object({
    authorName: z.string(),
    company: z.string(),
    country: z.string(),
    quoteEn: z.string(),
    quoteMr: z.string().optional(),
    verified: z.boolean().default(false),
  }),
});

const markets = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/markets' }),
  schema: z.object({
    countryEn: z.string(),
    countryMr: z.string(),
    regionEn: z.string(),
    regionMr: z.string(),
    status: z.enum(['served', 'targeted', 'served_or_targeted']).default('served_or_targeted'),
    order: z.number().default(0),
  }),
});

const certifications = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/certifications' }),
  schema: z.object({
    name: z.string(),
    issuingBody: z.string(),
    referenceNumber: z.string().optional(),
    validUntil: z.coerce.date().optional(),
    verified: z.boolean().default(false),
  }),
});

export const collections = {
  products,
  catalogues,
  blog,
  testimonials,
  markets,
  certifications,
};
