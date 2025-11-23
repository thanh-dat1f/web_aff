import api from './api';

const productService = {
    // Get all products with filters
    getProducts: async (params = {}) => {
        const response = await api.get('/products', { params });
        return response.data;
    },

    // Get single product by ID
    getProductById: async (id) => {
        const response = await api.get(`/products/${id}`);
        return response.data;
    },

    // Get product by slug
    getProductBySlug: async (slug) => {
        const response = await api.get(`/products/slug/${slug}`);
        return response.data;
    },

    // Get products by category
    getProductsByCategory: async (categorySlug, params = {}) => {
        const response = await api.get(`/products/category/${categorySlug}`, { params });
        return response.data;
    },

    // Search products
    searchProducts: async (query, params = {}) => {
        const response = await api.get('/search', {
            params: { q: query, ...params }
        });
        return response.data;
    },

    // Get featured products
    getFeaturedProducts: async (limit = 10) => {
        const response = await api.get('/products', {
            params: { featured: true, limit }
        });
        return response.data;
    },

    // Get top rated products
    getTopRatedProducts: async (limit = 10) => {
        const response = await api.get('/products', {
            params: { sort: '-ratings.overall', limit }
        });
        return response.data;
    },

    // Compare products
    compareProducts: async (productIds) => {
        const response = await api.post('/products/compare', { productIds });
        return response.data;
    },

    // Create product (admin)
    createProduct: async (productData) => {
        const response = await api.post('/products', productData);
        return response.data;
    },

    // Update product (admin)
    updateProduct: async (id, productData) => {
        const response = await api.put(`/products/${id}`, productData);
        return response.data;
    },

    // Delete product (admin)
    deleteProduct: async (id) => {
        const response = await api.delete(`/products/${id}`);
        return response.data;
    }
};

export default productService;
