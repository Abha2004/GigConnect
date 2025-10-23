const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { createReview, getReviewsByGig } = require('../controllers/reviewController');

// Reviews routes
router.post('/', protect, createReview);
router.get('/:gigId', getReviewsByGig);

module.exports = router;
