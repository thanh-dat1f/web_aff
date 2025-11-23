import { useState, useEffect } from 'react';

/**
 * Custom hook for data fetching with loading, error, and success states
 * @param {Function} fetchFunction - Async function to fetch data
 * @param {Array} dependencies - Dependencies array for useEffect
 * @param {*} initialData - Initial data value
 */
const useFetch = (fetchFunction, dependencies = [], initialData = null) => {
    const [data, setData] = useState(initialData);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let cancelled = false;

        const fetchData = async () => {
            try {
                setLoading(true);
                setError(null);

                const result = await fetchFunction();

                if (!cancelled) {
                    setData(result.data || result);
                    setLoading(false);
                }
            } catch (err) {
                if (!cancelled) {
                    setError(err.response?.data?.error || err.message || 'An error occurred');
                    setLoading(false);
                }
            }
        };

        fetchData();

        return () => {
            cancelled = true;
        };
    }, dependencies);

    const refetch = async () => {
        try {
            setLoading(true);
            setError(null);

            const result = await fetchFunction();
            setData(result.data || result);
            setLoading(false);
        } catch (err) {
            setError(err.response?.data?.error || err.message || 'An error occurred');
            setLoading(false);
        }
    };

    return { data, loading, error, refetch };
};

export default useFetch;
