import { z } from "zod";

export const updateFooterSchema = z.object({
  copyrightText: z.string().trim().min(1, "Copyright text is required"),
  showFooter: z.boolean().default(true).optional(),
});
