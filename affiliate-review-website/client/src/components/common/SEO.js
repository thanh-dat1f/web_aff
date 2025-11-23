import React from 'react';
import { Helmet } from 'react-helmet';
import PropTypes from 'prop-types';

const SEO = ({
    title,
    description,
    keywords,
    image,
    url,
    type = 'website',
    author,
    publishedDate,
    modifiedDate,
    noindex = false,
    canonical
}) => {
    const siteUrl = process.env.REACT_APP_SITE_URL || 'https://techsavvy-review.com';
    const siteName = 'TechSavvy Review';
    const defaultImage = `${siteUrl}/images/og-default.jpg`;
    const twitterHandle = '@techsavvyreview';

    const fullTitle = title ? `${title} | ${siteName}` : siteName;
    const fullUrl = url || window.location.href;
    const canonicalUrl = canonical || fullUrl;
    const ogImage = image || defaultImage;

    return (
        <Helmet>
            {/* Basic Meta Tags */}
            <title>{fullTitle}</title>
            <meta name="description" content={description} />
            {keywords && <meta name="keywords" content={keywords} />}
            {author && <meta name="author" content={author} />}

            {/* Canonical URL */}
            <link rel="canonical" href={canonicalUrl} />

            {/* Robots */}
            {noindex && <meta name="robots" content="noindex,nofollow" />}

            {/* Open Graph Tags */}
            <meta property="og:type" content={type} />
            <meta property="og:title" content={title || siteName} />
            <meta property="og:description" content={description} />
            <meta property="og:url" content={fullUrl} />
            <meta property="og:site_name" content={siteName} />
            <meta property="og:image" content={ogImage} />
            <meta property="og:image:width" content="1200" />
            <meta property="og:image:height" content="630" />
            <meta property="og:locale" content="en_US" />

            {/* Twitter Card Tags */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:site" content={twitterHandle} />
            <meta name="twitter:creator" content={twitterHandle} />
            <meta name="twitter:title" content={title || siteName} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={ogImage} />

            {/* Article specific tags */}
            {type === 'article' && publishedDate && (
                <meta property="article:published_time" content={publishedDate} />
            )}
            {type === 'article' && modifiedDate && (
                <meta property="article:modified_time" content={modifiedDate} />
            )}
            {type === 'article' && author && (
                <meta property="article:author" content={author} />
            )}

            {/* Additional SEO tags */}
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
            <meta httpEquiv="Content-Type" content="text/html; charset=utf-8" />
            <meta name="language" content="English" />
        </Helmet>
    );
};

SEO.propTypes = {
    title: PropTypes.string,
    description: PropTypes.string.isRequired,
    keywords: PropTypes.string,
    image: PropTypes.string,
    url: PropTypes.string,
    type: PropTypes.oneOf(['website', 'article', 'product']),
    author: PropTypes.string,
    publishedDate: PropTypes.string,
    modifiedDate: PropTypes.string,
    noindex: PropTypes.bool,
    canonical: PropTypes.string
};

export default SEO;
