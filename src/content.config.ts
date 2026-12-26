import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    tags: z.array(z.string()),
    image: z.string(),
    imageAlt: z.string(),
    featured: z.boolean().default(false),
    order: z.number().default(0),
    placeholder: z.boolean().default(true),
  }),
});

export const collections = { projects };
