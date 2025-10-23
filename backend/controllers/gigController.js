const Gig = require("../models/Gig");

exports.createGig = async (req, res) => {
  try {
    const { title, description, skills, budget, location, deadline } = req.body;

    if (!title || !description || !budget || !location || !deadline)
      return res.status(400).json({ error: "All required fields must be filled" });

    const gig = await Gig.create({
      title,
      description,
      skills,
      budget,
      location,
      deadline,
      clientId: req.user._id,
    });

    res.status(201).json(gig);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getGigs = async (req, res) => {
  try {
    const gigs = await Gig.find().populate("clientId", "name email");
    res.json(gigs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getGigById = async (req, res) => {
  try {
    const gig = await Gig.findById(req.params.id).populate("clientId", "name email");
    if (!gig) return res.status(404).json({ error: "Gig not found" });
    res.json(gig);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateGig = async (req, res) => {
  try {
    const gig = await Gig.findById(req.params.id);
    if (!gig) return res.status(404).json({ error: "Gig not found" });

    if (gig.clientId.toString() !== req.user._id.toString())
      return res.status(403).json({ error: "Not authorized" });

    Object.assign(gig, req.body);
    await gig.save();
    res.json(gig);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteGig = async (req, res) => {
  try {
    const gig = await Gig.findById(req.params.id);
    if (!gig) return res.status(404).json({ error: "Gig not found" });

    if (gig.clientId.toString() !== req.user._id.toString())
      return res.status(403).json({ error: "Not authorized" });

    await gig.deleteOne();
    res.json({ message: "Gig deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
