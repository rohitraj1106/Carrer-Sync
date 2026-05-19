import dotenv from "dotenv";

dotenv.config();

/**
 * Reads an environment variable with a fallback.
 * @param {string} key Environment variable name.
 * @param {string} fallback Default value when unset.
 * @returns {string} Resolved environment value.
 */
const readEnv = (key, fallback) => process.env[key] ?? fallback;

export const env = {
  clientOrigin: readEnv("CLIENT_ORIGIN", "http://localhost:3000"),
  jwtExpiresIn: readEnv("JWT_EXPIRES_IN", "15m"),
  jwtSecret: readEnv("JWT_SECRET", "dev-only-change-me"),
  mlServiceUrl: readEnv("ML_SERVICE_URL", "http://localhost:8000"),
  nodeEnv: readEnv("NODE_ENV", "development"),
  openaiApiKey: readEnv("OPENAI_API_KEY", ""),
  port: Number(readEnv("PORT", "5000"))
};
