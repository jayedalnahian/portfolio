import { z } from "zod";

const levelSchema = z
  .number()
  .int()
  .min(0, "Level must be at least 0")
  .max(100, "Level must be at most 100");

const orderSchema = z
  .number()
  .int()
  .min(0, "Order must be at least 0")
  .optional();

export const createSkillSchema = z.object({
  name: z.string().trim().min(1, "Name is required"),
  icon: z.string().trim().optional().nullable(),
  category: z.string().trim().min(1, "Category is required"),
  level: levelSchema.default(50),
  order: orderSchema,
});

export const updateSkillSchema = z.object({
  name: z.string().trim().min(1, "Name is required").optional(),
  icon: z.string().trim().optional().nullable(),
  category: z.string().trim().min(1, "Category is required").optional(),
  level: levelSchema.optional(),
  order: orderSchema,
});
