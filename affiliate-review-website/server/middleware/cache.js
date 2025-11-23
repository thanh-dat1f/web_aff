const { getRedisClient } = require('../config/redis');

/**
 * Redis cache middleware
 * @param {number} duration - Cache duration in seconds
 */
const cache = (duration = 300) => {
    return async (req, res, next) => {
        const redisClient = getRedisClient();

        // Skip caching if Redis not available
        if (!redisClient || !redisClient.isOpen) {
            return next();
        }

        // Only cache GET requests
        if (req.method !== 'GET') {
            return next();
        }

        // Generate cache key from URL and query params
        const key = `cache:${req.originalUrl || req.url}`;

        try {
            // Check if cached response exists
            const cachedResponse = await redisClient.get(key);

            if (cachedResponse) {
                console.log(`Cache HIT: ${key}`.green);
                return res.json(JSON.parse(cachedResponse));
            }

            console.log(`Cache MISS: ${key}`.yellow);

            // Store original res.json
            const originalJson = res.json.bind(res);

            // Override res.json to cache response
            res.json = function (data) {
                // Cache the response
                redisClient.setEx(key, duration, JSON.stringify(data))
                    .catch(err => console.error('Redis cache set error:', err));

                // Send response
                return originalJson(data);
            };

            next();
        } catch (error) {
            console.error('Cache middleware error:', error);
            next();
        }
    };
};

/**
 * Clear cache by pattern
 * @param {string} pattern - Key pattern to delete
 */
const clearCache = async (pattern) => {
    const redisClient = getRedisClient();

    if (!redisClient || !redisClient.isOpen) {
        return;
    }

    try {
        const keys = await redisClient.keys(pattern);
        if (keys.length > 0) {
            await redisClient.del(keys);
            console.log(`Cleared ${keys.length} cache keys matching: ${pattern}`.cyan);
        }
    } catch (error) {
        console.error('Clear cache error:', error);
    }
};

module.exports = { cache, clearCache };
