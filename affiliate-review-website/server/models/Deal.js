const mongoose = require('mongoose');

const dealSchema = new mongoose.Schema({
    productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product',
        required: true
    },
    title: {
        type: String,
        required: true,
        trim: true
    },
    description: String,
    discountPercent: {
        type: Number,
        required: true,
        min: 1,
        max: 100
    },
    originalPrice: {
        type: Number,
        required: true
    },
    dealPrice: {
        type: Number,
        required: true
    },
    currency: {
        type: String,
        default: 'VND'
    },
    startDate: {
        type: Date,
        default: Date.now
    },
    endDate: {
        type: Date,
        required: true
    },
    affiliateLink: {
        type: String,
        required: true
    },
    platform: {
        type: String,
        required: true
    },
    couponCode: String,
    featured: {
        type: Boolean,
        default: false
    },
    active: {
        type: Boolean,
        default: true
    }
});

// Index to find active deals
dealSchema.index({ endDate: 1, active: 1 });
dealSchema.index({ featured: 1 });

// Method to check if deal is expired
dealSchema.methods.isExpired = function () {
    return Date.now() > this.endDate;
};

module.exports = mongoose.model('Deal', dealSchema);
