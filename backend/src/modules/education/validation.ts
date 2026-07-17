import { z } from "zod";

const orderSchema = z.number().int().min(0).optional();

export const createEducationSchema = z.object({
  institution: z.string().trim().min(1, "Institution is required"),
  degree: z.string().trim().min(1, "Degree is required"),
  duration: z.string().trim().min(1, "Duration is required"),
  result: z.string().trim().optional().nullable(),
  order: orderSchema,
});

export const updateEducationSchema = z.object({
  institution: z.string().trim().min(1).optional(),
  degree: z.string().trim().min(1).optional(),
  duration: z.string().trim().min(1).optional(),
  result: z.string().trim().optional().nullable(),
  order: orderSchema,
});
