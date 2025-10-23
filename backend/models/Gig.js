// backend/models/Gig.js
const mongoose = require("mongoose");

const gigSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    budget: { type: Number, required: true }, // ✅ changed from price → budget
    location: { type: String },
    deadline: { type: String },
    skills: [{ type: String }],
    clientId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    freelancerId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Gig", gigSchema);
