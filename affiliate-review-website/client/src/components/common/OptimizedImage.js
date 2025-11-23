import React, { useState, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import './OptimizedImage.css';

/**
 * Optimized Image component with lazy loading and WebP support
 */
const OptimizedImage = ({
    src,
    alt,
    width,
    height,
    className = '',
    loading = 'lazy',
    objectFit = 'cover',
    fallback = '/images/placeholder.jpg',
    sizes,
    srcSet,
    useWebP = true
}) => {
    const [imageSrc, setImageSrc] = useState(fallback);
    const [imageLoaded, setImageLoaded] = useState(false);
    const [imageError, setImageError] = useState(false);
    const imgRef = useRef(null);

    useEffect(() => {
        // Check if browser supports IntersectionObserver
        if (!('IntersectionObserver' in window)) {
            setImageSrc(src);
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setImageSrc(src);
                        observer.disconnect();
                    }
                });
            },
            {
                rootMargin: '50px'
            }
        );

        if (imgRef.current) {
            observer.observe(imgRef.current);
        }

        return () => {
            if (observer) {
                observer.disconnect();
            }
        };
    }, [src]);

    const handleLoad = () => {
        setImageLoaded(true);
    };

    const handleError = () => {
        setImageError(true);
        setImageSrc(fallback);
    };

    // Generate WebP srcSet if enabled
    const getWebPSrc = (originalSrc) => {
        if (!useWebP || !originalSrc) return null;
        return originalSrc.replace(/\.(jpg|jpeg|png)$/i, '.webp');
    };

    const webpSrc = getWebPSrc(src);

    return (
        <picture className={`optimized-image-wrapper ${className}`}>
            {useWebP && webpSrc && !imageError && (
                <source srcSet={webpSrc} type="image/webp" sizes={sizes} />
            )}

            <img
                ref={imgRef}
                src={imageSrc}
                srcSet={srcSet}
                sizes={sizes}
                alt={alt}
                width={width}
                height={height}
                loading={loading}
                onLoad={handleLoad}
                onError={handleError}
                className={`optimized-image ${imageLoaded ? 'loaded' : 'loading'}`}
                style={{ objectFit }}
            />
        </picture>
    );
};

OptimizedImage.propTypes = {
    src: PropTypes.string.isRequired,
    alt: PropTypes.string.isRequired,
    width: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    height: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    className: PropTypes.string,
    loading: PropTypes.oneOf(['lazy', 'eager']),
    objectFit: PropTypes.oneOf(['cover', 'contain', 'fill', 'none', 'scale-down']),
    fallback: PropTypes.string,
    sizes: PropTypes.string,
    srcSet: PropTypes.string,
    useWebP: PropTypes.bool
};

export default OptimizedImage;
