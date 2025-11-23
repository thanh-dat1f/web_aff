// Build search query from request parameters
exports.buildSearchQuery = (queryParams) => {
    const query = {};

    // Full-text search
    if (queryParams.q || queryParams.keyword) {
        query.$text = { $search: queryParams.q || queryParams.keyword };
    }

    // Category filter
    if (queryParams.category) {
        query.category = queryParams.category;
    }

    // Price range filter
    if (queryParams.minPrice || queryParams.maxPrice) {
        query['pricing.current'] = {};
        if (queryParams.minPrice) {
            query['pricing.current'].$gte = parseFloat(queryParams.minPrice);
        }
        if (queryParams.maxPrice) {
            query['pricing.current'].$lte = parseFloat(queryParams.maxPrice);
        }
    }

    // Rating filter
    if (queryParams.minRating) {
        query['ratings.overall'] = { $gte: parseFloat(queryParams.minRating) };
    }

    // Featured filter
    if (queryParams.featured !== undefined) {
        query.featured = queryParams.featured === 'true';
    }

    // Tags filter
    if (queryParams.tags) {
        const tags = queryParams.tags.split(',');
        query.tags = { $in: tags };
    }

    return query;
};

// Parse and build sort options
exports.buildSortOptions = (sortParam) => {
    let sort = {};

    if (!sortParam) {
        return '-createdAt'; // Default: newest first
    }

    switch (sortParam) {
        case 'price_asc':
            sort = { 'pricing.current': 1 };
            break;
        case 'price_desc':
            sort = { 'pricing.current': -1 };
            break;
        case 'rating':
            sort = { 'ratings.overall': -1 };
            break;
        case 'newest':
            sort = { createdAt: -1 };
            break;
        case 'popular':
            sort = { reviewCount: -1 };
            break;
        case 'name':
            sort = { name: 1 };
            break;
        default:
            sort = { createdAt: -1 };
    }

    return sort;
};

// Build pagination options
exports.buildPaginationOptions = (page = 1, limit = 10) => {
    const parsedPage = parseInt(page, 10);
    const parsedLimit = parseInt(limit, 10);

    const skip = (parsedPage - 1) * parsedLimit;

    return {
        page: parsedPage,
        limit: parsedLimit,
        skip
    };
};

// Build facets for aggregation (count by category, price range, etc.)
exports.buildFacetAggregation = () => {
    return [
        {
            $facet: {
                // Group by category
                byCategory: [
                    {
                        $group: {
                            _id: '$category',
                            count: { $sum: 1 }
                        }
                    },
                    {
                        $lookup: {
                            from: 'categories',
                            localField: '_id',
                            foreignField: '_id',
                            as: 'categoryInfo'
                        }
                    },
                    {
                        $unwind: '$categoryInfo'
                    },
                    {
                        $project: {
                            category: '$categoryInfo.name',
                            categoryId: '$_id',
                            count: 1
                        }
                    }
                ],
                // Group by price ranges
                byPriceRange: [
                    {
                        $bucket: {
                            groupBy: '$pricing.current',
                            boundaries: [0, 500000, 1000000, 5000000, 10000000, 50000000],
                            default: 'Other',
                            output: {
                                count: { $sum: 1 }
                            }
                        }
                    }
                ],
                // Group by rating
                byRating: [
                    {
                        $bucket: {
                            groupBy: '$ratings.overall',
                            boundaries: [0, 1, 2, 3, 4, 5],
                            default: 'Unrated',
                            output: {
                                count: { $sum: 1 }
                            }
                        }
                    }
                ]
            }
        }
    ];
};
