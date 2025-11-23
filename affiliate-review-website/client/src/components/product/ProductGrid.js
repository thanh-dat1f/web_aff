import React from 'react';
import PropTypes from 'prop-types';
import ProductCard from './ProductCard';
import { SkeletonCard } from '../common/Loading';
import './ProductGrid.css';

const ProductGrid = ({
    products = [],
    loading = false,
    columns = { mobile: 1, tablet: 2, desktop: 3, large: 4 },
    onQuickView,
    onAddToCompare,
    onToggleBookmark
}) => {
    const { mobile, tablet, desktop, large } = columns;

    if (loading) {
        return (
            <div
                className="product-grid"
                style={{
                    '--grid-mobile': mobile,
                    '--grid-tablet': tablet,
                    '--grid-desktop': desktop,
                    '--grid-large': large
                }}
            >
                {[...Array(8)].map((_, index) => (
                    <SkeletonCard key={index} />
                ))}
            </div>
        );
    }

    if (products.length === 0) {
        return (
            <div className="product-grid-empty">
                <div className="product-grid-empty-icon">📦</div>
                <h3 className="product-grid-empty-title">No Products Found</h3>
                <p className="product-grid-empty-text">
                    Try adjusting your filters or search terms
                </p>
            </div>
        );
    }

    return (
        <div
            className="product-grid"
            style={{
                '--grid-mobile': mobile,
                '--grid-tablet': tablet,
                '--grid-desktop': desktop,
                '--grid-large': large
            }}
        >
            {products.map((product) => (
                <ProductCard
                    key={product._id}
                    product={product}
                    onQuickView={onQuickView}
                    onAddToCompare={onAddToCompare}
                    onToggleBookmark={onToggleBookmark}
                />
            ))}
        </div>
    );
};

ProductGrid.propTypes = {
    products: PropTypes.arrayOf(PropTypes.object),
    loading: PropTypes.bool,
    columns: PropTypes.shape({
        mobile: PropTypes.number,
        tablet: PropTypes.number,
        desktop: PropTypes.number,
        large: PropTypes.number
    }),
    onQuickView: PropTypes.func,
    onAddToCompare: PropTypes.func,
    onToggleBookmark: PropTypes.func
};

export default ProductGrid;
