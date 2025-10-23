const User = require('../models/User');

// Get current user profile
exports.getProfile = async (req, res) => {
  res.json(req.user);
};

// Update profile
exports.updateProfile = async (req, res) => {
  try {
    const { name, skills, portfolio } = req.body;
    req.user.name = name || req.user.name;
    req.user.skills = skills || req.user.skills;
    req.user.portfolio = portfolio || req.user.portfolio;

    const updatedUser = await req.user.save();
    res.json(updatedUser);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
