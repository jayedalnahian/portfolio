import { z } from "zod";

const orderSchema = z.number().int().min(0).optional();

export const createSocialLinkSchema = z.object({
  platform: z.string().trim().min(1, "Platform is required").max(50),
  url: z.string().url("URL must be a valid URL"),
  icon: z.string().trim().min(1, "Icon is required"),
  order: orderSchema,
});

export const updateSocialLinkSchema = z.object({
  platform: z.string().trim().min(1).max(50).optional(),
  url: z.string().url("URL must be a valid URL").optional(),
  icon: z.string().trim().min(1).optional(),
  order: orderSchema,
});
