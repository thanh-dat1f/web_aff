const express = require('express');
const rateLimit = require('express-rate-limit');
const {
    trackClick,
    trackConversion,
    getStats,
    getTopProducts
} = require('../controllers/affiliateController');

const router = express.Router();

const { protect, authorize } = require('../middleware/authMiddleware');

// Rate limiting for tracking clicks to prevent abuse
const trackLimiter = rateLimit({
    windowMs: 1 * 60 * 1000, // 1 minute
    max: 60, // limit each IP to 60 requests per windowMs
    message: 'Too many tracking requests from this IP, please try again later'
});

router.post('/track', trackLimiter, trackClick);
router.post('/webhook', trackConversion);

router.get('/stats', protect, authorize('admin'), getStats);
router.get('/top-products', protect, authorize('admin'), getTopProducts);

module.exports = router;
