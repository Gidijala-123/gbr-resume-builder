// server/controllers/shareController.js
exports.shareResume = async (req, res) => {
  try {
    const { resumeId, email, accessLevel } = req.body;

    // Validate input
    if (!validateEmail(email)) {
      return res.status(400).json({ error: "Invalid email" });
    }

    // Check ownership
    const resume = await Resume.findOne({ _id: resumeId, userId: req.user.id });
    if (!resume) return res.status(404).json({ error: "Resume not found" });

    // Create share record
    const share = new Share({
      resumeId,
      sharedBy: req.user.id,
      sharedWith: email,
      accessLevel,
    });

    await share.save();
    res.json({ message: "Resume shared successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
