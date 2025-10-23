const Review = require('../models/Review');
const Gig = require('../models/Gig');

// Create Review (after gig completion)
exports.createReview = async (req, res) => {
  try {
    const { gigId, rating, comment } = req.body;
    const gig = await Gig.findById(gigId);
    if (!gig) return res.status(404).json({ error: 'Gig not found' });

    const review = await Review.create({
      gig: gigId,
      user: req.user._id,
      rating,
      comment
    });

    res.status(201).json(review);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get Reviews for a gig
exports.getReviewsByGig = async (req, res) => {
  try {
    const reviews = await Review.find({ gig: req.params.gigId }).populate('user', 'name email');
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
