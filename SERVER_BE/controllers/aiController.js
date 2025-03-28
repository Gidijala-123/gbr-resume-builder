// server/controllers/aiController.js
const rateLimit = require("express-rate-limit");
const { getAISuggestions } = require("../services/aiService");

// Rate limiting configuration
const aiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 50, // Limit each IP to 50 requests per windowMs
});

exports.getAIFeedback = async (req, res) => {
  try {
    const { section, content } = req.body;
    if (!section || !content) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const suggestion = await getAISuggestions(content, section);
    res.json({ suggestion });
  } catch (err) {
    res.status(500).json({ error: "AI service unavailable" });
  }
};

// Apply rate limiter to router
module.exports.limiter = aiLimiter;
