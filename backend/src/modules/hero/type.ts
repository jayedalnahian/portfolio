import type { z } from "zod";
import type { updateHeroSchema } from "./validation";

export type UpdateHeroInput = z.infer<typeof updateHeroSchema>;
