const Product = require('../models/Product');
const Review = require('../models/Review');
const User = require('../models/User');
const Category = require('../models/Category');
const AffiliateClick = require('../models/AffiliateClick');

/**
 * Create database indexes for performance optimization
 */
const createIndexes = async () => {
    try {
        console.log('Creating database indexes...'.cyan);

        // Product indexes
        await Product.collection.createIndex({ slug: 1 }, { unique: true });
        await Product.collection.createIndex({ category: 1 });
        await Product.collection.createIndex({ status: 1 });
        await Product.collection.createIndex({ 'ratings.overall': -1 });
        await Product.collection.createIndex({ createdAt: -1 });
        await Product.collection.createIndex({ name: 'text', description: 'text' });
        await Product.collection.createIndex({
            'pricing.current': 1,
            'ratings.overall': -1
        }); // Compound index for filtering

        console.log('✓ Product indexes created'.green);

        // Review indexes
        await Review.collection.createIndex({ productId: 1 });
        await Review.collection.createIndex({ userId: 1 });
        await Review.collection.createIndex({ status: 1 });
        await Review.collection.createIndex({ rating: -1 });
        await Review.collection.createIndex({ createdAt: -1 });
        await Review.collection.createIndex({
            productId: 1,
            status: 1,
            createdAt: -1
        }); // Compound index

        console.log('✓ Review indexes created'.green);

        // User indexes
        await User.collection.createIndex({ email: 1 }, { unique: true });
        await User.collection.createIndex({ role: 1 });

        console.log('✓ User indexes created'.green);

        // Category indexes
        await Category.collection.createIndex({ slug: 1 }, { unique: true });
        await Category.collection.createIndex({ parent: 1 });

        console.log('✓ Category indexes created'.green);

        // AffiliateClick indexes
        await AffiliateClick.collection.createIndex({ productId: 1 });
        await AffiliateClick.collection.createIndex({ platform: 1 });
        await AffiliateClick.collection.createIndex({ createdAt: -1 });
        await AffiliateClick.collection.createIndex({ converted: 1 });
        await AffiliateClick.collection.createIndex({
            productId: 1,
            platform: 1,
            createdAt: -1
        }); // Compound index for analytics

        console.log('✓ AffiliateClick indexes created'.green);

        console.log('All database indexes created successfully!'.green.bold);
    } catch (error) {
        console.error('Error creating indexes:', error);
    }
};

/**
 * List all indexes
 */
const listIndexes = async () => {
    try {
        console.log('\n=== Database Indexes ===\n'.cyan.bold);

        const models = [
            { name: 'Product', model: Product },
            { name: 'Review', model: Review },
            { name: 'User', model: User },
            { name: 'Category', model: Category },
            { name: 'AffiliateClick', model: AffiliateClick }
        ];

        for (const { name, model } of models) {
            const indexes = await model.collection.getIndexes();
            console.log(`${name} Indexes:`.yellow);
            console.log(JSON.stringify(indexes, null, 2));
            console.log('');
        }
    } catch (error) {
        console.error('Error listing indexes:', error);
    }
};

module.exports = { createIndexes, listIndexes };
