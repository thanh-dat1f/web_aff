// Example: Update ProductDetailPage.js to use custom hooks

import React from 'react';
import { useParams } from 'react-router-dom';
import { useProduct } from '../hooks/useProducts';
import { useProductReviews, useSubmitReview } from '../hooks/useReviews';
import ProductDetail from '../components/product/ProductDetail';
import ReviewList from '../components/review/ReviewList';
import ReviewForm from '../components/review/ReviewForm';
import { Spinner } from '../components/common/Loading';

const ProductDetailPage = () => {
    const { slug } = useParams();

    // Fetch product
    const { product, loading: productLoading, error: productError } = useProduct(slug);

    // Fetch reviews
    const {
        reviews,
        loading: reviewsLoading,
        error: reviewsError,
        refetch: refetchReviews
    } = useProductReviews(product?._id, { page: 1, limit: 10 });

    // Submit review hook
    const { submitReview, loading: submitting } = useSubmitReview();

    const handleReviewSubmit = async (reviewData) => {
        const result = await submitReview({
            ...reviewData,
            productId: product._id
        });

        if (result.success) {
            refetchReviews(); // Refresh reviews after submission
        }
    };

    if (productLoading) {
        return (
            <div className="page-loading">
                <Spinner size="large" />
            </div>
        );
    }

    if (productError) {
        return (
            <div className="page-error">
                <h2>Error loading product</h2>
                <p>{productError}</p>
                <button onClick={() => window.location.reload()}>Retry</button>
            </div>
        );
    }

    if (!product) {
        return (
            <div className="page-error">
                <h2>Product not found</h2>
            </div>
        );
    }

    return (
        <div className="product-detail-page">
            {/* Product Detail */}
            <ProductDetail product={product} />

            {/* Reviews Section */}
            <section className="reviews-section">
                <div className="container">
                    <h2>Reviews</h2>

                    {reviewsError && (
                        <div className="error-message">
                            <p>Failed to load reviews: {reviewsError}</p>
                        </div>
                    )}

                    <ReviewForm
                        onSubmit={handleReviewSubmit}
                        loading={submitting}
                    />

                    <ReviewList
                        reviews={reviews}
                        loading={reviewsLoading}
                    />
                </div>
            </section>
        </div>
    );
};

export default ProductDetailPage;
