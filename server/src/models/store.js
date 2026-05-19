import { nanoid } from "nanoid";

export const store = {
  chatSessions: [],
  gapReports: [],
  refreshTokens: new Set(),
  resumes: [],
  users: []
};

/**
 * Creates a timestamped record with a generated id.
 * @param {object} values Record values.
 * @returns {object} Persistable record.
 */
export const createRecord = (values) => ({
  id: nanoid(),
  ...values,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString()
});

/**
 * Removes sensitive user fields before returning data to clients.
 * @param {object} user User record.
 * @returns {object} Public user object.
 */
export const sanitizeUser = (user) => {
  const { passwordHash, ...publicUser } = user;
  return publicUser;
};
