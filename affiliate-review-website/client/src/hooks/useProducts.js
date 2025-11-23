import { useState, useCallback } from 'react';
import productService from '../services/productService';
import useFetch from './useFetch';

/**
 * Custom hook for fetching products with various filters
 */
export const useProducts = (params = {}, autoFetch = true) => {
    const [filters, setFilters] = useState(params);

    const fetchFunction = useCallback(() => {
        return productService.getProducts(filters);
    }, [filters]);

    const { data, loading, error, refetch } = useFetch(
        fetchFunction,
        autoFetch ? [filters] : [],
        { data: [], pagination: {} }
    );

    const updateFilters = (newFilters) => {
        setFilters(prev => ({ ...prev, ...newFilters }));
    };

    return {
        products: data?.data || [],
        pagination: data?.pagination || {},
        loading,
        error,
        refetch,
        updateFilters
    };
};

/**
 * Custom hook for fetching a single product by slug
 */
export const useProduct = (slug) => {
    const fetchFunction = useCallback(() => {
        return productService.getProductBySlug(slug);
    }, [slug]);

    const { data, loading, error, refetch } = useFetch(
        fetchFunction,
        [slug],
        null
    );

    return {
        product: data?.data || null,
        loading,
        error,
        refetch
    };
};

/**
 * Custom hook for fetching featured products
 */
export const useFeaturedProducts = (limit = 10) => {
    const fetchFunction = useCallback(() => {
        return productService.getFeaturedProducts(limit);
    }, [limit]);

    const { data, loading, error, refetch } = useFetch(
        fetchFunction,
        [limit],
        { data: [] }
    );

    return {
        products: data?.data || [],
        loading,
        error,
        refetch
    };
};

/**
 * Custom hook for searching products
 */
export const useProductSearch = (query, params = {}) => {
    const [searchQuery, setSearchQuery] = useState(query);
    const [searchParams, setSearchParams] = useState(params);

    const fetchFunction = useCallback(() => {
        if (!searchQuery) return Promise.resolve({ data: [] });
        return productService.searchProducts(searchQuery, searchParams);
    }, [searchQuery, searchParams]);

    const { data, loading, error, refetch } = useFetch(
        fetchFunction,
        [searchQuery, searchParams],
        { data: [], pagination: {} }
    );

    return {
        results: data?.data || [],
        pagination: data?.pagination || {},
        loading,
        error,
        refetch,
        setSearchQuery,
        setSearchParams
    };
};
