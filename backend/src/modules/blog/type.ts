import type { z } from "zod";
import type { createBlogPostSchema, updateBlogPostSchema } from "./validation";

export type CreateBlogPostInput = z.infer<typeof createBlogPostSchema>;
export type UpdateBlogPostInput = z.infer<typeof updateBlogPostSchema>;
