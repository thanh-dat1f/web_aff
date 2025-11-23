        // We can store the generated clickId in a separate field if needed, 
        // or just use the _id as the click_id passed to the partner
    });

// Generate the final tracking URL with our parameters
// We use the MongoDB _id as the unique identifier for tracking back
const trackingUrl = generateTrackingUrl(url, platform, click._id.toString());

res.status(200).json({
    success: true,
    trackingUrl
});
});

// @desc      Handle conversion webhook (Postback)
// @route     POST /api/v1/affiliate/webhook
// @access    Public (Should be secured with IP whitelist or secret signature)
exports.trackConversion = asyncHandler(async (req, res, next) => {
    // This structure depends heavily on the affiliate network (AccessTrade, MasOffer, etc.)
    // Example payload: { click_id, amount, commission, status }
    const { click_id, amount, commission, status } = req.body;

    if (!click_id) {
        return next(new ErrorResponse('Missing click_id', 400));
    }

    // Find the original click
    const click = await AffiliateClick.findById(click_id);

    if (!click) {
        return next(new ErrorResponse('Click record not found', 404));
    }

    // Update conversion status
    if (status === 'approved' || status === 'success') {
        click.converted = true;
        click.commission = commission || 0;
        click.conversionDate = Date.now();
        await click.save();
    }

    res.status(200).json({
        success: true
    });
});

// @desc      Get affiliate stats
// @route     GET /api/v1/affiliate/stats
// @access    Private (Admin)
exports.getStats = asyncHandler(async (req, res, next) => {
    // Aggregate clicks and conversions
    const stats = await AffiliateClick.aggregate([
        {
            $group: {
                _id: null,
                totalClicks: { $sum: 1 },
                totalConversions: {
                    $sum: { $cond: [{ $eq: ['$converted', true] }, 1, 0] }
                },
                totalRevenue: { $sum: '$commission' }
            }
        }
    ]);

    // Stats by platform
    const platformStats = await AffiliateClick.aggregate([
        {
            $group: {
                _id: '$platform',
                clicks: { $sum: 1 },
                conversions: {
                    $sum: { $cond: [{ $eq: ['$converted', true] }, 1, 0] }
                },
                revenue: { $sum: '$commission' }
            }
        }
    ]);

    res.status(200).json({
        success: true,
        data: {
            overview: stats[0] || { totalClicks: 0, totalConversions: 0, totalRevenue: 0 },
            byPlatform: platformStats
        }
    });
});

// @desc      Get top clicked products
// @route     GET /api/v1/affiliate/top-products
// @access    Private (Admin)
exports.getTopProducts = asyncHandler(async (req, res, next) => {
    const topProducts = await AffiliateClick.aggregate([
        {
            $group: {
                _id: '$productId',
                clicks: { $sum: 1 },
                conversions: {
                    $sum: { $cond: [{ $eq: ['$converted', true] }, 1, 0] }
                },
                revenue: { $sum: '$commission' }
            }
        },
        { $sort: { clicks: -1 } },
        { $limit: 10 },
        {
            $lookup: {
                from: 'products',
                localField: '_id',
                foreignField: '_id',
                as: 'product'
            }
        },
        { $unwind: '$product' },
        {
            $project: {
                _id: 1,
                clicks: 1,
                conversions: 1,
                revenue: 1,
                productName: '$product.name',
                productSlug: '$product.slug'
            }
        }
    ]);

    res.status(200).json({
        success: true,
        data: topProducts
    });
});
