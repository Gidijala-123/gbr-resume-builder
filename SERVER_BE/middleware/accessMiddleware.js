const Resume = require("../models/Resume");

exports.checkResumeOwnership = async (req, res, next) => {
  try {
    const resume = await Resume.findById(req.params.id);
    if (!resume) {
      return res.status(404).json({ error: "Resume not found" });
    }

    if (!resume.userId.equals(req.user.id)) {
      return res.status(403).json({ error: "Access denied" });
    }
    next();
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};
