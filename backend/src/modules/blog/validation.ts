import { z } from "zod";

const slugRegex = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const createBlogPostSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(300),
  slug: z
    .string()
    .regex(slugRegex, "Slug must be lowercase kebab-case (e.g. my-post-title)")
    .max(200),
  coverImageUrl: z.string().url("Cover image URL must be a valid URL").optional().nullable(),
  content: z.string().min(1, "Content is required").max(100000),
  tags: z.array(z.string().trim().max(50)).max(10).optional().default([]),
  isPublished: z.boolean().default(false).optional(),
});

export const updateBlogPostSchema = z.object({
  title: z.string().trim().min(1).max(300).optional(),
  slug: z
    .string()
    .regex(slugRegex, "Slug must be lowercase kebab-case")
    .max(200)
    .optional(),
  coverImageUrl: z.string().url("Cover image URL must be a valid URL").optional().nullable(),
  content: z.string().min(1).max(100000).optional(),
  tags: z.array(z.string().trim().max(50)).max(10).optional(),
  isPublished: z.boolean().optional(),
});
