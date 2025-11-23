/**
 * API Response Caching Utility
 * Caches API responses in memory and localStorage
 */

class APICache {
    constructor(options = {}) {
        this.memoryCache = new Map();
        this.cachePrefix = options.prefix || 'api_cache_';
        this.defaultTTL = options.ttl || 5 * 60 * 1000; // 5 minutes default
        this.maxMemorySize = options.maxSize || 100; // Max items in memory
        this.useLocalStorage = options.useLocalStorage !== false;
    }

    /**
     * Generate cache key from URL and params
     */
    generateKey(url, params = {}) {
        const paramString = JSON.stringify(params);
        return `${this.cachePrefix}${url}_${paramString}`;
    }

    /**
     * Get cached data
     */
    get(url, params = {}) {
        const key = this.generateKey(url, params);

        // Check memory cache first
        if (this.memoryCache.has(key)) {
            const cached = this.memoryCache.get(key);
            if (Date.now() < cached.expiresAt) {
                return cached.data;
            }
            this.memoryCache.delete(key);
        }

        // Check localStorage
        if (this.useLocalStorage) {
            try {
                const stored = localStorage.getItem(key);
                if (stored) {
                    const cached = JSON.parse(stored);
                    if (Date.now() < cached.expiresAt) {
                        // Restore to memory cache
                        this.memoryCache.set(key, cached);
                        return cached.data;
                    }
                    localStorage.removeItem(key);
                }
            } catch (error) {
                console.error('Cache read error:', error);
            }
        }

        return null;
    }

    /**
     * Set cache data
     */
    set(url, params = {}, data, ttl = this.defaultTTL) {
        const key = this.generateKey(url, params);
        const cached = {
            data,
            expiresAt: Date.now() + ttl,
            cachedAt: Date.now()
        };

        // Set in memory cache
        this.memoryCache.set(key, cached);

        // Limit memory cache size (LRU-like)
        if (this.memoryCache.size > this.maxMemorySize) {
            const firstKey = this.memoryCache.keys().next().value;
            this.memoryCache.delete(firstKey);
        }

        // Set in localStorage
        if (this.useLocalStorage) {
            try {
                localStorage.setItem(key, JSON.stringify(cached));
            } catch (error) {
                // localStorage might be full, clear old entries
                this.clearExpired();
            }
        }
    }

    /**
     * Clear cache for specific URL
     */
    clear(url, params = {}) {
        const key = this.generateKey(url, params);
        this.memoryCache.delete(key);
        if (this.useLocalStorage) {
            localStorage.removeItem(key);
        }
    }

    /**
     * Clear all cache
     */
    clearAll() {
        this.memoryCache.clear();
        if (this.useLocalStorage) {
            Object.keys(localStorage)
                .filter(key => key.startsWith(this.cachePrefix))
                .forEach(key => localStorage.removeItem(key));
        }
    }

    /**
     * Clear expired cache entries
     */
    clearExpired() {
        const now = Date.now();

        // Clear memory cache
        for (const [key, value] of this.memoryCache.entries()) {
            if (now >= value.expiresAt) {
                this.memoryCache.delete(key);
            }
        }

        // Clear localStorage
        if (this.useLocalStorage) {
            Object.keys(localStorage)
                .filter(key => key.startsWith(this.cachePrefix))
                .forEach(key => {
                    try {
                        const cached = JSON.parse(localStorage.getItem(key));
                        if (now >= cached.expiresAt) {
                            localStorage.removeItem(key);
                        }
                    } catch (error) {
                        localStorage.removeItem(key);
                    }
                });
        }
    }

    /**
     * Get cache statistics
     */
    getStats() {
        return {
            memorySize: this.memoryCache.size,
            localStorageSize: this.useLocalStorage
                ? Object.keys(localStorage).filter(k => k.startsWith(this.cachePrefix)).length
                : 0
        };
    }
}

// Create singleton instance
const apiCache = new APICache({
    ttl: 5 * 60 * 1000, // 5 minutes
    maxSize: 100,
    useLocalStorage: true
});

// Clear expired entries periodically
setInterval(() => {
    apiCache.clearExpired();
}, 60 * 1000); // Every minute

export default apiCache;
