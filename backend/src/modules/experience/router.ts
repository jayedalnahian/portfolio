import { Router } from "express";
import { authenticate } from "../../shared/middleware/auth";
import { validateRequest } from "../../shared/middleware/validate";
import { createExperienceSchema, updateExperienceSchema } from "./validation";
import * as controller from "./controller";

const router = Router();

router.get("/", controller.getAllItems);
router.get("/:id", controller.getItemById);

router.post("/", authenticate, validateRequest(createExperienceSchema), controller.createItem);
router.put("/:id", authenticate, validateRequest(updateExperienceSchema), controller.updateItem);
router.delete("/:id", authenticate, controller.deleteItem);

export default router;
