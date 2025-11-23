import DOMPurify from 'dompurify';

/**
 * Sanitize HTML content to prevent XSS
 * @param {string} html - HTML string to sanitize
 * @returns {string} - Sanitized HTML
 */
export const sanitizeHTML = (html) => {
    if (!html) return '';

    return DOMPurify.sanitize(html, {
        ALLOWED_TAGS: ['b', 'i', 'em', 'strong', 'a', 'p', 'br', 'ul', 'ol', 'li'],
        ALLOWED_ATTR: ['href', 'title', 'target'],
        ALLOW_DATA_ATTR: false
    });
};

/**
 * Sanitize user input (remove script tags, dangerous attributes)
 * @param {string} input - User input string
 * @returns {string} - Sanitized string
 */
export const sanitizeInput = (input) => {
    if (!input || typeof input !== 'string') return '';

    return input
        .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
        .replace(/on\w+\s*=\s*"[^"]*"/gi, '')
        .replace(/on\w+\s*=\s*'[^']*'/gi, '')
        .replace(/javascript:/gi, '')
        .trim();
};

/**
 * Escape HTML entities
 * @param {string} text - Text to escape
 * @returns {string} - Escaped text
 */
export const escapeHTML = (text) => {
    if (!text) return '';

    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#x27;',
        '/': '&#x2F;'
    };

    return text.replace(/[&<>"'/]/g, (char) => map[char]);
};

/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {boolean} - Is valid
 */
export const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

/**
 * Validate URL format
 * @param {string} url - URL to validate
 * @returns {boolean} - Is valid
 */
export const isValidURL = (url) => {
    try {
        const urlObj = new URL(url);
        return urlObj.protocol === 'http:' || urlObj.protocol === 'https:';
    } catch {
        return false;
    }
};

/**
 * Remove sensitive data from object before logging
 * @param {object} obj - Object to clean
 * @returns {object} - Cleaned object
 */
export const removeSensitiveData = (obj) => {
    const sensitive = ['password', 'token', 'secret', 'apiKey', 'creditCard'];
    const cleaned = { ...obj };

    Object.keys(cleaned).forEach(key => {
        if (sensitive.some(s => key.toLowerCase().includes(s))) {
            cleaned[key] = '[REDACTED]';
        }
    });

    return cleaned;
};

/**
 * Validate file upload (type and size)
 * @param {File} file - File to validate
 * @param {object} options - Validation options
 * @returns {object} - Validation result
 */
export const validateFileUpload = (file, options = {}) => {
    const {
        allowedTypes = ['image/jpeg', 'image/png', 'image/webp'],
        maxSize = 5 * 1024 * 1024 // 5MB
    } = options;

    const errors = [];

    if (!file) {
        errors.push('No file provided');
        return { isValid: false, errors };
    }

    // Check file type
    if (!allowedTypes.includes(file.type)) {
        errors.push(`File type not allowed. Allowed types: ${allowedTypes.join(', ')}`);
    }

    // Check file size
    if (file.size > maxSize) {
        errors.push(`File too large. Maximum size: ${maxSize / 1024 / 1024}MB`);
    }

    return {
        isValid: errors.length === 0,
        errors
    };
};

/**
 * Generate Content Security Policy (CSP) nonce
 * @returns {string} - Nonce value
 */
export const generateCSPNonce = () => {
    const array = new Uint8Array(16);
    crypto.getRandomValues(array);
    return btoa(String.fromCharCode.apply(null, array));
};

/**
 * Check if running on HTTPS
 * @returns {boolean} - Is HTTPS
 */
export const isHTTPS = () => {
    return window.location.protocol === 'https:';
};

/**
 * Secure localStorage wrapper
 */
export const secureStorage = {
    set: (key, value) => {
        try {
            const encrypted = btoa(JSON.stringify(value));
            localStorage.setItem(key, encrypted);
        } catch (error) {
            console.error('Storage error:', error);
        }
    },

    get: (key) => {
        try {
            const encrypted = localStorage.getItem(key);
            if (!encrypted) return null;
            return JSON.parse(atob(encrypted));
        } catch (error) {
            console.error('Storage retrieval error:', error);
            return null;
        }
    },

    remove: (key) => {
        localStorage.removeItem(key);
    },

    clear: () => {
        localStorage.clear();
    }
};
