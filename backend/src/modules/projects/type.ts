import type { z } from "zod";
import type { createProjectSchema, updateProjectSchema } from "./validation";

export type CreateProjectInput = z.infer<typeof createProjectSchema>;
export type UpdateProjectInput = z.infer<typeof updateProjectSchema>;
