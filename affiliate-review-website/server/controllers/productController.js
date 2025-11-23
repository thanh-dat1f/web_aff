const path = require('path');
const ErrorResponse = require('../utils/errorResponse');
const asyncHandler = require('../middleware/async');
const Product = require('../models/Product');

// @desc      Get all products
// @route     GET /api/v1/products
// @access    Public
exports.getProducts = asyncHandler(async (req, res, next) => {
    let query;

    // Copy req.query
    const reqQuery = { ...req.query };

    // Fields to exclude
    const removeFields = ['select', 'sort', 'page', 'limit', 'keyword'];

    // Loop over removeFields and delete them from reqQuery
    removeFields.forEach(param => delete reqQuery[param]);

    // Create query string
    let queryStr = JSON.stringify(reqQuery);

    // Create operators ($gt, $gte, etc)
    queryStr = queryStr.replace(/\b(gt|gte|lt|lte|in)\b/g, match => `$${match}`);

    // Finding resource
    let dbQuery = JSON.parse(queryStr);

    // Search by keyword
    if (req.query.keyword) {
        dbQuery.$text = { $search: req.query.keyword };
    }

    query = Product.find(dbQuery).populate('category', 'name slug');

    // Select Fields
    if (req.query.select) {
        const fields = req.query.select.split(',').join(' ');
        query = query.select(fields);
    }

    // Sort
    if (req.query.sort) {
        const sortBy = req.query.sort.split(',').join(' ');
        query = query.sort(sortBy);
    } else {
        query = query.sort('-createdAt');
    }

    // Pagination
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;
    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;
    const total = await Product.countDocuments(dbQuery);

    query = query.skip(startIndex).limit(limit);

    // Executing query
    const products = await query;

    // Pagination result
    const pagination = {};

    if (endIndex < total) {
        pagination.next = {
            page: page + 1,
            limit
        };
    }

    if (startIndex > 0) {
        pagination.prev = {
            page: page - 1,
            limit
        };
    }

    res.status(200).json({
        success: true,
        count: products.length,
        pagination,
        data: products
    });
});

// @desc      Get single product
// @route     GET /api/v1/products/:id
// @access    Public
exports.getProduct = asyncHandler(async (req, res, next) => {
    const product = await Product.findById(req.params.id)
        .populate('category', 'name slug icon')
        .populate('reviews');

    if (!product) {
        return next(
            new ErrorResponse(`Product not found with id of ${req.params.id}`, 404)
        );
    }

    // Increment views (simple implementation)
    // In production, you might want to use a more sophisticated method or analytics service
    // product.views = (product.views || 0) + 1;
    // await product.save({ validateBeforeSave: false });

    res.status(200).json({
        success: true,
        data: product
    });
});

// @desc      Get single product by slug
// @route     GET /api/v1/products/slug/:slug
// @access    Public
exports.getProductBySlug = asyncHandler(async (req, res, next) => {
    const product = await Product.findOne({ slug: req.params.slug })
        .populate('category', 'name slug icon')
        .populate('reviews');

    if (!product) {
        return next(
            new ErrorResponse(`Product not found with slug of ${req.params.slug}`, 404)
        );
    }

    res.status(200).json({
        success: true,
        data: product
    });
});

// @desc      Create new product
// @route     POST /api/v1/products
// @access    Private (Admin/Expert)
exports.createProduct = asyncHandler(async (req, res, next) => {
    // Add user to req.body
    req.body.createdBy = req.user.id;

    const product = await Product.create(req.body);

    res.status(201).json({
        success: true,
        data: product
    });
});

// @desc      Update product
// @route     PUT /api/v1/products/:id
// @access    Private (Admin/Expert)
exports.updateProduct = asyncHandler(async (req, res, next) => {
    let product = await Product.findById(req.params.id);

    if (!product) {
        return next(
            new ErrorResponse(`Product not found with id of ${req.params.id}`, 404)
        );
    }

    // Make sure user is product owner or admin
    if (product.createdBy.toString() !== req.user.id && req.user.role !== 'admin') {
        return next(
            new ErrorResponse(
                `User ${req.user.id} is not authorized to update this product`,
                401
            )
        );
    }

    product = await Product.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true
    });

    res.status(200).json({
        success: true,
        data: product
    });
});

// @desc      Delete product
// @route     DELETE /api/v1/products/:id
// @access    Private (Admin)
exports.deleteProduct = asyncHandler(async (req, res, next) => {
    const product = await Product.findById(req.params.id);

    if (!product) {
        return next(
            new ErrorResponse(`Product not found with id of ${req.params.id}`, 404)
        );
    }

    // Make sure user is admin (only admin can delete for now, or owner)
    if (req.user.role !== 'admin') {
        return next(
            new ErrorResponse(
                `User ${req.user.id} is not authorized to delete this product`,
                401
            )
        );
    }

    await product.remove();

    res.status(200).json({
        success: true,
        data: {}
    });
});

// @desc      Get featured products
// @route     GET /api/v1/products/featured
// @access    Public
exports.getFeaturedProducts = asyncHandler(async (req, res, next) => {
    const products = await Product.find({ featured: true }).limit(10);

    res.status(200).json({
        success: true,
        count: products.length,
        data: products
    });
});

// @desc      Search products
// @route     GET /api/v1/products/search/:keyword
// @access    Public
exports.searchProducts = asyncHandler(async (req, res, next) => {
    // This is handled in getProducts via query param, but kept for direct route if needed
    const products = await Product.find({
        $text: { $search: req.params.keyword }
    });

    res.status(200).json({
        success: true,
        count: products.length,
        data: products
    });
});

// @desc      Upload photo for product
// @route     PUT /api/v1/products/:id/photo
// @access    Private
exports.productPhotoUpload = asyncHandler(async (req, res, next) => {
    const product = await Product.findById(req.params.id);

    if (!product) {
        return next(
            new ErrorResponse(`Product not found with id of ${req.params.id}`, 404)
        );
    }

    // Make sure user is product owner or admin
    if (product.createdBy.toString() !== req.user.id && req.user.role !== 'admin') {
        return next(
            new ErrorResponse(
                `User ${req.user.id} is not authorized to update this product`,
                401
            )
        );
    }

    if (!req.files) {
        return next(new ErrorResponse(`Please upload a file`, 400));
    }

    const file = req.files.file;

    // Make sure the image is a photo
    if (!file.mimetype.startsWith('image')) {
        return next(new ErrorResponse(`Please upload an image file`, 400));
    }

    // Check filesize
    if (file.size > process.env.MAX_FILE_UPLOAD) {
        return next(
            new ErrorResponse(
                `Please upload an image less than ${process.env.MAX_FILE_UPLOAD}`,
                400
            )
        );
    }

    // Create custom filename
    file.name = `photo_${product._id}${path.parse(file.name).ext}`;

    file.mv(`${process.env.FILE_UPLOAD_PATH}/${file.name}`, async err => {
        if (err) {
            console.error(err);
            return next(new ErrorResponse(`Problem with file upload`, 500));
        }

        await Product.findByIdAndUpdate(req.params.id, {
            $push: { images: file.name }
        });

        res.status(200).json({
            success: true,
            data: file.name
        });
    });
});
