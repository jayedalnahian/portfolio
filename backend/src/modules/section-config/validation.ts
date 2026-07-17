import { z } from "zod";
import { SectionKey } from "@prisma/client";

const sectionKeyValues = Object.values(SectionKey) as [string, ...string[]];

const sectionConfigItemSchema = z.object({
  sectionKey: z.enum(sectionKeyValues as [string, ...string[]], {
    errorMap: () => ({ message: "Invalid section key" }),
  }),
  isVisible: z.boolean().optional(),
  order: z.number().int().min(0).optional(),
});

export const batchUpdateSectionConfigSchema = z
  .array(sectionConfigItemSchema)
  .min(1, "At least one section config item is required");
