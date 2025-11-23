const mongoose = require('mongoose');
const slugify = require('slugify');

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please add a product name'],
        unique: true,
        trim: true,
        maxlength: [100, 'Name can not be more than 100 characters']
    },
    slug: {
        type: String,
        unique: true,
        index: true
    },
    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Category',
        required: true
    },
    subCategory: {
        type: String,
        trim: true
    },
    description: {
        type: String,
        required: [true, 'Please add a description'],
        maxlength: [500, 'Description can not be more than 500 characters']
    },
    fullReview: {
        type: String,
        required: [true, 'Please add a full review content']
    },
    images: {
        type: [String],
        default: ['no-photo.jpg']
    },
    specifications: {
        type: Map,
        of: String
    },
    prosAndCons: {
        pros: [String],
        cons: [String]
    },
    pricing: {
        current: {
            type: Number,
            required: true
        },
        original: Number,
        currency: {
            type: String,
            default: 'VND'
        }
    },
    affiliateLinks: [{
        platform: {
            type: String,
            required: true,
            enum: ['Shopee', 'Lazada', 'Tiki', 'Amazon', 'Other']
        },
        url: {
            type: String,
            required: true
        },
        commission: Number,
        isBestPrice: {
            type: Boolean,
            default: false
        }
    }],
    ratings: {
        overall: {
            type: Number,
            min: 1,
            max: 5,
            default: 0
        },
        design: { type: Number, min: 1, max: 5 },
        performance: { type: Number, min: 1, max: 5 },
        value: { type: Number, min: 1, max: 5 }
    },
    reviewCount: {
        type: Number,
        default: 0
    },
    expertScore: {
        type: Number,
        min: 0,
        max: 100
    },
    tags: [String],
    featured: {
        type: Boolean,
        default: false
    },
    seo: {
        title: String,
        description: String,
        keywords: [String]
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
}, {
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});

// Create product slug from the name
productSchema.pre('save', function (next) {
    this.slug = slugify(this.name, { lower: true });
    this.updatedAt = Date.now();
    next();
});

// Index for search
productSchema.index({ name: 'text', description: 'text', 'seo.keywords': 'text' });

// Cascade delete reviews when a product is deleted
productSchema.pre('remove', async function (next) {
    console.log(`Reviews being removed from product ${this._id}`);
    await this.model('Review').deleteMany({ productId: this._id });
    next();
});

// Reverse populate with virtuals
productSchema.virtual('reviews', {
    ref: 'Review',
    localField: '_id',
    foreignField: 'productId',
    justOne: false
});

module.exports = mongoose.model('Product', productSchema);
