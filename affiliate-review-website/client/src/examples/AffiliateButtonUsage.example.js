// Example: Using AffiliateButton in ProductDetailPage

import React from 'react';
import AffiliateButton from '../components/common/AffiliateButton';

const ProductDetailExample = ({ product }) => {
    return (
        <div className="product-detail">
            <h1>{product.name}</h1>

            {/* Affiliate Links Section */}
            <div className="affiliate-links">
                <h3>Buy from:</h3>

                {product.affiliateLinks?.map((link, index) => (
                    <AffiliateButton
                        key={index}
                        productId={product._id}
                        platform={link.platform}
                        url={link.url}
                        variant="accent"
                        size="large"
                        fullWidth
                    >
                        Buy on {link.platform} - ${link.price}
                    </AffiliateButton>
                ))}
            </div>

            {/* Or use with default text */}
            <AffiliateButton
                productId={product._id}
                platform="Amazon"
                url="https://amazon.com/product"
                variant="primary"
            />
        </div>
    );
};

export default ProductDetailExample;
