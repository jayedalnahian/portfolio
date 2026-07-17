import type { z } from "zod";
import type { batchUpdateSectionConfigSchema } from "./validation";

export type SectionConfigItem = z.infer<typeof batchUpdateSectionConfigSchema>[number];
export type BatchUpdateInput = z.infer<typeof batchUpdateSectionConfigSchema>;
