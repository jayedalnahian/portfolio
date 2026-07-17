import type { z } from "zod";
import type { createSocialLinkSchema, updateSocialLinkSchema } from "./validation";

export type CreateSocialLinkInput = z.infer<typeof createSocialLinkSchema>;
export type UpdateSocialLinkInput = z.infer<typeof updateSocialLinkSchema>;
