import { Router } from "express";

import { listRecommendations, recommendationQuerySchema } from "../controllers/recommendationController.js";
import { requireAuth } from "../middleware/authMiddleware.js";
import { validate } from "../middleware/validate.js";

/**
 * Recommendation routes:
 * GET /?skills=Python,SQL&limit=3
 */
export const recommendationRoutes = Router();

recommendationRoutes.use(requireAuth);
recommendationRoutes.get("/", validate({ query: recommendationQuerySchema }), listRecommendations);
