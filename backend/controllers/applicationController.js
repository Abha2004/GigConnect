const Application = require("../models/Application");

// Apply for a gig
exports.applyForGig = async (req, res) => {
  try {
    const { gigId } = req.body;

    const existing = await Application.findOne({
      gigId,
      freelancerId: req.user._id,
    });

    if (existing) {
      return res.status(400).json({ error: "Already applied to this gig" });
    }

    const app = await Application.create({
      gigId,
      freelancerId: req.user._id,
    });

    res.status(201).json(app);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// View freelancer applications
exports.getMyApplications = async (req, res) => {
  try {
    const apps = await Application.find({ freelancerId: req.user._id })
      .populate("gigId")
      .populate("freelancerId", "name email");
    res.json(apps);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
