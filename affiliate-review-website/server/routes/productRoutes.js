const express = require('express');
const {
    getProducts,
    getProduct,
    getProductBySlug,
    createProduct,
    updateProduct,
    deleteProduct,
    getFeaturedProducts,
    productPhotoUpload
} = require('../controllers/productController');

// Include other resource routers
const reviewRouter = require('./reviewRoutes');

const router = express.Router();

// Re-route into other resource routers
router.use('/:productId/reviews', reviewRouter);

const { protect, authorize } = require('../middleware/authMiddleware');

router
    .route('/')
    .get(getProducts)
    .post(protect, authorize('admin', 'expert'), createProduct);

router.route('/featured').get(getFeaturedProducts);

router.route('/slug/:slug').get(getProductBySlug);

router
    .route('/:id')
    .get(getProduct)
    .put(protect, authorize('admin', 'expert'), updateProduct)
    .delete(protect, authorize('admin'), deleteProduct);

router
    .route('/:id/photo')
    .put(protect, authorize('admin', 'expert'), productPhotoUpload);

module.exports = router;
