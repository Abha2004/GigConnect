const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
const Application = require("../models/Application");
const Gig = require("../models/Gig");

// 📌 Freelancer applies for a gig
router.post("/", protect, async (req, res) => {
  try {
    const { gigId } = req.body;
    const freelancerId = req.user._id;

    if (!gigId) return res.status(400).json({ error: "Gig ID is required" });

    const gig = await Gig.findById(gigId);
    if (!gig) return res.status(404).json({ error: "Gig not found" });

    // Prevent multiple applications by same freelancer
    const existingApp = await Application.findOne({ gigId, freelancerId });
    if (existingApp)
      return res.status(400).json({ error: "You already applied for this gig" });

    const newApp = await Application.create({
      gigId,
      clientId: gig.clientId,
      freelancerId,
      status: "pending",
    });

    res.status(201).json({ message: "Application submitted", gig, application: newApp });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 📌 (Optional) Client fetches applications for their gigs
router.get("/my", protect, async (req, res) => {
  try {
    const apps = await Application.find({ clientId: req.user._id })
      .populate("freelancerId", "name email")
      .populate("gigId", "title");
    res.json(apps);
  } catch (err) {
    res.status(500).json({ error: "Failed to load applications" });
  }
});

module.exports = router;
