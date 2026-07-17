import type { z } from "zod";
import type { createTechArsenalItemSchema, updateTechArsenalItemSchema } from "./validation";

export type CreateTechArsenalItemInput = z.infer<typeof createTechArsenalItemSchema>;
export type UpdateTechArsenalItemInput = z.infer<typeof updateTechArsenalItemSchema>;
