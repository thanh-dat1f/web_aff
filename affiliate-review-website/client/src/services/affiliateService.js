import api from './api';

const affiliateService = {
    // Track affiliate click
    trackClick: async (productId, platform, url) => {
        const response = await api.post('/affiliate/track', {
            productId,
            platform,
            url
        });
        return response.data;
    },

    // Get affiliate stats (admin)
    getStats: async (params = {}) => {
        const response = await api.get('/affiliate/stats', { params });
        return response.data;
    },

    // Get clicks by product
    getProductClicks: async (productId, params = {}) => {
        const response = await api.get(`/affiliate/clicks/product/${productId}`, { params });
        return response.data;
    },

    // Get revenue data (admin)
    getRevenue: async (params = {}) => {
        const response = await api.get('/affiliate/revenue', { params });
        return response.data;
    }
};

export default affiliateService;
