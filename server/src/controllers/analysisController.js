import Joi from "joi";

import { createRecord, store } from "../models/store.js";
import { buildRoadmap, calculateGapScore, extractSkillsFromText } from "../services/gapService.js";
import { getRecommendations } from "../services/recommendationService.js";
import { AppError } from "../utils/appError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { sendSuccess } from "../utils/response.js";

export const createAnalysisSchema = Joi.object({
  resumeId: Joi.string().required(),
  jobDescriptionText: Joi.string().min(20).required(),
  roleName: Joi.string().allow("").default("Target role"),
  companyName: Joi.string().allow("").default(""),
  seniorityLevel: Joi.string().valid("intern", "junior", "mid", "senior").default("junior")
});

export const analysisIdSchema = Joi.object({ id: Joi.string().required() });

/**
 * Creates a skill gap analysis for a resume and job description.
 */
export const createAnalysis = asyncHandler(async (req, res) => {
  const resume = store.resumes.find((item) => item.id === req.body.resumeId && item.userId === req.user.id);
  if (!resume) throw new AppError("Resume not found.", 404, "RESUME_NOT_FOUND");
  const requiredSkills = extractSkillsFromText(req.body.jobDescriptionText);
  const score = calculateGapScore(resume.parsedData.skills, requiredSkills, req.body.jobDescriptionText);
  const recommendations = getRecommendations(score.missingSkills.map((item) => item.skill), 3);
  const report = createRecord({
    userId: req.user.id,
    resumeId: resume.id,
    jobDescription: {
      rawText: req.body.jobDescriptionText,
      companyName: req.body.companyName,
      roleName: req.body.roleName,
      seniorityLevel: req.body.seniorityLevel
    },
    requiredSkills,
    userSkills: resume.parsedData.skills,
    matchedSkills: score.matchedSkills,
    missingSkills: score.missingSkills,
    scores: { overallMatch: score.overallMatch, categoryScores: score.categoryScores },
    recommendations,
    careerRoadmap: buildRoadmap(score.missingSkills)
  });
  store.gapReports.push(report);
  return sendSuccess(res, { data: { report }, message: "Gap analysis created.", statusCode: 201 });
});

/**
 * Lists gap reports for the current user.
 */
export const listAnalyses = asyncHandler(async (req, res) => {
  const reports = store.gapReports.filter((report) => report.userId === req.user.id);
  return sendSuccess(res, { data: { reports }, meta: { total: reports.length } });
});

/**
 * Gets a single owned gap report.
 */
export const getAnalysis = asyncHandler(async (req, res) => {
  const report = store.gapReports.find((item) => item.id === req.params.id && item.userId === req.user.id);
  if (!report) throw new AppError("Gap report not found.", 404, "REPORT_NOT_FOUND");
  return sendSuccess(res, { data: { report } });
});

/**
 * Deletes a single owned gap report.
 */
export const deleteAnalysis = asyncHandler(async (req, res) => {
  const index = store.gapReports.findIndex((item) => item.id === req.params.id && item.userId === req.user.id);
  if (index === -1) throw new AppError("Gap report not found.", 404, "REPORT_NOT_FOUND");
  store.gapReports.splice(index, 1);
  return sendSuccess(res, { data: {}, message: "Gap report deleted." });
});

/**
 * Returns roadmap data for a single report.
 */
export const getRoadmap = asyncHandler(async (req, res) => {
  const report = store.gapReports.find((item) => item.id === req.params.id && item.userId === req.user.id);
  if (!report) throw new AppError("Gap report not found.", 404, "REPORT_NOT_FOUND");
  return sendSuccess(res, { data: { roadmap: report.careerRoadmap } });
});
