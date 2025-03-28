const Resume = require("../models/Resume");
const Share = require("../models/Share");
const { analyzeResume } = require("../services/analysisService");
const { generatePDF } = require("../services/exportService");
const { getAISuggestions } = require("../services/aiService");
const { findMatchingJobs } = require("../services/jobService");

// Must have this exact export
exports.uploadResumeFile = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    const updatedResume = await Resume.findByIdAndUpdate(
      req.params.id,
      {
        file: {
          data: req.file.buffer,
          contentType: req.file.mimetype,
        },
        updatedAt: Date.now(),
      },
      { new: true }
    );

    res.json(updatedResume);
  } catch (err) {
    next(err); // Important to pass to error handler
  }
};

exports.shareResume = async (req, res) => {
  try {
    const { email, accessLevel } = req.body;
    const resume = await Resume.findById(req.params.id);

    const share = new Share({
      resumeId: resume._id,
      sharedBy: req.user.id,
      sharedWith: email,
      accessLevel,
      token: require("crypto").randomBytes(20).toString("hex"),
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
    });

    await share.save();
    res.json({ shareLink: `${process.env.CLIENT_URL}/shared/${share.token}` });
  } catch (err) {
    res.status(500).json({ error: "Sharing failed" });
  }
};

exports.getAISuggestions = async (req, res) => {
  try {
    const { section, content } = req.body;
    const suggestions = await getAISuggestions(content, section);
    res.json({ suggestions });
  } catch (err) {
    res.status(503).json({ error: "AI service unavailable" });
  }
};

exports.exportResume = async (req, res) => {
  try {
    const resume = await Resume.findById(req.params.id);
    const doc = await generatePDF(resume);

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename=${resume.title}.pdf`
    );
    doc.pipe(res);
    doc.end();
  } catch (err) {
    res.status(500).json({ error: "Export failed" });
  }
};

exports.getATSReport = async (req, res) => {
  try {
    const resume = await Resume.findById(req.params.id);
    const report = analyzeResume(resume);
    res.json(report);
  } catch (err) {
    res.status(500).json({ error: "Analysis failed" });
  }
};

// Add to existing methods
exports.getUserResumes = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const resumes = await Resume.find({ userId: req.user.id })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .exec();

    const count = await Resume.countDocuments({ userId: req.user.id });

    res.json({
      resumes,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
    });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

exports.getResume = async (req, res) => {
  try {
    const resume = await Resume.findOne({
      _id: req.params.id,
      userId: req.user.id,
    }).populate("templateId"); // If you're using templates

    if (!resume) {
      return res.status(404).json({ error: "Resume not found" });
    }

    res.json(resume);
  } catch (err) {
    res.status(500).json({
      error: "Failed to fetch resume",
      details: process.env.NODE_ENV === "development" ? err.message : undefined,
    });
  }
};
