const ErrorResponse = require('../utils/errorResponse');
const asyncHandler = require('../middleware/async');
const Deal = require('../models/Deal');

// @desc      Get active deals
// @route     GET /api/v1/deals
// @access    Public
exports.getDeals = asyncHandler(async (req, res, next) => {
    let query;

    const reqQuery = { ...req.query };
    const removeFields = ['select', 'sort', 'page', 'limit'];
    removeFields.forEach(param => delete reqQuery[param]);

    // Only get active deals by default
    if (!reqQuery.active) {
        reqQuery.active = true;
    }

    // Only get deals that haven't expired
    if (!reqQuery.endDate) {
        reqQuery.endDate = { $gt: Date.now() };
    }

    let queryStr = JSON.stringify(reqQuery);
    queryStr = queryStr.replace(/\b(gt|gte|lt|lte|in)\b/g, match => `$${match}`);

    query = Deal.find(JSON.parse(queryStr)).populate('productId', 'name slug images pricing');

    if (req.query.sort) {
        const sortBy = req.query.sort.split(',').join(' ');
        query = query.sort(sortBy);
    } else {
        query = query.sort('-startDate');
    }

    const deals = await query;

    res.status(200).json({
        success: true,
        count: deals.length,
        data: deals
    });
});

// @desc      Get single deal
// @route     GET /api/v1/deals/:id
// @access    Public
exports.getDeal = asyncHandler(async (req, res, next) => {
    const deal = await Deal.findById(req.params.id).populate('productId', 'name slug images pricing');

    if (!deal) {
        return next(
            new ErrorResponse(`Deal not found with id of ${req.params.id}`, 404)
        );
    }

    res.status(200).json({
        success: true,
        data: deal
    });
});

// @desc      Create deal
// @route     POST /api/v1/deals
// @access    Private (Admin)
exports.createDeal = asyncHandler(async (req, res, next) => {
    const deal = await Deal.create(req.body);

    res.status(201).json({
        success: true,
        data: deal
    });
});

// @desc      Update deal
// @route     PUT /api/v1/deals/:id
// @access    Private (Admin)
exports.updateDeal = asyncHandler(async (req, res, next) => {
    let deal = await Deal.findById(req.params.id);

    if (!deal) {
        return next(
            new ErrorResponse(`Deal not found with id of ${req.params.id}`, 404)
        );
    }

    deal = await Deal.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true
    });

    res.status(200).json({
        success: true,
        data: deal
    });
});

// @desc      Delete deal
// @route     DELETE /api/v1/deals/:id
// @access    Private (Admin)
exports.deleteDeal = asyncHandler(async (req, res, next) => {
    const deal = await Deal.findById(req.params.id);

    if (!deal) {
        return next(
            new ErrorResponse(`Deal not found with id of ${req.params.id}`, 404)
        );
    }

    await deal.remove();

    res.status(200).json({
        success: true,
        data: {}
    });
});

// @desc      Get expiring soon deals
// @route     GET /api/v1/deals/expiring
// @access    Public
exports.getExpiringDeals = asyncHandler(async (req, res, next) => {
    const deals = await Deal.find({
        active: true,
        endDate: {
            $gt: Date.now(),
            $lt: Date.now() + 24 * 60 * 60 * 1000 // Expiring in 24 hours
        }
    }).populate('productId', 'name slug images pricing');

    res.status(200).json({
        success: true,
        count: deals.length,
        data: deals
    });
});
