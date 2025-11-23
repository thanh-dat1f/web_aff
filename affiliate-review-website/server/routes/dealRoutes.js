const express = require('express');
const {
    getDeals,
    getDeal,
    createDeal,
    updateDeal,
    deleteDeal,
    getExpiringDeals
} = require('../controllers/dealController');

const router = express.Router();

const { protect, authorize } = require('../middleware/authMiddleware');

router.get('/expiring', getExpiringDeals);

router
    .route('/')
    .get(getDeals)
    .post(protect, authorize('admin'), createDeal);

router
    .route('/:id')
    .get(getDeal)
    .put(protect, authorize('admin'), updateDeal)
    .delete(protect, authorize('admin'), deleteDeal);

module.exports = router;
