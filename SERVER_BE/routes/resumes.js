const express = require("express");
const router = express.Router();
const resumeController = require("../controllers/resumeController");
const authMiddleware = require("../middleware/authMiddleware");
const accessMiddleware = require("../middleware/accessMiddleware");
const validationMiddleware = require("../middleware/validationMiddleware");
const upload = require("../middleware/uploadMiddleware"); // For file uploads

// Get all resumes for user
router.get("/", authMiddleware, resumeController.getUserResumes);

// Get specific resume
router.get(
  "/:id",
  authMiddleware,
  accessMiddleware.checkResumeOwnership,
  resumeController.getResume
);

// Create new resume
router.post(
  "/",
  authMiddleware,
  validationMiddleware.validateResumeInput,
  resumeController.createResume
);

// Update resume
router.put(
  "/:id",
  authMiddleware,
  accessMiddleware.checkResumeOwnership,
  validationMiddleware.validateResumeInput,
  resumeController.updateResume
);

// Delete resume
router.delete(
  "/:id",
  authMiddleware,
  accessMiddleware.checkResumeOwnership,
  resumeController.deleteResume
);

// File upload route
router.post(
  "/:id/upload",
  authMiddleware,
  accessMiddleware.checkResumeOwnership,
  upload.single("resume"), // 'resume' is the field name in the form
  resumeController.uploadResumeFile
);

// Share resume
router.post(
  "/:id/share",
  authMiddleware,
  accessMiddleware.checkResumeOwnership,
  resumeController.shareResume
);

// Export resume
router.get(
  "/:id/export",
  authMiddleware,
  accessMiddleware.checkResumeOwnership,
  resumeController.exportResume
);

// Get ATS report
router.get(
  "/:id/analyze",
  authMiddleware,
  accessMiddleware.checkResumeOwnership,
  resumeController.getATSReport
);

// Get AI suggestions
router.post(
  "/:id/suggestions",
  authMiddleware,
  accessMiddleware.checkResumeOwnership,
  resumeController.getAISuggestions
);

module.exports = router;
