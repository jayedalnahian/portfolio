import { z } from "zod";

export const updateHeroSchema = z.object({
  name: z.string().trim().min(1, "Name is required"),
  designation: z.string().trim().min(1, "Designation is required"),
  shortIntro: z.string().trim().min(1, "Short intro is required"),
  photoUrl: z
    .string()
    .url("Photo URL must be a valid URL")
    .optional()
    .nullable(),
  resumeUrl: z
    .string()
    .url("Resume URL must be a valid URL")
    .optional()
    .nullable(),
});

export type UpdateHeroInput = z.infer<typeof updateHeroSchema>;
