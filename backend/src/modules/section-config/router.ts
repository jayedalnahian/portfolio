import { Router } from "express";
import { authenticate } from "../../shared/middleware/auth";
import { validateRequest } from "../../shared/middleware/validate";
import { batchUpdateSectionConfigSchema } from "./validation";
import * as controller from "./controller";

const router = Router();

router.get("/", controller.getAllConfigs);
router.put("/", authenticate, validateRequest(batchUpdateSectionConfigSchema), controller.batchUpdate);

export default router;
