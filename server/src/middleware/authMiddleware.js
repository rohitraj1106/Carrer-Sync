import { store } from "../models/store.js";
import { AppError } from "../utils/appError.js";
import { verifyAccessToken } from "../utils/token.js";

/**
 * Authenticates a request using a Bearer token.
 * @param {object} req Express request.
 * @param {object} _res Express response.
 * @param {Function} next Next middleware callback.
 * @returns {void}
 */
export const requireAuth = (req, _res, next) => {
  const header = req.headers.authorization ?? "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";
  if (!token) return next(new AppError("Authentication token is required.", 401, "AUTH_REQUIRED"));
  try {
    const payload = verifyAccessToken(token);
    const user = store.users.find((item) => item.id === payload.sub);
    if (!user) return next(new AppError("Authenticated user no longer exists.", 401, "USER_NOT_FOUND"));
    req.user = user;
    return next();
  } catch {
    return next(new AppError("Invalid or expired authentication token.", 401, "INVALID_TOKEN"));
  }
};
