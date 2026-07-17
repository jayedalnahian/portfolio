import { z } from "zod";

const orderSchema = z.number().int().min(0).optional();

const projectDetailSchema = z.object({
  mainTechStack: z.array(z.string().trim()).optional().default([]),
  briefDescription: z.string().trim().min(1, "Brief description is required").max(2000),
  liveUrl: z.string().url("Live URL must be a valid URL").optional().nullable(),
  githubClientUrl: z.string().url("GitHub URL must be a valid URL").optional().nullable(),
  challengesFaced: z.string().trim().max(5000).optional().nullable(),
  futureImprovements: z.string().trim().max(5000).optional().nullable(),
});

export const createProjectSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(200),
  thumbnailUrl: z.string().url("Thumbnail URL must be a valid URL").optional().nullable(),
  techTags: z.array(z.string().trim()).optional().default([]),
  isPublished: z.boolean().default(true).optional(),
  order: orderSchema,
  detail: projectDetailSchema.optional(),
});

export const updateProjectSchema = z.object({
  title: z.string().trim().min(1).max(200).optional(),
  thumbnailUrl: z.string().url("Thumbnail URL must be a valid URL").optional().nullable(),
  techTags: z.array(z.string().trim()).optional(),
  isPublished: z.boolean().optional(),
  order: orderSchema,
  detail: projectDetailSchema.optional(),
});
