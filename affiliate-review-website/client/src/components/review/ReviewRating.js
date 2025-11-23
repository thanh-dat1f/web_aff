import React from 'react';
import PropTypes from 'prop-types';
import Rating from '../common/Rating';
import './ReviewRating.css';

const ReviewRating = ({
    overallRating = 0,
    totalReviews = 0,
    ratingBreakdown = {}
}) => {
    // Calculate percentage for each star rating
    const getRatingPercentage = (star) => {
        const count = ratingBreakdown[star] || 0;
        return totalReviews > 0 ? (count / totalReviews) * 100 : 0;
    };

    const stars = [5, 4, 3, 2, 1];

    return (
        <div className="review-rating">
            <div className="review-rating-summary">
                <div className="review-rating-score">
                    <span className="review-rating-number">{overallRating.toFixed(1)}</span>
                    <Rating value={overallRating} size="large" readonly />
                    <p className="review-rating-total">
                        Based on {totalReviews.toLocaleString()} {totalReviews === 1 ? 'review' : 'reviews'}
                    </p>
                </div>
            </div>

            <div className="review-rating-breakdown">
                <h3 className="review-rating-breakdown-title">Rating Distribution</h3>
                {stars.map((star) => {
                    const percentage = getRatingPercentage(star);
                    const count = ratingBreakdown[star] || 0;

                    return (
                        <div key={star} className="review-rating-bar-row">
                            <div className="review-rating-bar-label">
                                {star} <span className="star-icon">★</span>
                            </div>
                            <div className="review-rating-bar-wrapper">
                                <div className="review-rating-bar-bg">
                                    <div
                                        className="review-rating-bar-fill"
                                        style={{ width: `${percentage}%` }}
                                    />
                                </div>
                            </div>
                            <div className="review-rating-bar-percentage">
                                {percentage.toFixed(0)}%
                            </div>
                            <div className="review-rating-bar-count">
                                ({count})
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

ReviewRating.propTypes = {
    overallRating: PropTypes.number,
    totalReviews: PropTypes.number,
    ratingBreakdown: PropTypes.objectOf(PropTypes.number)
};

export default ReviewRating;
