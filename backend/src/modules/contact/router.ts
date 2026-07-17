import { Router } from "express";
import { authenticate } from "../../shared/middleware/auth";
import { validateRequest } from "../../shared/middleware/validate";
import {
  updateContactSectionSchema,
  createSubmissionSchema,
} from "./validation";
import * as contactController from "./controller";

const router = Router();

router.get("/", contactController.getContactSection);
router.put("/", authenticate, validateRequest(updateContactSectionSchema), contactController.updateContactSection);

router.post("/submit", validateRequest(createSubmissionSchema), contactController.createSubmission);
router.get("/submissions", authenticate, contactController.getSubmissions);

export default router;
