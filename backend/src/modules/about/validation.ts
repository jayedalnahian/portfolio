import { z } from "zod";

export const updateAboutSchema = z.object({
  content: z.string().trim().min(1, "Content is required"),
});

export type UpdateAboutInput = z.infer<typeof updateAboutSchema>;
