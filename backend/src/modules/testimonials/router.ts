import { Router } from "express";
import { authenticate } from "../../shared/middleware/auth";
import { validateRequest } from "../../shared/middleware/validate";
import { createTestimonialSchema, updateTestimonialSchema } from "./validation";
import * as controller from "./controller";

const router = Router();

router.get("/", controller.getAllItems);
router.get("/:id", controller.getItemById);

router.post("/", authenticate, validateRequest(createTestimonialSchema), controller.createItem);
router.put("/:id", authenticate, validateRequest(updateTestimonialSchema), controller.updateItem);
router.delete("/:id", authenticate, controller.deleteItem);

export default router;
