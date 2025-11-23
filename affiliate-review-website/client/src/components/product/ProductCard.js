import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { FaHeart, FaRegHeart, FaEye, FaCodeBranch } from 'react-icons/fa';
import Rating from '../common/Rating';
import './ProductCard.css';

const ProductCard = ({ product, onQuickView, onAddToCompare, onToggleBookmark }) => {
    const [isBookmarked, setIsBookmarked] = useState(false);

    const handleBookmarkClick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsBookmarked(!isBookmarked);
        if (onToggleBookmark) {
            onToggleBookmark(product._id);
        }
    };

    const handleQuickView = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (onQuickView) {
            onQuickView(product);
        }
    };

    const handleAddToCompare = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (onAddToCompare) {
            onAddToCompare(product);
        }
    };

    const discountPercent = product.pricing.original
        ? Math.round(((product.pricing.original - product.pricing.current) / product.pricing.original) * 100)
        : 0;

    const formatPrice = (price) => {
        return new Intl.NumberFormat('vi-VN', {
            style: 'currency',
            currency: product.pricing.currency || 'VND'
        }).format(price);
    };

    const getPlatformIcon = (platform) => {
        const icons = {
            Shopee: '🛒',
            Lazada: '🏪',
            Tiki: '📦',
            Amazon: '📫'
        };
        return icons[platform] || '🏬';
    };

    return (
        <Link to={`/products/${product.slug}`} className="product-card">
            <div className="product-card-image-wrapper">
                <img
                    src={product.images?.[0] || '/images/no-image.jpg'}
                    alt={product.name}
                    className="product-card-image"
                    onError={(e) => {
                        e.target.src = '/images/no-image.jpg';
                    }}
                />

                {discountPercent > 0 && (
                    <div className="product-card-badge product-card-discount">
                        -{discountPercent}%
                    </div>
                )}

                {product.featured && (
                    <div className="product-card-badge product-card-featured">
                        ⭐ Featured
                    </div>
                )}

                <div className="product-card-actions">
                    <button
                        className="product-card-action-btn"
                        onClick={handleQuickView}
                        title="Quick View"
                    >
                        <FaEye />
                    </button>
                    <button
                        className="product-card-action-btn"
                        onClick={handleAddToCompare}
                        title="Add to Compare"
                    >
                        <FaCodeBranch />
                    </button>
                    <button
                        className="product-card-action-btn"
                        onClick={handleBookmarkClick}
                        title={isBookmarked ? 'Remove Bookmark' : 'Bookmark'}
                    >
                        {isBookmarked ? <FaHeart className="text-danger" /> : <FaRegHeart />}
                    </button>
                </div>
            </div>

            <div className="product-card-content">
                <h3 className="product-card-title">{product.name}</h3>

                <div className="product-card-rating">
                    <Rating value={product.ratings?.overall || 0} size="small" readonly />
                    <span className="product-card-review-count">
                        ({product.reviewCount || 0})
                    </span>
                </div>

                <div className="product-card-platforms">
                    {product.affiliateLinks?.slice(0, 3).map((link, index) => (
                        <span key={index} className="product-card-platform-badge" title={link.platform}>
                            {getPlatformIcon(link.platform)}
                        </span>
                    ))}
                </div>

                <div className="product-card-pricing">
                    {product.pricing.original && (
                        <span className="product-card-price-original">
                            {formatPrice(product.pricing.original)}
                        </span>
                    )}
                    <span className="product-card-price-current">
                        {formatPrice(product.pricing.current)}
                    </span>
                </div>
            </div>
        </Link>
    );
};

ProductCard.propTypes = {
    product: PropTypes.shape({
        _id: PropTypes.string.isRequired,
        name: PropTypes.string.isRequired,
        slug: PropTypes.string.isRequired,
        images: PropTypes.arrayOf(PropTypes.string),
        pricing: PropTypes.shape({
            current: PropTypes.number.isRequired,
            original: PropTypes.number,
            currency: PropTypes.string
        }).isRequired,
        ratings: PropTypes.shape({
            overall: PropTypes.number
        }),
        reviewCount: PropTypes.number,
        affiliateLinks: PropTypes.arrayOf(PropTypes.object),
        featured: PropTypes.bool
    }).isRequired,
    onQuickView: PropTypes.func,
    onAddToCompare: PropTypes.func,
    onToggleBookmark: PropTypes.func
};

export default ProductCard;
