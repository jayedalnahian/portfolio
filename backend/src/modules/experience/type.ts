import type { z } from "zod";
import type { createExperienceSchema, updateExperienceSchema } from "./validation";

export type CreateExperienceInput = z.infer<typeof createExperienceSchema>;
export type UpdateExperienceInput = z.infer<typeof updateExperienceSchema>;
