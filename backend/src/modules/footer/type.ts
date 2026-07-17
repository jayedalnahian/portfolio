import type { z } from "zod";
import type { updateFooterSchema } from "./validation";

export type UpdateFooterInput = z.infer<typeof updateFooterSchema>;
