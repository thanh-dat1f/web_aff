import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { FaCheckCircle, FaTimesCircle, FaShoppingCart, FaExternalLinkAlt } from 'react-icons/fa';
import Rating from '../common/Rating';
import Button from '../common/Button';
import './ProductDetail.css';

const ProductDetail = ({ product, onAffiliateLinkClick }) => {
    const [selectedImage, setSelectedImage] = useState(0);

    const formatPrice = (price) => {
        return new Intl.NumberFormat('vi-VN', {
            style: 'currency',
            currency: product.pricing?.currency || 'VND'
        }).format(price);
    };

    const handleAffiliateClick = (link) => {
        if (onAffiliateLinkClick) {
            onAffiliateLinkClick(link, product._id);
        }
        window.open(link.url, '_blank');
    };

    const getPlatformColor = (platform) => {
        const colors = {
            Shopee: '#ee4d2d',
            Lazada: '#0f156d',
            Tiki: '#1a94ff',
            Amazon: '#ff9900'
        };
        return colors[platform] || 'var(--primary)';
    };

    return (
        <div className="product-detail">
            {/* Image Gallery */}
            <div className="product-detail-gallery">
                <div className="product-detail-main-image">
                    <img
                        src={product.images?.[selectedImage] || '/images/no-image.jpg'}
                        alt={product.name}
                        className="product-detail-image"
                    />
                </div>
                <div className="product-detail-thumbnails">
                    {product.images?.map((image, index) => (
                        <img
                            key={index}
                            src={image}
                            alt={`${product.name} - ${index + 1}`}
                            className={`product-detail-thumbnail ${selectedImage === index ? 'active' : ''}`}
                            onClick={() => setSelectedImage(index)}
                        />
                    ))}
                </div>
            </div>

            {/* Product Info */}
            <div className="product-detail-info">
                <h1 className="product-detail-title">{product.name}</h1>

                <div className="product-detail-rating-section">
                    <Rating value={product.ratings?.overall || 0} size="large" readonly />
                    <span className="product-detail-review-count">
                        {product.reviewCount || 0} reviews
                    </span>
                    {product.expertScore && (
                        <div className="product-detail-expert-score">
                            <span className="expert-score-label">Expert Score:</span>
                            <span className="expert-score-value">{product.expertScore}/100</span>
                        </div>
                    )}
                </div>

                <div className="product-detail-description">
                    <p>{product.description}</p>
                </div>

                {/* Price Comparison */}
                <div className="product-detail-price-comparison">
                    <h3>Best Deals</h3>
                    <div className="price-comparison-table">
                        {product.affiliateLinks?.map((link, index) => (
                            <div key={index} className="price-comparison-row">
                                <div className="price-comparison-platform">
                                    <span
                                        className="platform-name"
                                        style={{ color: getPlatformColor(link.platform) }}
                                    >
                                        {link.platform}
                                    </span>
                                    {link.isBestPrice && (
                                        <span className="best-price-badge">Best Price</span>
                                    )}
                                </div>
                                <div className="price-comparison-actions">
                                    <Button
                                        variant="accent"
                                        onClick={() => handleAffiliateClick(link)}
                                    >
                                        <FaShoppingCart /> Buy Now
                                        <FaExternalLinkAlt size={12} />
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Pros and Cons */}
                {(product.prosAndCons?.pros?.length > 0 || product.prosAndCons?.cons?.length > 0) && (
                    <div className="product-detail-pros-cons">
                        {product.prosAndCons.pros?.length > 0 && (
                            <div className="pros-section">
                                <h4>
                                    <FaCheckCircle className="icon-pros" /> Pros
                                </h4>
                                <ul>
                                    {product.prosAndCons.pros.map((pro, index) => (
                                        <li key={index}>{pro}</li>
                                    ))}
                                </ul>
                            </div>
                        )}
                        {product.prosAndCons.cons?.length > 0 && (
                            <div className="cons-section">
                                <h4>
                                    <FaTimesCircle className="icon-cons" /> Cons
                                </h4>
                                <ul>
                                    {product.prosAndCons.cons.map((con, index) => (
                                        <li key={index}>{con}</li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                )}
            </div>

            {/* Specifications */}
            {product.specifications && Object.keys(product.specifications).length > 0 && (
                <div className="product-detail-specifications">
                    <h2>Specifications</h2>
                    <table className="specifications-table">
                        <tbody>
                            {Object.entries(product.specifications).map(([key, value]) => (
                                <tr key={key}>
                                    <th>{key}</th>
                                    <td>{value}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {/* Full Review */}
            {product.fullReview && (
                <div className="product-detail-full-review">
                    <h2>Full Review</h2>
                    <div
                        className="full-review-content"
                        dangerouslySetInnerHTML={{ __html: product.fullReview }}
                    />
                </div>
            )}
        </div>
    );
};

ProductDetail.propTypes = {
    product: PropTypes.shape({
        _id: PropTypes.string,
        name: PropTypes.string.isRequired,
        description: PropTypes.string,
        images: PropTypes.arrayOf(PropTypes.string),
        pricing: PropTypes.shape({
            current: PropTypes.number,
            currency: PropTypes.string
        }),
        ratings: PropTypes.shape({
            overall: PropTypes.number
        }),
        reviewCount: PropTypes.number,
        expertScore: PropTypes.number,
        affiliateLinks: PropTypes.arrayOf(PropTypes.object),
        prosAndCons: PropTypes.shape({
            pros: PropTypes.arrayOf(PropTypes.string),
            cons: PropTypes.arrayOf(PropTypes.string)
        }),
        specifications: PropTypes.object,
        fullReview: PropTypes.string
    }).isRequired,
    onAffiliateLinkClick: PropTypes.func
};

export default ProductDetail;
