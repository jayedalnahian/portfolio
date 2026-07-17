import type { z } from "zod";
import type {
  updateContactSectionSchema,
  createSubmissionSchema,
} from "./validation";

export type UpdateContactSectionInput = z.infer<typeof updateContactSectionSchema>;
export type CreateSubmissionInput = z.infer<typeof createSubmissionSchema>;
