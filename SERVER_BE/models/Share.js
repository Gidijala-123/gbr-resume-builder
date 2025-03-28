// server/models/Share.js
const mongoose = require("mongoose");

const ShareSchema = new mongoose.Schema({
  resumeId: { type: mongoose.Schema.Types.ObjectId, ref: "Resume" },
  sharedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  sharedWith: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  accessLevel: { type: String, enum: ["view", "edit"], default: "view" },
  token: String,
  expiresAt: Date,
});

module.exports = mongoose.model("Share", ShareSchema);
