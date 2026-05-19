import { Router } from "express";
import multer from "multer";

import { deleteResume, getResume, getResumeSkills, listResumes, resumeIdSchema, uploadResume } from "../controllers/resumeController.js";
import { requireAuth } from "../middleware/authMiddleware.js";
import { validate } from "../middleware/validate.js";
import { AppError } from "../utils/appError.js";

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, callback) => {
    const isSupported = /\.(pdf|docx)$/i.test(file.originalname);
    callback(isSupported ? null : new AppError("Only PDF and DOCX files are supported.", 422, "INVALID_FILE_TYPE"), isSupported);
  }
});

/**
 * Resume routes:
 * POST /upload, GET /, GET /:id, DELETE /:id, GET /:id/skills
 */
export const resumeRoutes = Router();

resumeRoutes.use(requireAuth);
resumeRoutes.post("/upload", upload.single("resume"), uploadResume);
resumeRoutes.get("/", listResumes);
resumeRoutes.get("/:id", validate({ params: resumeIdSchema }), getResume);
resumeRoutes.delete("/:id", validate({ params: resumeIdSchema }), deleteResume);
resumeRoutes.get("/:id/skills", validate({ params: resumeIdSchema }), getResumeSkills);
