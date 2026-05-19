import rateLimit from "express-rate-limit";

/**
 * Creates the public API rate limiter.
 * @returns {Function} Express middleware.
 */
export const publicRateLimiter = () => rateLimit({
  windowMs: 60 * 1000,
  limit: 100,
  standardHeaders: true,
  legacyHeaders: false
});
