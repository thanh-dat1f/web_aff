import { useState, useCallback } from 'react';
import reviewService from '../services/reviewService';
import useFetch from './useFetch';

/**
 * Custom hook for fetching reviews for a product
 */
export const useProductReviews = (productId, params = {}) => {
    const [filters, setFilters] = useState(params);

    const fetchFunction = useCallback(() => {
        if (!productId) return Promise.resolve({ data: [] });
        return reviewService.getProductReviews(productId, filters);
    }, [productId, filters]);

    const { data, loading, error, refetch } = useFetch(
        fetchFunction,
        [productId, filters],
        { data: [], pagination: {} }
    );

    const updateFilters = (newFilters) => {
        setFilters(prev => ({ ...prev, ...newFilters }));
    };

    return {
        reviews: data?.data || [],
        pagination: data?.pagination || {},
        loading,
        error,
        refetch,
        updateFilters
    };
};

/**
 * Custom hook for fetching user's reviews
 */
export const useMyReviews = (params = {}) => {
    const fetchFunction = useCallback(() => {
        return reviewService.getMyReviews(params);
    }, [params]);

    const { data, loading, error, refetch } = useFetch(
        fetchFunction,
        [params],
        { data: [] }
    );

    return {
        reviews: data?.data || [],
        loading,
        error,
        refetch
    };
};

/**
 * Custom hook for submitting a review
 */
export const useSubmitReview = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(false);

    const submitReview = async (reviewData) => {
        try {
            setLoading(true);
            setError(null);
            setSuccess(false);

            const result = await reviewService.createReview(reviewData);

            setSuccess(true);
            setLoading(false);
            return { success: true, data: result.data };
        } catch (err) {
            const errorMessage = err.response?.data?.error || err.message || 'Failed to submit review';
            setError(errorMessage);
            setLoading(false);
            return { success: false, error: errorMessage };
        }
    };

    return {
        submitReview,
        loading,
        error,
        success
    };
};

/**
 * Custom hook for voting on reviews
 */
export const useVoteReview = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const vote = async (reviewId, voteType) => {
        try {
            setLoading(true);
            setError(null);

            const result = await reviewService.voteReview(reviewId, voteType);

            setLoading(false);
            return { success: true, data: result.data };
        } catch (err) {
            const errorMessage = err.response?.data?.error || err.message || 'Failed to vote';
            setError(errorMessage);
            setLoading(false);
            return { success: false, error: errorMessage };
        }
    };

    return {
        vote,
        loading,
        error
    };
};
