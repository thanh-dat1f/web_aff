import React from 'react';
import PropTypes from 'prop-types';
import { FaCheckCircle, FaTimesCircle, FaMinus } from 'react-icons/fa';
import Rating from '../common/Rating';
import './ProductComparison.css';

const ProductComparison = ({ products }) => {
    if (!products || products.length === 0) {
        return (
            <div className="comparison-empty">
                <p>No products to compare. Add products to compare them side by side.</p>
            </div>
        );
    }

    const formatPrice = (price, currency = 'VND') => {
        return new Intl.NumberFormat('vi-VN', {
            style: 'currency',
            currency
        }).format(price);
    };

    // Get all unique specification keys
    const allSpecKeys = [...new Set(
        products.flatMap(p => p.specifications ? Object.keys(p.specifications) : [])
    )];

    // Helper to compare values
    const compareValues = (key) => {
        const values = products.map(p => p.specifications?.[key]);
        const uniqueValues = [...new Set(values)];
        return uniqueValues.length > 1; // Has differences
    };

    return (
        <div className="product-comparison">
            <div className="comparison-table-wrapper">
                <table className="comparison-table">
                    <thead>
                        <tr>
                            <th className="comparison-header-cell">Features</th>
                            {products.map((product, index) => (
                                <th key={index} className="comparison-product-header">
                                    <img
                                        src={product.images?.[0] || '/images/no-image.jpg'}
                                        alt={product.name}
                                        className="comparison-product-image"
                                    />
                                    <h3 className="comparison-product-name">{product.name}</h3>
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {/* Price */}
                        <tr className="comparison-row">
                            <td className="comparison-label">Price</td>
                            {products.map((product, index) => (
                                <td key={index} className="comparison-value">
                                    <span className="comparison-price">
                                        {formatPrice(product.pricing.current, product.pricing.currency)}
                                    </span>
                                </td>
                            ))}
                        </tr>

                        {/* Rating */}
                        <tr className="comparison-row">
                            <td className="comparison-label">Rating</td>
                            {products.map((product, index) => (
                                <td key={index} className="comparison-value">
                                    <Rating value={product.ratings?.overall || 0} size="small" readonly />
                                    <span className="comparison-review-count">
                                        ({product.reviewCount || 0})
                                    </span>
                                </td>
                            ))}
                        </tr>

                        {/* Expert Score */}
                        {products.some(p => p.expertScore) && (
                            <tr className="comparison-row">
                                <td className="comparison-label">Expert Score</td>
                                {products.map((product, index) => (
                                    <td key={index} className="comparison-value">
                                        {product.expertScore ? (
                                            <span className="comparison-expert-score">
                                                {product.expertScore}/100
                                            </span>
                                        ) : (
                                            <FaMinus className="comparison-na" />
                                        )}
                                    </td>
                                ))}
                            </tr>
                        )}

                        {/* Specifications */}
                        {allSpecKeys.length > 0 && (
                            <>
                                <tr className="comparison-section-header">
                                    <td colSpan={products.length + 1}>
                                        <strong>Specifications</strong>
                                    </td>
                                </tr>
                                {allSpecKeys.map((key) => (
                                    <tr
                                        key={key}
                                        className={`comparison-row ${compareValues(key) ? 'comparison-row-different' : ''}`}
                                    >
                                        <td className="comparison-label">{key}</td>
                                        {products.map((product, index) => (
                                            <td key={index} className="comparison-value">
                                                {product.specifications?.[key] || <FaMinus className="comparison-na" />}
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </>
                        )}

                        {/* Pros */}
                        {products.some(p => p.prosAndCons?.pros?.length > 0) && (
                            <>
                                <tr className="comparison-section-header">
                                    <td colSpan={products.length + 1}>
                                        <strong>Pros</strong>
                                    </td>
                                </tr>
                                <tr className="comparison-row">
                                    <td className="comparison-label"></td>
                                    {products.map((product, index) => (
                                        <td key={index} className="comparison-value">
                                            {product.prosAndCons?.pros?.length > 0 ? (
                                                <ul className="comparison-list comparison-pros">
                                                    {product.prosAndCons.pros.map((pro, i) => (
                                                        <li key={i}>
                                                            <FaCheckCircle className="icon-pros" /> {pro}
                                                        </li>
                                                    ))}
                                                </ul>
                                            ) : (
                                                <FaMinus className="comparison-na" />
                                            )}
                                        </td>
                                    ))}
                                </tr>
                            </>
                        )}

                        {/* Cons */}
                        {products.some(p => p.prosAndCons?.cons?.length > 0) && (
                            <>
                                <tr className="comparison-section-header">
                                    <td colSpan={products.length + 1}>
                                        <strong>Cons</strong>
                                    </td>
                                </tr>
                                <tr className="comparison-row">
                                    <td className="comparison-label"></td>
                                    {products.map((product, index) => (
                                        <td key={index} className="comparison-value">
                                            {product.prosAndCons?.cons?.length > 0 ? (
                                                <ul className="comparison-list comparison-cons">
                                                    {product.prosAndCons.cons.map((con, i) => (
                                                        <li key={i}>
                                                            <FaTimesCircle className="icon-cons" /> {con}
                                                        </li>
                                                    ))}
                                                </ul>
                                            ) : (
                                                <FaMinus className="comparison-na" />
                                            )}
                                        </td>
                                    ))}
                                </tr>
                            </>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

ProductComparison.propTypes = {
    products: PropTypes.arrayOf(PropTypes.shape({
        name: PropTypes.string.isRequired,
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
        specifications: PropTypes.object,
        prosAndCons: PropTypes.shape({
            pros: PropTypes.arrayOf(PropTypes.string),
            cons: PropTypes.arrayOf(PropTypes.string)
        })
    }))
};

export default ProductComparison;
