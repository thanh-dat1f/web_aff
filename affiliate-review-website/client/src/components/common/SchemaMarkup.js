import React from 'react';
import { Helmet } from 'react-helmet';
import PropTypes from 'prop-types';

// Product Schema
export const ProductSchema = ({ product }) => {
    const schema = {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: product.name,
        description: product.description,
        image: product.images || [],
        brand: {
            '@type': 'Brand',
            name: product.brand || 'Unknown'
        },
        offers: {
            '@type': 'AggregateOffer',
            lowPrice: product.pricing?.current,
            highPrice: product.pricing?.original || product.pricing?.current,
            priceCurrency: product.pricing?.currency || 'USD',
            availability: 'https://schema.org/InStock',
            url: window.location.href
        },
        aggregateRating: product.ratings?.overall ? {
            '@type': 'AggregateRating',
            ratingValue: product.ratings.overall,
            reviewCount: product.reviewCount || 0,
            bestRating: 5,
            worstRating: 1
        } : undefined
    };

    return (
        <Helmet>
            <script type="application/ld+json">
                {JSON.stringify(schema)}
            </script>
        </Helmet>
    );
};

ProductSchema.propTypes = {
    product: PropTypes.object.isRequired
};

// Review Schema
export const ReviewSchema = ({ reviews, productName }) => {
    const schema = reviews.map(review => ({
        '@context': 'https://schema.org',
        '@type': 'Review',
        itemReviewed: {
            '@type': 'Product',
            name: productName
        },
        author: {
            '@type': 'Person',
            name: review.user?.name || 'Anonymous'
        },
        reviewRating: {
            '@type': 'Rating',
            ratingValue: review.rating,
            bestRating: 5,
            worstRating: 1
        },
        reviewBody: review.content,
        datePublished: review.createdAt
    }));

    return (
        <Helmet>
            <script type="application/ld+json">
                {JSON.stringify(schema)}
            </script>
        </Helmet>
    );
};

ReviewSchema.propTypes = {
    reviews: PropTypes.array.isRequired,
    productName: PropTypes.string.isRequired
};

// Breadcrumb Schema
export const BreadcrumbSchema = ({ items }) => {
    const schema = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: items.map((item, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: item.name,
            item: item.url
        }))
    };

    return (
        <Helmet>
            <script type="application/ld+json">
                {JSON.stringify(schema)}
            </script>
        </Helmet>
    );
};

BreadcrumbSchema.propTypes = {
    items: PropTypes.arrayOf(PropTypes.shape({
        name: PropTypes.string.isRequired,
        url: PropTypes.string.isRequired
    })).isRequired
};

// Organization Schema
export const OrganizationSchema = () => {
    const schema = {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'TechSavvy Review',
        url: process.env.REACT_APP_SITE_URL || 'https://techsavvy-review.com',
        logo: `${process.env.REACT_APP_SITE_URL}/images/logo.png`,
        description: 'Expert product reviews and comparisons to help you make informed purchasing decisions.',
        sameAs: [
            'https://facebook.com/techsavvyreview',
            'https://twitter.com/techsavvyreview',
            'https://instagram.com/techsavvyreview'
        ],
        contactPoint: {
            '@type': 'ContactPoint',
            contactType: 'Customer Service',
            email: 'contact@techsavvy-review.com'
        }
    };

    return (
        <Helmet>
            <script type="application/ld+json">
                {JSON.stringify(schema)}
            </script>
        </Helmet>
    );
};

// Article Schema (for blog posts)
export const ArticleSchema = ({ article }) => {
    const schema = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: article.title,
        description: article.excerpt,
        image: article.featuredImage,
        datePublished: article.createdAt,
        dateModified: article.updatedAt,
        author: {
            '@type': 'Person',
            name: article.author?.name || 'TechSavvy Review Team'
        },
        publisher: {
            '@type': 'Organization',
            name: 'TechSavvy Review',
            logo: {
                '@type': 'ImageObject',
                url: `${process.env.REACT_APP_SITE_URL}/images/logo.png`
            }
        }
    };

    return (
        <Helmet>
            <script type="application/ld+json">
                {JSON.stringify(schema)}
            </script>
        </Helmet>
    );
};

ArticleSchema.propTypes = {
    article: PropTypes.object.isRequired
};
