import jwt from "jsonwebtoken";

import { env } from "../config/env.js";

/**
 * Creates a signed JWT for an authenticated user.
 * @param {object} user User object.
 * @returns {string} Signed access token.
 */
export const createAccessToken = (user) => jwt.sign(
  { sub: user.id, role: user.role, email: user.email },
  env.jwtSecret,
  { expiresIn: env.jwtExpiresIn }
);

/**
 * Verifies a JWT and returns its decoded payload.
 * @param {string} token Bearer token value.
 * @returns {object} Decoded token payload.
 */
export const verifyAccessToken = (token) => jwt.verify(token, env.jwtSecret);
