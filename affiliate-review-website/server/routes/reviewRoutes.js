const express = require('express');
const {
    getReviews,
    getReview,
    addReview,
    updateReview,
    deleteReview,
    voteReview
} = require('../controllers/reviewController');

const Review = require('../models/Review');

// Merge params to allow access to productId from product routes
const router = express.Router({ mergeParams: true });

const { protect, authorize } = require('../middleware/authMiddleware');

router
    .route('/')
    .get(getReviews)
    .post(protect, authorize('user', 'admin'), addReview);

router
    .route('/:id')
    .get(getReview)
    .put(protect, authorize('user', 'admin'), updateReview)
    .delete(protect, authorize('user', 'admin'), deleteReview);

router.route('/:id/vote').put(protect, voteReview);

module.exports = router;
