import { z } from "zod";

const orderSchema = z.number().int().min(0).optional();

const baseFields = {
  name: z.string().trim().min(1, "Name is required"),
  icon: z.string().trim().optional().nullable(),
  category: z.string().trim().min(1, "Category is required"),
  order: orderSchema,
};

export const createTechArsenalItemSchema = z.object(baseFields);

export const updateTechArsenalItemSchema = z.object({
  name: baseFields.name.optional(),
  icon: baseFields.icon,
  category: baseFields.category.optional(),
  order: orderSchema,
});
