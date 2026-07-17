import type { z } from "zod";
import type { createTestimonialSchema, updateTestimonialSchema } from "./validation";

export type CreateTestimonialInput = z.infer<typeof createTestimonialSchema>;
export type UpdateTestimonialInput = z.infer<typeof updateTestimonialSchema>;
