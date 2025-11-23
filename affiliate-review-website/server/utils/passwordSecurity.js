const crypto = require('crypto');

/**
 * Password strength checker
 * @param {string} password - Password to check
 * @returns {object} - Strength score and feedback
 */
const checkPasswordStrength = (password) => {
    let score = 0;
    const feedback = [];

    // Length check
    if (password.length >= 8) score += 1;
    if (password.length >= 12) score += 1;
    if (password.length >= 16) score += 1;
    else if (password.length < 8) {
        feedback.push('Password should be at least 8 characters');
    }

    // Character variety checks
    if (/[a-z]/.test(password)) score += 1;
    else feedback.push('Add lowercase letters');

    if (/[A-Z]/.test(password)) score += 1;
    else feedback.push('Add uppercase letters');

    if (/\d/.test(password)) score += 1;
    else feedback.push('Add numbers');

    if (/[@$!%*?&#]/.test(password)) score += 1;
    else feedback.push('Add special characters (@$!%*?&#)');

    // Common password check
    const commonPasswords = ['password', '12345678', 'qwerty', 'abc123'];
    if (commonPasswords.includes(password.toLowerCase())) {
        score = 0;
        feedback.push('Password is too common');
    }

    // Determine strength level
    let strength = 'weak';
    if (score >= 7) strength = 'strong';
    else if (score >= 5) strength = 'medium';

    return {
        score,
        strength,
        feedback,
        isValid: score >= 5
    };
};

/**
 * Generate secure random token
 * @param {number} length - Token length
 * @returns {string} - Random token
 */
const generateSecureToken = (length = 32) => {
    return crypto.randomBytes(length).toString('hex');
};

/**
 * Hash token for storage
 * @param {string} token - Token to hash
 * @returns {string} - Hashed token
 */
const hashToken = (token) => {
    return crypto
        .createHash('sha256')
        .update(token)
        .digest('hex');
};

/**
 * Password policy configuration
 */
const passwordPolicy = {
    minLength: 8,
    maxLength: 128,
    requireUppercase: true,
    requireLowercase: true,
    requireNumbers: true,
    requireSpecialChars: true,
    specialChars: '@$!%*?&#',
    preventCommonPasswords: true,
    maxLoginAttempts: 5,
    lockoutDuration: 15 * 60 * 1000 // 15 minutes
};

/**
 * Validate password against policy
 * @param {string} password - Password to validate
 * @returns {object} - Validation result
 */
const validatePasswordPolicy = (password) => {
    const errors = [];

    if (password.length < passwordPolicy.minLength) {
        errors.push(`Password must be at least ${passwordPolicy.minLength} characters`);
    }

    if (password.length > passwordPolicy.maxLength) {
        errors.push(`Password must be less than ${passwordPolicy.maxLength} characters`);
    }

    if (passwordPolicy.requireUppercase && !/[A-Z]/.test(password)) {
        errors.push('Password must contain at least one uppercase letter');
    }

    if (passwordPolicy.requireLowercase && !/[a-z]/.test(password)) {
        errors.push('Password must contain at least one lowercase letter');
    }

    if (passwordPolicy.requireNumbers && !/\d/.test(password)) {
        errors.push('Password must contain at least one number');
    }

    if (passwordPolicy.requireSpecialChars) {
        const specialCharRegex = new RegExp(`[${passwordPolicy.specialChars}]`);
        if (!specialCharRegex.test(password)) {
            errors.push(`Password must contain at least one special character (${passwordPolicy.specialChars})`);
        }
    }

    return {
        isValid: errors.length === 0,
        errors
    };
};

module.exports = {
    checkPasswordStrength,
    generateSecureToken,
    hashToken,
    passwordPolicy,
    validatePasswordPolicy
};
