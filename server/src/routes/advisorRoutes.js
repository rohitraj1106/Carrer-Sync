import { Router } from "express";

import { advisorChatSchema, chat, deleteSession, getSession, listSessions, sessionIdSchema } from "../controllers/advisorController.js";
import { requireAuth } from "../middleware/authMiddleware.js";
import { validate } from "../middleware/validate.js";

/**
 * Advisor routes:
 * POST /chat, GET /sessions, GET /sessions/:id, DELETE /sessions/:id
 */
export const advisorRoutes = Router();

advisorRoutes.use(requireAuth);
advisorRoutes.post("/chat", validate({ body: advisorChatSchema }), chat);
advisorRoutes.get("/sessions", listSessions);
advisorRoutes.get("/sessions/:id", validate({ params: sessionIdSchema }), getSession);
advisorRoutes.delete("/sessions/:id", validate({ params: sessionIdSchema }), deleteSession);
