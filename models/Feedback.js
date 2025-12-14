// server/models/Feedback.js
const mongoose = require("mongoose");

const FeedbackSchema = new mongoose.Schema({
  rating: { type: Number, default: 0 },
  category: { type: String, default: "general" },
  message: { type: String, default: "" },
  device: { type: mongoose.Schema.Types.Mixed, default: {} },
  screenshot: { type: String },
  resolved: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Feedback", FeedbackSchema);
