import { Router } from "express";
import { authenticate } from "../../shared/middleware/auth";
import { validateRequest } from "../../shared/middleware/validate";
import { createBlogPostSchema, updateBlogPostSchema } from "./validation";
import * as controller from "./controller";

const router = Router();

router.get("/", controller.getAllPosts);
router.get("/:slug", controller.getPostBySlug);

router.post("/", authenticate, validateRequest(createBlogPostSchema), controller.createPost);
router.put("/:id", authenticate, validateRequest(updateBlogPostSchema), controller.updatePost);
router.delete("/:id", authenticate, controller.deletePost);

export default router;
