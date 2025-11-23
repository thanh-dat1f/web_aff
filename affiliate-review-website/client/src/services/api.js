import axios from 'axios';
import { toast } from 'react-toastify';
import apiCache from '../utils/apiCache';

const api = axios.create({
    baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api/v1',
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json'
    }
});

// Cacheable GET requests
const CACHEABLE_ENDPOINTS = [
    '/products',
    '/categories',
    '/reviews',
    '/deals'
];

// Request interceptor
api.interceptors.request.use(
    (config) => {
        // Add auth token if available
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        // Check cache for GET requests
        if (config.method === 'get') {
            const isCacheable = CACHEABLE_ENDPOINTS.some(endpoint =>
                config.url.startsWith(endpoint)
            );

            if (isCacheable) {
                const cached = apiCache.get(config.url, config.params);
                if (cached) {
                    // Return cached data wrapped in promise to maintain API contract
                    config.adapter = () => {
                        return Promise.resolve({
                            data: cached,
                            status: 200,
                            statusText: 'OK (Cached)',
                            headers: config.headers,
                            config,
                            request: {}
                        });
                    };
                }
            }
        }

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor
api.interceptors.response.use(
    (response) => {
        // Cache successful GET responses
        if (response.config.method === 'get' && response.status === 200) {
            const isCacheable = CACHEABLE_ENDPOINTS.some(endpoint =>
                response.config.url.startsWith(endpoint)
            );

            if (isCacheable) {
                // Cache for 5 minutes by default
                apiCache.set(response.config.url, response.config.params, response.data);
            }
        }

        return response;
    },
    (error) => {
        // Handle different error types
        if (error.response) {
            // Server responded with error status
            const { status, data } = error.response;

            switch (status) {
                case 401:
                    // Unauthorized - redirect to login
                    localStorage.removeItem('token');
                    localStorage.removeItem('user');
                    window.location.href = '/login';
                    toast.error('Session expired. Please login again.');
                    break;

                case 403:
                    toast.error('Access denied');
                    break;

                case 404:
                    toast.error('Resource not found');
                    break;

                case 429:
                    toast.error('Too many requests. Please try again later.');
                    break;

                case 500:
                case 502:
                case 503:
                    toast.error('Server error. Please try again later.');
                    break;

                default:
                    if (data?.error) {
                        toast.error(data.error);
                    }
            }
        } else if (error.request) {
            // Request made but no response
            toast.error('Network error. Please check your connection.');
        } else {
            // Something else happened
            toast.error('An error occurred. Please try again.');
        }

        return Promise.reject(error);
    }
);

// Utility to invalidate cache
export const invalidateCache = (url, params) => {
    apiCache.clear(url, params);
};

// Utility to clear all cache
export const clearAllCache = () => {
    apiCache.clearAll();
};

export default api;
