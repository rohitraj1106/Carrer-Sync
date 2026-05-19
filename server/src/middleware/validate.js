import { AppError } from "../utils/appError.js";

/**
 * Validates request data against Joi schemas.
 * @param {object} schemas Joi schemas keyed by request segment.
 * @returns {Function} Express middleware.
 */
export const validate = (schemas) => (req, _res, next) => {
  for (const [segment, schema] of Object.entries(schemas)) {
    const { error, value } = schema.validate(req[segment], { abortEarly: false, stripUnknown: true });
    if (error) {
      const message = error.details.map((detail) => detail.message).join("; ");
      return next(new AppError(message, 422, "VALIDATION_ERROR"));
    }
    req[segment] = value;
  }
  return next();
};
