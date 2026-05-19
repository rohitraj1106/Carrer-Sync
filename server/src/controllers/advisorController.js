import Joi from "joi";

import { createRecord, store } from "../models/store.js";
import { generateAdvisorReply } from "../services/advisorService.js";
import { AppError } from "../utils/appError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { sendSuccess } from "../utils/response.js";

export const advisorChatSchema = Joi.object({
  reportId: Joi.string().required(),
  message: Joi.string().min(2).max(1200).required(),
  history: Joi.array().items(Joi.object({
    role: Joi.string().valid("user", "assistant").required(),
    content: Joi.string().required()
  })).default([])
});

export const sessionIdSchema = Joi.object({ id: Joi.string().required() });

/**
 * Sends a user message to the career advisor.
 */
export const chat = asyncHandler(async (req, res) => {
  const report = store.gapReports.find((item) => item.id === req.body.reportId && item.userId === req.user.id);
  if (!report) throw new AppError("Gap report not found.", 404, "REPORT_NOT_FOUND");
  const reply = await generateAdvisorReply({ user: req.user, report, message: req.body.message, history: req.body.history });
  const session = createRecord({
    userId: req.user.id,
    reportId: report.id,
    messages: [
      ...req.body.history,
      { role: "user", content: req.body.message, timestamp: new Date().toISOString() },
      { role: "assistant", content: reply, timestamp: new Date().toISOString() }
    ]
  });
  store.chatSessions.push(session);
  return sendSuccess(res, { data: { reply, session }, message: "Advisor response generated." });
});

/**
 * Lists advisor chat sessions for the current user.
 */
export const listSessions = asyncHandler(async (req, res) => {
  const sessions = store.chatSessions.filter((session) => session.userId === req.user.id);
  return sendSuccess(res, { data: { sessions }, meta: { total: sessions.length } });
});

/**
 * Gets an advisor chat session by id.
 */
export const getSession = asyncHandler(async (req, res) => {
  const session = store.chatSessions.find((item) => item.id === req.params.id && item.userId === req.user.id);
  if (!session) throw new AppError("Chat session not found.", 404, "SESSION_NOT_FOUND");
  return sendSuccess(res, { data: { session } });
});

/**
 * Deletes an advisor chat session.
 */
export const deleteSession = asyncHandler(async (req, res) => {
  const index = store.chatSessions.findIndex((item) => item.id === req.params.id && item.userId === req.user.id);
  if (index === -1) throw new AppError("Chat session not found.", 404, "SESSION_NOT_FOUND");
  store.chatSessions.splice(index, 1);
  return sendSuccess(res, { data: {}, message: "Chat session deleted." });
});
