import { z } from "zod";

const orderSchema = z.number().int().min(0).optional();

export const createExperienceSchema = z.object({
  institution: z.string().trim().min(1, "Institution is required"),
  role: z.string().trim().min(1, "Role is required"),
  startDate: z.string().refine((val) => !isNaN(Date.parse(val)), "Start date must be a valid date"),
  endDate: z
    .string()
    .refine((val) => !isNaN(Date.parse(val)), "End date must be a valid date")
    .optional()
    .nullable(),
  description: z.string().trim().min(1, "Description is required").max(2000),
  order: orderSchema,
}).refine(
  (data) => {
    if (data.endDate) {
      return new Date(data.endDate) > new Date(data.startDate);
    }
    return true;
  },
  { message: "End date must be after start date", path: ["endDate"] }
);

export const updateExperienceSchema = z.object({
  institution: z.string().trim().min(1).optional(),
  role: z.string().trim().min(1).optional(),
  startDate: z.string().refine((val) => !isNaN(Date.parse(val)), "Start date must be a valid date").optional(),
  endDate: z
    .string()
    .refine((val) => !isNaN(Date.parse(val)), "End date must be a valid date")
    .optional()
    .nullable(),
  description: z.string().trim().min(1).max(2000).optional(),
  order: orderSchema,
});
