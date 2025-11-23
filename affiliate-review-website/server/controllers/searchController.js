const ErrorResponse = require('../utils/errorResponse');
const asyncHandler = require('../middleware/async');
const Product = require('../models/Product');
const {
    buildSearchQuery,
    buildSortOptions,
    buildPaginationOptions,
    buildFacetAggregation
} = require('../utils/searchHelpers');

// @desc      Search products with advanced filters
// @route     GET /api/v1/search
// @access    Public
exports.searchProducts = asyncHandler(async (req, res, next) => {
    // Build search query
    const searchQuery = buildSearchQuery(req.query);

    // Build sort options
    const sortOptions = buildSortOptions(req.query.sort);

    // Build pagination
    const { page, limit, skip } = buildPaginationOptions(
        req.query.page,
        req.query.limit || 20
    );

    // Execute search query
    const products = await Product.find(searchQuery)
        .populate('category', 'name slug')
        .sort(sortOptions)
        .skip(skip)
        .limit(limit);

    // Get total count for pagination
    const total = await Product.countDocuments(searchQuery);

    // Calculate pagination info
    const pagination = {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
    };

    if (page < pagination.pages) {
        pagination.next = page + 1;
    }

    if (page > 1) {
        pagination.prev = page - 1;
    }

    res.status(200).json({
        success: true,
        count: products.length,
        pagination,
        data: products
    });
});

// @desc      Get search facets (counts by category, price, rating)
// @route     GET /api/v1/search/facets
// @access    Public
exports.getSearchFacets = asyncHandler(async (req, res, next) => {
    // Build base search query (excluding facet filters themselves)
    const baseQuery = {};

    if (req.query.q || req.query.keyword) {
        baseQuery.$text = { $search: req.query.q || req.query.keyword };
    }

    // Build facet aggregation
    const facetPipeline = [
        { $match: baseQuery },
        ...buildFacetAggregation()
    ];

    const facets = await Product.aggregate(facetPipeline);

    res.status(200).json({
        success: true,
        data: facets[0] || {}
    });
});

// @desc      Get autocomplete suggestions
// @route     GET /api/v1/search/autocomplete
// @access    Public
exports.autocomplete = asyncHandler(async (req, res, next) => {
    const { q } = req.query;

    if (!q || q.length < 2) {
        return res.status(200).json({
            success: true,
            data: []
        });
    }

    // Use regex for partial matching (not as performant as text index, but works for autocomplete)
    const suggestions = await Product.find({
        name: { $regex: q, $options: 'i' }
    })
        .select('name slug')
        .limit(10);

    res.status(200).json({
        success: true,
        data: suggestions
    });
});

// @desc      Advanced search with aggregation
// @route     POST /api/v1/search/advanced
// @access    Public
exports.advancedSearch = asyncHandler(async (req, res, next) => {
    const {
        keyword,
        categories,
        minPrice,
        maxPrice,
        minRating,
        tags,
        sortBy,
        page = 1,
        limit = 20
    } = req.body;

    const pipeline = [];

    // Match stage
    const matchStage = { $match: {} };

    if (keyword) {
        matchStage.$match.$text = { $search: keyword };
    }

    if (categories && categories.length > 0) {
        matchStage.$match.category = { $in: categories };
    }

    if (minPrice !== undefined || maxPrice !== undefined) {
        matchStage.$match['pricing.current'] = {};
        if (minPrice !== undefined) {
            matchStage.$match['pricing.current'].$gte = minPrice;
        }
        if (maxPrice !== undefined) {
            matchStage.$match['pricing.current'].$lte = maxPrice;
        }
    }

    if (minRating !== undefined) {
        matchStage.$match['ratings.overall'] = { $gte: minRating };
    }

    if (tags && tags.length > 0) {
        matchStage.$match.tags = { $in: tags };
    }

    pipeline.push(matchStage);

    // Add text score if searching by keyword
    if (keyword) {
        pipeline.push({
            $addFields: {
                score: { $meta: 'textScore' }
            }
        });
    }

    // Sort stage
    let sortStage = { $sort: {} };
    if (keyword) {
        sortStage.$sort.score = -1;
    } else {
        sortStage.$sort = buildSortOptions(sortBy);
    }
    pipeline.push(sortStage);

    // Facet for both results and count
    pipeline.push({
        $facet: {
            results: [
                { $skip: (page - 1) * limit },
                { $limit: limit },
                {
                    $lookup: {
                        from: 'categories',
                        localField: 'category',
                        foreignField: '_id',
                        as: 'categoryInfo'
                    }
                }
            ],
            totalCount: [{ $count: 'count' }]
        }
    });

    const result = await Product.aggregate(pipeline);

    const products = result[0].results;
    const total = result[0].totalCount[0]?.count || 0;

    res.status(200).json({
        success: true,
        count: products.length,
        pagination: {
            page,
            limit,
            total,
            pages: Math.ceil(total / limit)
        },
        data: products
    });
});
