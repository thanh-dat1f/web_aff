import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { FaThumbsUp, FaThumbsDown, FaCheckCircle, FaTimesCircle, FaAward } from 'react-icons/fa';
import Rating from '../common/Rating';
import './ReviewCard.css';

const ReviewCard = ({ review, onVote }) => {
    const [hasVoted, setHasVoted] = useState(null); // 'helpful' or 'notHelpful'

    const handleVote = (type) => {
        if (hasVoted === type) {
            setHasVoted(null);
        } else {
            setHasVoted(type);
        }

        if (onVote) {
            onVote(review._id, type);
        }
    };

    const formatDate = (date) => {
        return new Date(date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    const helpfulCount = review.helpful?.length || 0;
    const notHelpfulCount = review.notHelpful?.length || 0;

    return (
        <div className="review-card">
            <div className="review-card-header">
                <div className="review-card-user">
                    <img
                        src={review.userId?.avatar || '/images/default-avatar.png'}
                        alt={review.userId?.name || 'User'}
                        className="review-card-avatar"
                    />
                    <div className="review-card-user-info">
                        <div className="review-card-user-name">
                            {review.userId?.name || 'Anonymous'}
                            {review.isExpert && (
                                <span className="review-card-badge review-card-expert" title="Expert Reviewer">
                                    <FaAward /> Expert
                                </span>
                            )}
                            {review.verified && (
                                <span className="review-card-badge review-card-verified" title="Verified Purchase">
                                    <FaCheckCircle /> Verified
                                </span>
                            )}
                        </div>
                        <div className="review-card-date">{formatDate(review.createdAt)}</div>
                    </div>
                </div>
                <Rating value={review.rating} size="medium" readonly />
            </div>

            <div className="review-card-content">
                {review.title && <h3 className="review-card-title">{review.title}</h3>}
                <p className="review-card-text">{review.content}</p>

                {/* Pros and Cons */}
                {(review.pros?.length > 0 || review.cons?.length > 0) && (
                    <div className="review-card-pros-cons">
                        {review.pros?.length > 0 && (
                            <div className="review-card-pros">
                                <h4>
                                    <FaCheckCircle className="icon-pros" /> Pros
                                </h4>
                                <ul>
                                    {review.pros.map((pro, index) => (
                                        <li key={index}>{pro}</li>
                                    ))}
                                </ul>
                            </div>
                        )}
                        {review.cons?.length > 0 && (
                            <div className="review-card-cons">
                                <h4>
                                    <FaTimesCircle className="icon-cons" /> Cons
                                </h4>
                                <ul>
                                    {review.cons.map((con, index) => (
                                        <li key={index}>{con}</li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                )}

                {/* Images */}
                {review.images?.length > 0 && (
                    <div className="review-card-images">
                        {review.images.map((image, index) => (
                            <img
                                key={index}
                                src={image}
                                alt={`Review ${index + 1}`}
                                className="review-card-image"
                            />
                        ))}
                    </div>
                )}
            </div>

            <div className="review-card-footer">
                <div className="review-card-helpful">
                    <span className="review-card-helpful-label">Was this helpful?</span>
                    <button
                        className={`review-card-vote-btn ${hasVoted === 'helpful' ? 'active' : ''}`}
                        onClick={() => handleVote('helpful')}
                    >
                        <FaThumbsUp /> {helpfulCount}
                    </button>
                    <button
                        className={`review-card-vote-btn ${hasVoted === 'notHelpful' ? 'active' : ''}`}
                        onClick={() => handleVote('notHelpful')}
                    >
                        <FaThumbsDown /> {notHelpfulCount}
                    </button>
                </div>
            </div>
        </div>
    );
};

ReviewCard.propTypes = {
    review: PropTypes.shape({
        _id: PropTypes.string.isRequired,
        title: PropTypes.string,
        content: PropTypes.string.isRequired,
        rating: PropTypes.number.isRequired,
        userId: PropTypes.shape({
            name: PropTypes.string,
            avatar: PropTypes.string
        }),
        isExpert: PropTypes.bool,
        verified: PropTypes.bool,
        pros: PropTypes.arrayOf(PropTypes.string),
        cons: PropTypes.arrayOf(PropTypes.string),
        images: PropTypes.arrayOf(PropTypes.string),
        helpful: PropTypes.arrayOf(PropTypes.string),
        notHelpful: PropTypes.arrayOf(PropTypes.string),
        createdAt: PropTypes.string.isRequired
    }).isRequired,
    onVote: PropTypes.func
};

export default ReviewCard;
