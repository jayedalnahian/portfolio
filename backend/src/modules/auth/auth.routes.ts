import { Router } from "express";
import { login, refresh, logout, me } from "./auth.controller";
import { validateRequest } from "../../shared/middleware/validate";
import { loginSchema } from "./auth.schema";
import { authenticate } from "../../shared/middleware/auth";

const router = Router();

router.post("/login", validateRequest(loginSchema), login);
router.post("/refresh", refresh);
router.post("/logout", logout);
router.get("/me", authenticate, me);

export default router;
