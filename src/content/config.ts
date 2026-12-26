import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.string(),
    tags: z.array(z.string()),
    heroImage: z.string(),
    author: z.object({
      name: z.string(),
      title: z.string(),
      avatar: z.string(),
      bio: z.string(),
    }),
    readingTime: z.string(),
    featured: z.boolean().default(false),
    takeaways: z.array(z.string()).default([]),
    faqs: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    video: z.object({
      src: z.string().optional(), embedUrl: z.string().optional(), poster: z.string(),
      title: z.string(), description: z.string(), duration: z.string().optional(),
      uploadDate: z.string(), transcript: z.string().optional(),
    }).optional(),
  }),
});

export const collections = { blog };
