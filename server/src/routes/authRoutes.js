import { Router } from "express";

import { login, loginSchema, me, register, registerSchema, updateMe } from "../controllers/authController.js";
import { requireAuth } from "../middleware/authMiddleware.js";
import { validate } from "../middleware/validate.js";

/**
 * Auth routes:
 * POST /register, POST /login, GET /me, PATCH /me
 */
export const authRoutes = Router();

authRoutes.post("/register", validate({ body: registerSchema }), register);
authRoutes.post("/login", validate({ body: loginSchema }), login);
authRoutes.get("/me", requireAuth, me);
authRoutes.patch("/me", requireAuth, updateMe);
