import bcrypt from "bcryptjs";
import Joi from "joi";

import { createRecord, sanitizeUser, store } from "../models/store.js";
import { AppError } from "../utils/appError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { sendSuccess } from "../utils/response.js";
import { createAccessToken } from "../utils/token.js";

export const registerSchema = Joi.object({
  name: Joi.string().min(2).max(80).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(8).required(),
  profile: Joi.object({
    degree: Joi.string().allow("").optional(),
    university: Joi.string().allow("").optional(),
    semester: Joi.number().integer().min(1).max(12).optional(),
    targetRole: Joi.string().allow("").optional()
  }).default({})
});

export const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required()
});

/**
 * Registers a new user and returns a JWT.
 */
export const register = asyncHandler(async (req, res) => {
  const email = req.body.email.toLowerCase();
  if (store.users.some((user) => user.email === email)) {
    throw new AppError("A user with this email already exists.", 409, "EMAIL_EXISTS");
  }
  const passwordHash = await bcrypt.hash(req.body.password, 12);
  const user = createRecord({ name: req.body.name, email, passwordHash, role: "student", profile: req.body.profile });
  store.users.push(user);
  const token = createAccessToken(user);
  return sendSuccess(res, { data: { user: sanitizeUser(user), token }, message: "Registration successful.", statusCode: 201 });
});

/**
 * Authenticates a user and returns a JWT.
 */
export const login = asyncHandler(async (req, res) => {
  const user = store.users.find((item) => item.email === req.body.email.toLowerCase());
  const isValid = user ? await bcrypt.compare(req.body.password, user.passwordHash) : false;
  if (!isValid) throw new AppError("Invalid email or password.", 401, "INVALID_CREDENTIALS");
  user.lastLoginAt = new Date().toISOString();
  return sendSuccess(res, { data: { user: sanitizeUser(user), token: createAccessToken(user) }, message: "Login successful." });
});

/**
 * Returns the current authenticated user's profile.
 */
export const me = asyncHandler(async (req, res) => {
  return sendSuccess(res, { data: { user: sanitizeUser(req.user) } });
});

/**
 * Updates mutable profile fields for the current user.
 */
export const updateMe = asyncHandler(async (req, res) => {
  req.user.profile = { ...req.user.profile, ...req.body.profile };
  req.user.updatedAt = new Date().toISOString();
  return sendSuccess(res, { data: { user: sanitizeUser(req.user) }, message: "Profile updated." });
});
