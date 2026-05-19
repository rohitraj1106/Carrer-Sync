import OpenAI from "openai";

import { env } from "../config/env.js";

/**
 * Builds a compact system prompt grounded in report data.
 * @param {object} user Authenticated user.
 * @param {object} report Gap report context.
 * @returns {string} Advisor system prompt.
 */
export const buildAdvisorPrompt = (user, report) => {
  const topMissing = report?.missingSkills?.slice(0, 5).map((item) => item.skill).join(", ") || "none";
  const matched = report?.matchedSkills?.slice(0, 3).join(", ") || "not available";
  return `You are CareerSync AI, a warm career advisor. User: ${user.name}. Target role: ${report?.jobDescription?.roleName ?? user.profile?.targetRole ?? "not set"}. Overall match: ${report?.scores?.overallMatch ?? 0}%. Key skill gaps: ${topMissing}. Strong areas: ${matched}. Give concise, concrete career guidance grounded in this data.`;
};

/**
 * Generates an advisor response through OpenAI or a deterministic local fallback.
 * @param {object} options Advisor request options.
 * @returns {Promise<string>} Assistant message.
 */
export const generateAdvisorReply = async ({ user, report, message, history = [] }) => {
  if (!env.openaiApiKey) {
    const gap = report?.missingSkills?.[0]?.skill ?? "your highest-priority gap";
    return `Based on your current report, start with ${gap} and build one small portfolio project that uses it in context. Then revisit the job description, add evidence to your resume, and re-run the analysis to measure progress.`;
  }
  const openai = new OpenAI({ apiKey: env.openaiApiKey });
  const completion = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: buildAdvisorPrompt(user, report) },
      ...history.slice(-10),
      { role: "user", content: message }
    ],
    temperature: 0.4
  });
  return completion.choices[0]?.message?.content ?? "I could not generate a response right now.";
};
