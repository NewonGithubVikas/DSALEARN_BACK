// server/middleware/rateLimit.js
const rateLimit = require("express-rate-limit");

const feedbackLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 30,
  message: { error: "Too many requests, slow down!" },
});

module.exports = feedbackLimiter;
