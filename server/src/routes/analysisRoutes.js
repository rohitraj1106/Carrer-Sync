import { Router } from "express";

import { analysisIdSchema, createAnalysis, createAnalysisSchema, deleteAnalysis, getAnalysis, getRoadmap, listAnalyses } from "../controllers/analysisController.js";
import { requireAuth } from "../middleware/authMiddleware.js";
import { validate } from "../middleware/validate.js";

/**
 * Analysis routes:
 * POST /, GET /, GET /:id, DELETE /:id, GET /:id/roadmap
 */
export const analysisRoutes = Router();

analysisRoutes.use(requireAuth);
analysisRoutes.post("/", validate({ body: createAnalysisSchema }), createAnalysis);
analysisRoutes.get("/", listAnalyses);
analysisRoutes.get("/:id", validate({ params: analysisIdSchema }), getAnalysis);
analysisRoutes.delete("/:id", validate({ params: analysisIdSchema }), deleteAnalysis);
analysisRoutes.get("/:id/roadmap", validate({ params: analysisIdSchema }), getRoadmap);
