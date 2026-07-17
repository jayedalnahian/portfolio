import { Router } from "express";
import { authenticate } from "../../shared/middleware/auth";
import { validateRequest } from "../../shared/middleware/validate";
import { updateAboutSchema } from "./validation";
import * as aboutController from "./controller";

const router = Router();

router.get("/", aboutController.getAbout);
router.put("/", authenticate, validateRequest(updateAboutSchema), aboutController.updateAbout);

export default router;
