import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { FaExternalLinkAlt, FaSpinner } from 'react-icons/fa';
import useClickTracking from '../../hooks/useClickTracking';
import './AffiliateButton.css';

const AffiliateButton = ({
    productId,
    platform,
    url,
    children,
    className = '',
    variant = 'primary',
    size = 'medium',
    fullWidth = false
}) => {
    const { trackClick, loading } = useClickTracking();
    const [isTracking, setIsTracking] = useState(false);

    const handleClick = async (e) => {
        e.preventDefault();

        if (isTracking || loading) return;

        try {
            setIsTracking(true);

            // Track the click
            const result = await trackClick({
                productId,
                platform,
                url
            });

            // Get tracking URL from response or use original URL
            const trackingUrl = result?.trackingUrl || url;

            // Open in new tab
            window.open(trackingUrl, '_blank', 'noopener,noreferrer');

        } catch (error) {
            console.error('Tracking error:', error);
            // Still open the link even if tracking fails
            window.open(url, '_blank', 'noopener,noreferrer');
        } finally {
            setIsTracking(false);
        }
    };

    const buttonClasses = [
        'affiliate-button',
        `affiliate-button-${variant}`,
        `affiliate-button-${size}`,
        fullWidth ? 'affiliate-button-full' : '',
        (isTracking || loading) ? 'affiliate-button-loading' : '',
        className
    ].filter(Boolean).join(' ');

    return (
        <button
            className={buttonClasses}
            onClick={handleClick}
            disabled={isTracking || loading}
        >
            {(isTracking || loading) ? (
                <>
                    <FaSpinner className="spinner" />
                    <span>Loading...</span>
                </>
            ) : (
                <>
                    <span>{children || `Buy on ${platform}`}</span>
                    <FaExternalLinkAlt className="external-icon" />
                </>
            )}
        </button>
    );
};

AffiliateButton.propTypes = {
    productId: PropTypes.string.isRequired,
    platform: PropTypes.string.isRequired,
    url: PropTypes.string.isRequired,
    children: PropTypes.node,
    className: PropTypes.string,
    variant: PropTypes.oneOf(['primary', 'secondary', 'accent']),
    size: PropTypes.oneOf(['small', 'medium', 'large']),
    fullWidth: PropTypes.bool
};

export default AffiliateButton;
