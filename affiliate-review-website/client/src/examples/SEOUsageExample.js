// Example: Using SEO and Schema components in ProductDetailPage

import React from 'react';
import SEO from '../components/common/SEO';
import { ProductSchema, BreadcrumbSchema, ReviewSchema } from '../components/common/SchemaMarkup';
import OptimizedImage from '../components/common/OptimizedImage';

const ProductDetailPageSEO = ({ product, reviews }) => {
    // Breadcrumb items
    const breadcrumbItems = [
        { name: 'Home', url: 'https://techsavvy-review.com' },
        {
            name: product.category?.name || 'Category',
            url: `https://techsavvy-review.com/categories/${product.category?.slug}`
        },
        {
            name: product.name,
            url: `https://techsavvy-review.com/products/${product.slug}`
        }
    ];

    return (
        <div className="product-detail-page">
            {/* SEO Meta Tags */}
            <SEO
                title={product.name}
                description={product.description}
                keywords={`${product.name}, ${product.brand}, review, price comparison`}
                image={product.images?.[0]}
                type="product"
                canonical={`https://techsavvy-review.com/products/${product.slug}`}
            />

            {/* Product Schema */}
            <ProductSchema product={product} />

            {/* Breadcrumb Schema */}
            <BreadcrumbSchema items={breadcrumbItems} />

            {/* Review Schema */}
            {reviews.length > 0 && (
                <ReviewSchema reviews={reviews} productName={product.name} />
            )}

            {/* Content */}
            <div className="product-content">
                <h1>{product.name}</h1>

                {/* Optimized Images */}
                <OptimizedImage
                    src={product.images?.[0]}
                    alt={product.name}
                    width={800}
                    height={600}
                    loading="eager" // Main image should load immediately
                    useWebP={true}
                    sizes="(max-width: 768px) 100vw, 800px"
                />

                {/* Other product images with lazy loading */}
                {product.images?.slice(1).map((image, index) => (
                    <OptimizedImage
                        key={index}
                        src={image}
                        alt={`${product.name} - Image ${index + 2}`}
                        width={400}
                        height={300}
                        loading="lazy"
                        useWebP={true}
                    />
                ))}

                {/* Rest of content... */}
            </div>
        </div>
    );
};

export default ProductDetailPageSEO;
