/**
 * Image optimization utilities
 */

/**
 * Generate responsive image srcSet
 * @param {string} baseUrl - Base image URL
 * @param {array} sizes - Array of widths [320, 640, 1024, 1920]
 * @returns {string} srcSet string
 */
export const generateSrcSet = (baseUrl, sizes = [320, 640, 1024, 1920]) => {
    return sizes
        .map(size => `${baseUrl}?w=${size} ${size}w`)
        .join(', ');
};

/**
 * Generate sizes attribute for responsive images
 * @param {object} breakpoints - Object with breakpoint values
 * @returns {string} sizes string
 */
export const generateSizes = (breakpoints = {}) => {
    const defaultBreakpoints = {
        mobile: { maxWidth: 480, imageWidth: '100vw' },
        tablet: { maxWidth: 768, imageWidth: '50vw' },
        desktop: { maxWidth: 1024, imageWidth: '33vw' },
        large: { imageWidth: '25vw' }
    };

    const bp = { ...defaultBreakpoints, ...breakpoints };

    return [
        `(max-width: ${bp.mobile.maxWidth}px) ${bp.mobile.imageWidth}`,
        `(max-width: ${bp.tablet.maxWidth}px) ${bp.tablet.imageWidth}`,
        `(max-width: ${bp.desktop.maxWidth}px) ${bp.desktop.imageWidth}`,
        bp.large.imageWidth
    ].join(', ');
};

/**
 * Convert image URL to WebP
 * @param {string} url - Original image URL
 * @returns {string} WebP URL
 */
export const toWebP = (url) => {
    if (!url) return '';
    return url.replace(/\.(jpg|jpeg|png)$/i, '.webp');
};

/**
 * Get optimized image URL with width parameter
 * @param {string} url - Original image URL
 * @param {number} width - Desired width
 * @returns {string} Optimized URL
 */
export const getOptimizedUrl = (url, width) => {
    if (!url) return '';
    const separator = url.includes('?') ? '&' : '?';
    return `${url}${separator}w=${width}&q=80&fm=webp`;
};

/**
 * Preload critical images
 * @param {array} imageUrls - Array of image URLs to preload
 */
export const preloadImages = (imageUrls) => {
    imageUrls.forEach(url => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.as = 'image';
        link.href = url;
        link.type = 'image/webp';
        document.head.appendChild(link);
    });
};

/**
 * Lazy load images using Intersection Observer
 * @param {HTMLElement} element - Image element
 * @param {function} callback - Callback when image is visible
 */
export const observeImage = (element, callback) => {
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    callback();
                    observer.unobserve(element);
                }
            });
        },
        {
            rootMargin: '50px'
        }
    );

    observer.observe(element);
    return observer;
};

/**
 * Get image dimensions from URL
 * @param {string} url - Image URL
 * @returns {Promise<object>} Object with width and height
 */
export const getImageDimensions = (url) => {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => {
            resolve({ width: img.width, height: img.height });
        };
        img.onerror = reject;
        img.src = url;
    });
};

/**
 * Calculate aspect ratio
 * @param {number} width - Image width
 * @param {number} height - Image height
 * @returns {string} Aspect ratio (e.g., "16:9")
 */
export const getAspectRatio = (width, height) => {
    const gcd = (a, b) => b === 0 ? a : gcd(b, a % b);
    const divisor = gcd(width, height);
    return `${width / divisor}:${height / divisor}`;
};
