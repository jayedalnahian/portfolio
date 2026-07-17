import { Router } from "express";
import { authenticate } from "../../shared/middleware/auth";
import { validateRequest } from "../../shared/middleware/validate";
import { createProjectSchema, updateProjectSchema } from "./validation";
import * as controller from "./controller";

const router = Router();

router.get("/", controller.getAllProjects);
router.get("/by-id/:id", authenticate, controller.getProjectById);
router.get("/:slug", controller.getProjectBySlug);

router.post("/", authenticate, validateRequest(createProjectSchema), controller.createProject);
router.put("/:id", authenticate, validateRequest(updateProjectSchema), controller.updateProject);
router.delete("/:id", authenticate, controller.deleteProject);

export default router;
