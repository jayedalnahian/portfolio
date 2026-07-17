import { Router } from "express";
import { authenticate } from "../../shared/middleware/auth";
import { validateRequest } from "../../shared/middleware/validate";
import { updateHeroSchema } from "./validation";
import * as heroController from "./controller";

const router = Router();

router.get("/", heroController.getHero);
router.put("/", authenticate, validateRequest(updateHeroSchema), heroController.updateHero);

export default router;
