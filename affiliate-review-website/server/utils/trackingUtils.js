/**
 * Generate tracking URL with UTM parameters and referral codes
 */
const generateTrackingUrl = (baseUrl, params = {}) => {
    try {
        const url = new URL(baseUrl);

        // Add UTM parameters
        const utmParams = {
            utm_source: params.source || 'techsavvy-review',
            utm_medium: params.medium || 'affiliate',
            utm_campaign: params.campaign || 'product-review',
            utm_content: params.content || params.productId || '',
            utm_term: params.term || ''
        };

        // Add referral code if provided
        if (params.referralCode) {
            url.searchParams.append('ref', params.referralCode);
        }

        // Add tracking ID
        if (params.trackingId) {
            url.searchParams.append('tid', params.trackingId);
        }

        // Add UTM parameters
        Object.entries(utmParams).forEach(([key, value]) => {
            if (value) {
                url.searchParams.append(key, value);
            }
        });

        return url.toString();
    } catch (error) {
        console.error('Error generating tracking URL:', error);
        return baseUrl;
    }
};

/**
 * Generate unique referral code
 */
const generateReferralCode = (userId, productId) => {
    const timestamp = Date.now().toString(36);
    const random = Math.random().toString(36).substring(2, 7);
    const userHash = userId ? userId.substring(0, 4) : 'anon';
    const productHash = productId ? productId.substring(0, 4) : 'prod';

    return `${userHash}${productHash}${timestamp}${random}`.toUpperCase();
};

/**
 * Parse UTM parameters from URL
 */
const parseUtmParams = (url) => {
    try {
        const urlObj = new URL(url);
        const params = {};

        ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'].forEach(param => {
            const value = urlObj.searchParams.get(param);
            if (value) {
                params[param] = value;
            }
        });

        return params;
    } catch (error) {
        console.error('Error parsing UTM params:', error);
        return {};
    }
};

/**
 * Generate click fingerprint for tracking
 */
const generateClickFingerprint = () => {
    const navigator = window.navigator;
    const screen = window.screen;

    const fingerprint = {
        userAgent: navigator.userAgent,
        language: navigator.language,
        platform: navigator.platform,
        screenResolution: `${screen.width}x${screen.height}`,
        colorDepth: screen.colorDepth,
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        timestamp: Date.now()
    };

    return fingerprint;
};

module.exports = {
    generateTrackingUrl,
    generateReferralCode,
    parseUtmParams,
    generateClickFingerprint
};
