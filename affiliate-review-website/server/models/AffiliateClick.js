const mongoose = require('mongoose');

const affiliateClickSchema = new mongoose.Schema({
    productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product',
        required: true
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    platform: {
        type: String,
        required: true,
        enum: ['Shopee', 'Lazada', 'Tiki', 'Amazon', 'Other']
    },
    ipAddress: String,
    userAgent: String,
    referrer: String,
    clickedAt: {
        type: Date,
        default: Date.now
    },
    converted: {
        type: Boolean,
        default: false
    },
    commission: {
        type: Number,
        default: 0
    },
    conversionDate: Date
});

// Index for analytics queries
affiliateClickSchema.index({ clickedAt: 1, platform: 1 });
affiliateClickSchema.index({ productId: 1 });

module.exports = mongoose.model('AffiliateClick', affiliateClickSchema);
