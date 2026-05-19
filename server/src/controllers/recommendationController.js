import Joi from "joi";

import { getRecommendations } from "../services/recommendationService.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { sendSuccess } from "../utils/response.js";

export const recommendationQuerySchema = Joi.object({
  skills: Joi.string().required(),
  limit: Joi.number().integer().min(1).max(5).default(3)
});

/**
 * Returns course recommendations for query-provided skills.
 */
export const listRecommendations = asyncHandler(async (req, res) => {
  const skills = req.query.skills.split(",").map((skill) => skill.trim()).filter(Boolean);
  const recommendations = getRecommendations(skills, req.query.limit);
  return sendSuccess(res, { data: { recommendations } });
});
