import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa';
import './Rating.css';

const Rating = ({
    value = 0,
    size = 'medium',
    readonly = false,
    onChange,
    className = ''
}) => {
    const [hoverValue, setHoverValue] = useState(0);

    const sizeMap = {
        small: '16px',
        medium: '20px',
        large: '24px'
    };

    const handleClick = (rating) => {
        if (!readonly && onChange) {
            onChange(rating);
        }
    };

    const handleMouseEnter = (rating) => {
        if (!readonly) {
            setHoverValue(rating);
        }
    };

    const handleMouseLeave = () => {
        if (!readonly) {
            setHoverValue(0);
        }
    };

    const displayValue = hoverValue || value;

    const renderStar = (index) => {
        const starValue = index + 1;

        if (displayValue >= starValue) {
            return <FaStar className="star-filled" />;
        } else if (displayValue >= starValue - 0.5) {
            return <FaStarHalfAlt className="star-half" />;
        } else {
            return <FaRegStar className="star-empty" />;
        }
    };

    return (
        <div
            className={`rating ${readonly ? 'rating-readonly' : 'rating-interactive'} ${className}`}
            style={{ fontSize: sizeMap[size] }}
        >
            {[...Array(5)].map((_, index) => (
                <span
                    key={index}
                    className="star"
                    onClick={() => handleClick(index + 1)}
                    onMouseEnter={() => handleMouseEnter(index + 1)}
                    onMouseLeave={handleMouseLeave}
                    style={{ cursor: readonly ? 'default' : 'pointer' }}
                >
                    {renderStar(index)}
                </span>
            ))}
        </div>
    );
};

Rating.propTypes = {
    value: PropTypes.number,
    size: PropTypes.oneOf(['small', 'medium', 'large']),
    readonly: PropTypes.bool,
    onChange: PropTypes.func,
    className: PropTypes.string
};

export default Rating;
