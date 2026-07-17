import type { z } from "zod";
import type { createEducationSchema, updateEducationSchema } from "./validation";

export type CreateEducationInput = z.infer<typeof createEducationSchema>;
export type UpdateEducationInput = z.infer<typeof updateEducationSchema>;
