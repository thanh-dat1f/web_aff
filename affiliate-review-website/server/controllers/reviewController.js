const ErrorResponse = require('../utils/errorResponse');
const asyncHandler = require('../middleware/async');
const Review = require('../models/Review');
const Product = require('../models/Product');

// @desc      Get reviews
// @route     GET /api/v1/reviews
// @route     GET /api/v1/products/:productId/reviews
// @access    Public
exports.getReviews = asyncHandler(async (req, res, next) => {
    if (req.params.productId) {
        const reviews = await Review.find({ productId: req.params.productId });

        return res.status(200).json({
            success: true,
            count: reviews.length,
            data: reviews
        });
    } else {
        res.status(200).json(res.advancedResults);
    }
});

// @desc      Get single review
// @route     GET /api/v1/reviews/:id
// @access    Public
exports.getReview = asyncHandler(async (req, res, next) => {
    const review = await Review.findById(req.params.id).populate({
        path: 'productId',
        select: 'name description'
    });

    if (!review) {
        return next(
            new ErrorResponse(`No review found with the id of ${req.params.id}`, 404)
        );
    }

    res.status(200).json({
        success: true,
        data: review
    });
});

// @desc      Add review
// @route     POST /api/v1/products/:productId/reviews
// @access    Private
exports.addReview = asyncHandler(async (req, res, next) => {
    req.body.productId = req.params.productId;
    req.body.userId = req.user.id;

    const product = await Product.findById(req.params.productId);

    if (!product) {
        return next(
            new ErrorResponse(
                `No product with the id of ${req.params.productId}`,
                404
            )
        );
    }

    const review = await Review.create(req.body);

    res.status(201).json({
        success: true,
        data: review
    });
});

// @desc      Update review
// @route     PUT /api/v1/reviews/:id
// @access    Private
exports.updateReview = asyncHandler(async (req, res, next) => {
    let review = await Review.findById(req.params.id);

    if (!review) {
        return next(
            new ErrorResponse(`No review with the id of ${req.params.id}`, 404)
        );
    }

    // Make sure review belongs to user or user is admin
    if (review.userId.toString() !== req.user.id && req.user.role !== 'admin') {
        return next(new ErrorResponse(`Not authorized to update review`, 401));
    }

    review = await Review.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true
    });

    // Trigger average rating calculation manually since findByIdAndUpdate doesn't trigger save middleware
    // However, for accuracy, we might want to use the static method directly or save() if possible.
    // But save() requires re-fetching and applying updates.
    // The Review model has post 'save' and pre 'remove' hooks.
    // To trigger the calculation, we can call the static method directly:
    await Review.getAverageRating(review.productId);

    res.status(200).json({
        success: true,
        data: review
    });
});

// @desc      Delete review
// @route     DELETE /api/v1/reviews/:id
// @access    Private
exports.deleteReview = asyncHandler(async (req, res, next) => {
    const review = await Review.findById(req.params.id);

    if (!review) {
        return next(
            new ErrorResponse(`No review with the id of ${req.params.id}`, 404)
        );
    }

    // Make sure review belongs to user or user is admin
    if (review.userId.toString() !== req.user.id && req.user.role !== 'admin') {
        return next(new ErrorResponse(`Not authorized to delete review`, 401));
    }

    await review.remove();

    res.status(200).json({
        success: true,
        data: {}
    });
});

// @desc      Vote review helpful/not helpful
// @route     PUT /api/v1/reviews/:id/vote
// @access    Private
exports.voteReview = asyncHandler(async (req, res, next) => {
    const { type } = req.body; // 'helpful' or 'notHelpful'

    if (!['helpful', 'notHelpful'].includes(type)) {
        return next(new ErrorResponse('Invalid vote type', 400));
    }

    const review = await Review.findById(req.params.id);

    if (!review) {
        return next(new ErrorResponse('Review not found', 404));
    }

    // Check if user already voted
    const alreadyHelpful = review.helpful.includes(req.user.id);
    const alreadyNotHelpful = review.notHelpful.includes(req.user.id);

    if (type === 'helpful') {
        if (alreadyHelpful) {
            // Remove vote
            review.helpful.pull(req.user.id);
        } else {
            // Add vote, remove from notHelpful if exists
            review.helpful.push(req.user.id);
            if (alreadyNotHelpful) review.notHelpful.pull(req.user.id);
        }
    } else {
        if (alreadyNotHelpful) {
            // Remove vote
            review.notHelpful.pull(req.user.id);
        } else {
            // Add vote, remove from helpful if exists
            review.notHelpful.push(req.user.id);
            if (alreadyHelpful) review.helpful.pull(req.user.id);
        }
    }

    await review.save();

    res.status(200).json({
        success: true,
        data: review
    });
});
