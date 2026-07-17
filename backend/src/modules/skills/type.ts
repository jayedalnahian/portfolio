import type { z } from "zod";
import type { createSkillSchema, updateSkillSchema } from "./validation";

export type CreateSkillInput = z.infer<typeof createSkillSchema>;
export type UpdateSkillInput = z.infer<typeof updateSkillSchema>;
