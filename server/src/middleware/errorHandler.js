import { env } from "../config/env.js";
import { AppError } from "../utils/appError.js";
import { buildErrorResponse } from "../utils/response.js";

/**
 * Handles unmatched routes.
 * @param {object} req Express request.
 * @param {object} _res Express response.
 * @param {Function} next Next middleware callback.
 * @returns {void}
 */
export const notFoundHandler = (req, _res, next) => {
  next(new AppError(`Route not found: ${req.method} ${req.originalUrl}`, 404, "ROUTE_NOT_FOUND"));
};

/**
 * Converts application errors to a standard response envelope.
 * @param {Error} error Error instance.
 * @param {object} req Express request.
 * @param {object} res Express response.
 * @param {Function} _next Next middleware callback.
 * @returns {object} Express JSON response.
 */
export const errorHandler = (error, req, res, _next) => {
  const statusCode = error.statusCode ?? 500;
  const safeError = error.isOperational || env.nodeEnv !== "production"
    ? error
    : new AppError("Something went wrong.", 500, "INTERNAL_ERROR");
  console.error(JSON.stringify({
    timestamp: new Date().toISOString(),
    userId: req.user?.id,
    route: req.originalUrl,
    message: error.message
  }));
  safeError.statusCode = statusCode;
  return res.status(statusCode).json(buildErrorResponse(safeError));
};
