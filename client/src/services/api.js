const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:5000";

/**
 * Reads the stored access token.
 * @returns {string} Bearer token.
 */
export const getToken = () => localStorage.getItem("careersync_token") ?? "";

/**
 * Stores a new access token.
 * @param {string} token JWT token.
 * @returns {void}
 */
export const setToken = (token) => localStorage.setItem("careersync_token", token);

/**
 * Clears the stored access token.
 * @returns {void}
 */
export const clearToken = () => localStorage.removeItem("careersync_token");

/**
 * Calls the CareerSync API and unwraps the response envelope.
 * @param {string} path API path after /api/v1.
 * @param {object} options Fetch options.
 * @returns {Promise<object>} Response data payload.
 */
export const apiRequest = async (path, options = {}) => {
  const headers = options.body instanceof FormData ? {} : { "Content-Type": "application/json" };
  const response = await fetch(`${API_URL}/api/v1${path}`, {
    ...options,
    headers: { ...headers, Authorization: getToken() ? `Bearer ${getToken()}` : "", ...options.headers }
  });
  const payload = await response.json();
  if (!response.ok || !payload.success) {
    throw new Error(payload.error?.message ?? "Request failed.");
  }
  return payload.data;
};
