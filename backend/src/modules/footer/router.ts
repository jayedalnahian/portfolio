import { Router } from "express";
import { authenticate } from "../../shared/middleware/auth";
import { validateRequest } from "../../shared/middleware/validate";
import { updateFooterSchema } from "./validation";
import * as footerController from "./controller";

const router = Router();

router.get("/", footerController.getFooter);
router.put("/", authenticate, validateRequest(updateFooterSchema), footerController.updateFooter);

export default router;
