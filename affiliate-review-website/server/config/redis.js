const redis = require('redis');

let redisClient = null;

const connectRedis = async () => {
    try {
        if (!process.env.REDIS_URL) {
            console.log('Redis URL not configured, skipping Redis connection'.yellow);
            return null;
        }

        redisClient = redis.createClient({
            url: process.env.REDIS_URL || 'redis://localhost:6379',
            socket: {
                reconnectStrategy: (retries) => {
                    if (retries > 10) {
                        console.log('Max Redis reconnection attempts reached'.red);
                        return new Error('Max retries reached');
                    }
                    return retries * 100; // Exponential backoff
                }
            }
        });

        redisClient.on('error', (err) => {
            console.error('Redis Client Error:', err);
        });

        redisClient.on('connect', () => {
            console.log('Redis connected successfully'.green);
        });

        await redisClient.connect();
        return redisClient;
    } catch (error) {
        console.error('Redis connection error:', error);
        return null;
    }
};

const getRedisClient = () => redisClient;

module.exports = { connectRedis, getRedisClient };
