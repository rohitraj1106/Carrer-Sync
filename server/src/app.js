import cors from "cors";
import express from "express";
import helmet from "helmet";

import { env } from "./config/env.js";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler.js";
import { publicRateLimiter } from "./middleware/rateLimiter.js";
import { apiRoutes } from "./routes/index.js";

/**
 * Creates the configured Express application.
 * @returns {object} Express app instance.
 */
export const createApp = () => {
  const app = express();
  app.use(helmet());
  app.use(cors({ origin: env.clientOrigin, credentials: true }));
  app.use(express.json({ limit: "1mb" }));
  app.use(publicRateLimiter());
  app.use("/api/v1", apiRoutes);
  app.use(notFoundHandler);
  app.use(errorHandler);
  return app;
};
