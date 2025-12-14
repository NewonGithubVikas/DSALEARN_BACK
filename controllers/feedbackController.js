// server/controllers/feedbackController.js
const Feedback = require("../models/Feedback");

exports.createFeedback = async (req, res) => {
  try {
    const { rating = 0, category = "general", message = "", device = "{}" } = req.body;

    if (!message && Number(rating) <= 0) {
      return res.status(400).json({ error: "Provide a message or rating." });
    }

    let deviceObj = {};
    try {
      deviceObj = JSON.parse(device);
    } catch {}

    const screenshotPath = req.file ? `/uploads/${req.file.filename}` : null;

    const feedback = new Feedback({
      rating: Number(rating),
      category,
      message,
      device: deviceObj,
      screenshot: screenshotPath,
    });

    await feedback.save();

    return res.status(200).json({
      success: true,
      message: "Feedback submitted successfully",
      id: feedback._id,
    });
  } catch (err) {
    console.error("Feedback Error:", err);
    res.status(500).json({ error: "Server error" });
  }
};

/* Optional: for admin dashboard */
exports.getAllFeedback = async (req, res) => {
  try {
    const data = await Feedback.find().sort({ createdAt: -1 });
    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

exports.resolveFeedback = async (req, res) => {
  try {
    const { id } = req.params;

    const feedback = await Feedback.findById(id);

    if (!feedback) {
      return res.status(404).json({
        success: false,
        message: "Feedback not found",
      });
    }

    if (feedback.isResolved) {
      return res.status(400).json({
        success: false,
        message: "Feedback already resolved",
      });
    }

    feedback.resolved = true;
    await feedback.save();

    return res.status(200).json({
      success: true,
      message: "Feedback marked as resolved",
      data: feedback,
    });
  } catch (error) {
    console.error("Resolve feedback error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};
