import { Router } from "express";

import { advisorRoutes } from "./advisorRoutes.js";
import { analysisRoutes } from "./analysisRoutes.js";
import { authRoutes } from "./authRoutes.js";
import { recommendationRoutes } from "./recommendationRoutes.js";
import { resumeRoutes } from "./resumeRoutes.js";

export const apiRoutes = Router();

apiRoutes.get("/health", (_req, res) => res.json({ success: true, data: { status: "ok" }, message: "CareerSync API is healthy." }));
apiRoutes.use("/auth", authRoutes);
apiRoutes.use("/resumes", resumeRoutes);
apiRoutes.use("/analysis", analysisRoutes);
apiRoutes.use("/recommendations", recommendationRoutes);
apiRoutes.use("/advisor", advisorRoutes);
