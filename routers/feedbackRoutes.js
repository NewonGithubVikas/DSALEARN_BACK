// server/routes/feedbackRoutes.js
const express = require("express");
const router = express.Router();

const upload = require("../middleware/upload");
const limiter = require("../middleware/rateLimit");
const {
  createFeedback,
  getAllFeedback,resolveFeedback,
} = require("../controllers/feedbackController");

// POST /api/feedback
router.post("/", limiter, upload.single("screenshot"), createFeedback);

// GET /api/feedback (optional for admin dashboard)
router.get("/", getAllFeedback);
router.put("/:id", resolveFeedback);

module.exports = router;
