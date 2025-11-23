const crypto = require('crypto');

// Store for CSRF tokens (in production, use Redis)
const csrfTokens = new Map();

/**
 * Generate CSRF token
 * @param {string} userId - User ID
 * @returns {string} - CSRF token
 */
const generateCSRFToken = (userId) => {
    const token = crypto.randomBytes(32).toString('hex');
    const timestamp = Date.now();

    // Store token with expiry (1 hour)
    csrfTokens.set(token, {
        userId,
        timestamp,
        expiresAt: timestamp + 60 * 60 * 1000
    });

    // Clean up expired tokens
    cleanupExpiredTokens();

    return token;
};

/**
 * Verify CSRF token
 * @param {string} token - Token to verify
 * @param {string} userId - User ID
 * @returns {boolean} - Is valid
 */
const verifyCSRFToken = (token, userId) => {
    const tokenData = csrfTokens.get(token);

    if (!tokenData) {
        return false;
    }

    // Check if expired
    if (Date.now() > tokenData.expiresAt) {
        csrfTokens.delete(token);
        return false;
    }

    // Check if token belongs to user
    if (tokenData.userId !== userId) {
        return false;
    }

    return true;
};

/**
 * Remove CSRF token after use
 * @param {string} token - Token to remove
 */
const removeCSRFToken = (token) => {
    csrfTokens.delete(token);
};

/**
 * Clean up expired tokens
 */
const cleanupExpiredTokens = () => {
    const now = Date.now();

    for (const [token, data] of csrfTokens.entries()) {
        if (now > data.expiresAt) {
            csrfTokens.delete(token);
        }
    }
};

/**
 * CSRF protection middleware
 */
const csrfProtection = (req, res, next) => {
    // Skip for GET requests
    if (req.method === 'GET') {
        return next();
    }

    // Get token from header
    const token = req.headers['x-csrf-token'];

    if (!token) {
        return res.status(403).json({
            success: false,
            error: 'CSRF token missing'
        });
    }

    // Verify token
    const userId = req.user ? req.user._id.toString() : null;

    if (!verifyCSRFToken(token, userId)) {
        return res.status(403).json({
            success: false,
            error: 'Invalid CSRF token'
        });
    }

    next();
};

/**
 * Generate CSRF token endpoint
 */
const getCSRFToken = (req, res) => {
    const userId = req.user ? req.user._id.toString() : 'anonymous';
    const token = generateCSRFToken(userId);

    res.json({
        success: true,
        csrfToken: token
    });
};

// Cleanup expired tokens every 10 minutes
setInterval(cleanupExpiredTokens, 10 * 60 * 1000);

module.exports = {
    generateCSRFToken,
    verifyCSRFToken,
    removeCSRFToken,
    csrfProtection,
    getCSRFToken
};
