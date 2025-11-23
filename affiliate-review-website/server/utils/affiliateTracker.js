const crypto = require('crypto');

// Generate unique click ID
exports.generateClickId = () => {
    return crypto.randomBytes(16).toString('hex');
};

// Parse affiliate link to add tracking parameters
exports.generateTrackingUrl = (originalUrl, platform, clickId) => {
    try {
        const url = new URL(originalUrl);

        // Add platform specific tracking parameters
        switch (platform.toLowerCase()) {
            case 'shopee':
                // Example: Shopee uses 'utm_content' or specific affiliate params
                url.searchParams.append('utm_source', 'techsavvy_review');
                url.searchParams.append('utm_medium', 'affiliate');
                url.searchParams.append('utm_campaign', clickId);
                // In real implementation, you would use the specific affiliate network format
                // e.g., AccessTrade, Ecomobi, or direct Shopee Affiliate link format
                break;

            case 'lazada':
                url.searchParams.append('utm_source', 'techsavvy_review');
                url.searchParams.append('aff_sub', clickId);
                break;

            case 'tiki':
                url.searchParams.append('utm_source', 'techsavvy_review');
                url.searchParams.append('click_id', clickId);
                break;

            default:
                url.searchParams.append('ref', 'techsavvy_review');
                url.searchParams.append('click_id', clickId);
        }

        return url.toString();
    } catch (err) {
        console.error('Error parsing URL:', err);
        return originalUrl;
    }
};

// Calculate commission based on amount and rate
exports.calculateCommission = (amount, rate) => {
    return (amount * rate) / 100;
};
