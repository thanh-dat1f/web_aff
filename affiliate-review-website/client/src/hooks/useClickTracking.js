import { useState } from 'react';
import { toast } from 'react-toastify';
import affiliateService from '../services/affiliateService';

/**
 * Custom hook for tracking affiliate clicks
 */
const useClickTracking = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const trackClick = async (trackingData) => {
        try {
            setLoading(true);
            setError(null);

            const { productId, platform, url } = trackingData;

            // Send tracking request to backend
            const result = await affiliateService.trackClick(productId, platform, url);

            setLoading(false);
            return result.data;

        } catch (err) {
            const errorMessage = err.response?.data?.error || err.message || 'Tracking failed';
            setError(errorMessage);
            setLoading(false);

            // Don't show error to user - tracking should be silent
            console.error('Click tracking error:', errorMessage);

            return null;
        }
    };

    const trackMultipleClicks = async (clicksData) => {
        try {
            setLoading(true);
            setError(null);

            const promises = clicksData.map(data => trackClick(data));
            const results = await Promise.allSettled(promises);

            setLoading(false);
            return results;

        } catch (err) {
            const errorMessage = err.response?.data?.error || err.message || 'Batch tracking failed';
            setError(errorMessage);
            setLoading(false);

            console.error('Batch tracking error:', errorMessage);
            return null;
        }
    };

    return {
        trackClick,
        trackMultipleClicks,
        loading,
        error
    };
};

export default useClickTracking;
