import React, { useState } from 'react';
import PropTypes from 'prop-types';
import ReviewCard from './ReviewCard';
import Pagination from '../common/Pagination';
import { Spinner } from '../common/Loading';
import './ReviewList.css';

const ReviewList = ({
    reviews = [],
    loading = false,
    totalPages = 1,
    currentPage = 1,
    onPageChange,
    onVoteReview
}) => {
    const [sortBy, setSortBy] = useState('newest');
    const [filterRating, setFilterRating] = useState('all');

    // Sort reviews
    const sortedReviews = [...reviews].sort((a, b) => {
        switch (sortBy) {
            case 'helpful':
                return (b.helpful?.length || 0) - (a.helpful?.length || 0);
            case 'rating-high':
                return b.rating - a.rating;
            case 'rating-low':
                return a.rating - b.rating;
            case 'newest':
            default:
                return new Date(b.createdAt) - new Date(a.createdAt);
        }
    });

    // Filter by rating
    const filteredReviews = filterRating === 'all'
        ? sortedReviews
        : sortedReviews.filter(r => r.rating === parseInt(filterRating));

    if (loading) {
        return (
            <div className="review-list-loading">
                <Spinner size="large" />
            </div>
        );
    }

    return (
        <div className="review-list">
            <div className="review-list-header">
                <h2>Customer Reviews</h2>

                <div className="review-list-controls">
                    <div className="review-filter">
                        <label>Filter:</label>
                        <select
                            value={filterRating}
                            onChange={(e) => setFilterRating(e.target.value)}
                            className="review-select"
                        >
                            <option value="all">All Reviews</option>
                            <option value="5">5 Stars</option>
                            <option value="4">4 Stars</option>
                            <option value="3">3 Stars</option>
                            <option value="2">2 Stars</option>
                            <option value="1">1 Star</option>
                        </select>
                    </div>

                    <div className="review-sort">
                        <label>Sort by:</label>
                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="review-select"
                        >
                            <option value="newest">Newest First</option>
                            <option value="helpful">Most Helpful</option>
                            <option value="rating-high">Highest Rating</option>
                            <option value="rating-low">Lowest Rating</option>
                        </select>
                    </div>
                </div>
            </div>

            {filteredReviews.length === 0 ? (
                <div className="review-list-empty">
                    <p>No reviews found. Be the first to review!</p>
                </div>
            ) : (
                <>
                    <div className="review-list-items">
                        {filteredReviews.map((review) => (
                            <ReviewCard
                                key={review._id}
                                review={review}
                                onVote={onVoteReview}
                            />
                        ))}
                    </div>

                    {totalPages > 1 && (
                        <Pagination
                            currentPage={currentPage}
                            totalPages={totalPages}
                            onPageChange={onPageChange}
                        />
                    )}
                </>
            )}
        </div>
    );
};

ReviewList.propTypes = {
    reviews: PropTypes.arrayOf(PropTypes.object),
    loading: PropTypes.bool,
    totalPages: PropTypes.number,
    currentPage: PropTypes.number,
    onPageChange: PropTypes.func,
    onVoteReview: PropTypes.func
};

export default ReviewList;
