import { z } from "zod";

const orderSchema = z.number().int().min(0).optional();

export const createTestimonialSchema = z.object({
  name: z.string().trim().min(1, "Name is required"),
  designation: z.string().trim().optional().nullable(),
  photoUrl: z.string().url("Photo URL must be a valid URL").optional().nullable(),
  message: z.string().trim().min(1, "Message is required"),
  rating: z.number().int().min(1, "Rating must be at least 1").max(5, "Rating must be at most 5").default(5).optional(),
  order: orderSchema,
});

export const updateTestimonialSchema = z.object({
  name: z.string().trim().min(1).optional(),
  designation: z.string().trim().optional().nullable(),
  photoUrl: z.string().url("Photo URL must be a valid URL").optional().nullable(),
  message: z.string().trim().min(1).optional(),
  rating: z.number().int().min(1).max(5).optional(),
  order: orderSchema,
});
