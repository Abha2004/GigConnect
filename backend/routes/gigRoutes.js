// backend/routes/gigRoutes.js
const express = require("express");
const router = express.Router();
const { protect, clientOnly } = require("../middleware/authMiddleware");
const {
  createGig,
  getGigs,
  getGigById,
  updateGig,
  deleteGig,
} = require("../controllers/gigController");

// ✅ Everyone (clients + freelancers) can view gigs
router.get("/", getGigs);
router.get("/:id", getGigById);

// ✅ Only clients can post, update, and delete gigs
router.post("/", protect, clientOnly, createGig);
router.put("/:id", protect, clientOnly, updateGig);
router.delete("/:id", protect, clientOnly, deleteGig);

module.exports = router;
