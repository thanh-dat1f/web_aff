import api from './api';

const reviewService = {
    // Get reviews for a product
    getProductReviews: async (productId, params = {}) => {
        const response = await api.get(`/reviews/product/${productId}`, { params });
        return response.data;
    },

    // Get single review
    getReviewById: async (id) => {
        const response = await api.get(`/reviews/${id}`);
        return response.data;
    },

    // Create review
    createReview: async (reviewData) => {
        const response = await api.post('/reviews', reviewData);
        return response.data;
    },

    // Update review
    updateReview: async (id, reviewData) => {
        const response = await api.put(`/reviews/${id}`, reviewData);
        return response.data;
    },

    // Delete review
    deleteReview: async (id) => {
        const response = await api.delete(`/reviews/${id}`);
        return response.data;
    },

    // Vote on review
    voteReview: async (id, voteType) => {
        const response = await api.post(`/reviews/${id}/vote`, { voteType });
        return response.data;
    },

    // Get user's reviews
    getMyReviews: async (params = {}) => {
        const response = await api.get('/reviews/my', { params });
        return response.data;
    },

    // Get all reviews (admin)
    getAllReviews: async (params = {}) => {
        const response = await api.get('/reviews', { params });
        return response.data;
    },

    // Approve review (admin)
    approveReview: async (id) => {
        const response = await api.put(`/reviews/${id}/approve`);
        return response.data;
    },

    // Flag review as spam
    flagReview: async (id, reason) => {
        const response = await api.post(`/reviews/${id}/flag`, { reason });
        return response.data;
    }
};

export default reviewService;
