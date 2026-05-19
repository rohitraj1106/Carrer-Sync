/**
 * Sends a standardized success response.
 * @param {object} res Express response object.
 * @param {object} options Response payload options.
 * @returns {object} Express JSON response.
 */
export const sendSuccess = (res, { data = {}, message = "Operation completed successfully", meta, statusCode = 200 }) => {
  const body = { success: true, data, message };
  if (meta) body.meta = meta;
  return res.status(statusCode).json(body);
};

/**
 * Builds a standardized error payload.
 * @param {Error} error Error instance.
 * @returns {object} Error response body.
 */
export const buildErrorResponse = (error) => ({
  success: false,
  error: {
    code: error.code ?? "INTERNAL_ERROR",
    message: error.message ?? "Something went wrong.",
    statusCode: error.statusCode ?? 500
  }
});
