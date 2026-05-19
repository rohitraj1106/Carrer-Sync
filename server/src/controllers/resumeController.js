import Joi from "joi";

import { createRecord, store } from "../models/store.js";
import { extractSkillsFromText } from "../services/gapService.js";
import { AppError } from "../utils/appError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { sendSuccess } from "../utils/response.js";

export const resumeIdSchema = Joi.object({ id: Joi.string().required() });

/**
 * Creates a resume record from uploaded file metadata and optional text.
 */
export const uploadResume = asyncHandler(async (req, res) => {
  if (!req.file) throw new AppError("A PDF or DOCX resume file is required.", 422, "FILE_REQUIRED");
  const text = req.body.rawText || req.file.originalname.replace(/[-_.]/g, " ");
  const skills = extractSkillsFromText(text);
  const resume = createRecord({
    userId: req.user.id,
    fileName: req.file.originalname,
    fileType: req.file.originalname.split(".").pop()?.toLowerCase(),
    rawText: text,
    parsedData: { skills, experience: [], education: [], certifications: [], projects: [] },
    parserVersion: "local-taxonomy-v1"
  });
  store.resumes.push(resume);
  return sendSuccess(res, { data: { resume }, message: "Resume uploaded and parsed.", statusCode: 201 });
});

/**
 * Lists resumes owned by the current user.
 */
export const listResumes = asyncHandler(async (req, res) => {
  const resumes = store.resumes.filter((resume) => resume.userId === req.user.id);
  return sendSuccess(res, { data: { resumes }, meta: { total: resumes.length } });
});

/**
 * Returns a resume after checking ownership.
 */
export const getResume = asyncHandler(async (req, res) => {
  const resume = store.resumes.find((item) => item.id === req.params.id && item.userId === req.user.id);
  if (!resume) throw new AppError("Resume not found.", 404, "RESUME_NOT_FOUND");
  return sendSuccess(res, { data: { resume } });
});

/**
 * Deletes a resume and its dependent reports.
 */
export const deleteResume = asyncHandler(async (req, res) => {
  const index = store.resumes.findIndex((item) => item.id === req.params.id && item.userId === req.user.id);
  if (index === -1) throw new AppError("Resume not found.", 404, "RESUME_NOT_FOUND");
  store.resumes.splice(index, 1);
  store.gapReports = store.gapReports.filter((report) => report.resumeId !== req.params.id);
  return sendSuccess(res, { data: {}, message: "Resume deleted." });
});

/**
 * Returns only extracted skills for a resume.
 */
export const getResumeSkills = asyncHandler(async (req, res) => {
  const resume = store.resumes.find((item) => item.id === req.params.id && item.userId === req.user.id);
  if (!resume) throw new AppError("Resume not found.", 404, "RESUME_NOT_FOUND");
  return sendSuccess(res, { data: { skills: resume.parsedData.skills } });
});
