/**
 * Wraps async route handlers and forwards failures to Express error middleware.
 * @param {Function} handler Express route handler.
 * @returns {Function} Wrapped route handler.
 */
export const asyncHandler = (handler) => (req, res, next) => {
  Promise.resolve(handler(req, res, next)).catch(next);
};
