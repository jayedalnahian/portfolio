import { Router } from "express";
import { authenticate } from "../../shared/middleware/auth";
import { validateRequest } from "../../shared/middleware/validate";
import { createSkillSchema, updateSkillSchema } from "./validation";
import * as skillController from "./controller";

const router = Router();

router.get("/", skillController.getAllSkills);
router.get("/:id", skillController.getSkillById);

router.post(
  "/",
  authenticate,
  validateRequest(createSkillSchema),
  skillController.createSkill
);

router.put(
  "/:id",
  authenticate,
  validateRequest(updateSkillSchema),
  skillController.updateSkill
);

router.delete("/:id", authenticate, skillController.deleteSkill);

export default router;
