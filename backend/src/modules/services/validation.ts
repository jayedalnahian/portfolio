import { z } from "zod";

const orderSchema = z.number().int().min(0).optional();

export const createServiceSchema = z.object({
  title: z.string().trim().min(1, "Title is required"),
  description: z.string().trim().min(1, "Description is required").max(1000, "Description must be at most 1000 characters"),
  icon: z.string().trim().min(1, "Icon is required"),
  order: orderSchema,
});

export const updateServiceSchema = z.object({
  title: z.string().trim().min(1).optional(),
  description: z.string().trim().min(1).max(1000).optional(),
  icon: z.string().trim().min(1).optional(),
  order: orderSchema,
});
