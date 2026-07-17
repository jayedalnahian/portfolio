import type { z } from "zod";
import type { updateAboutSchema } from "./validation";

export type UpdateAboutInput = z.infer<typeof updateAboutSchema>;
