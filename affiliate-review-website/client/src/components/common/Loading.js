import React from 'react';
import PropTypes from 'prop-types';
import './Loading.css';

export const Spinner = ({ size = 'medium', color = 'primary' }) => {
    const sizeMap = {
        small: '20px',
        medium: '40px',
        large: '60px'
    };

    return (
        <div
            className={`spinner spinner-${color}`}
            style={{
                width: sizeMap[size],
                height: sizeMap[size]
            }}
        />
    );
};

Spinner.propTypes = {
    size: PropTypes.oneOf(['small', 'medium', 'large']),
    color: PropTypes.oneOf(['primary', 'white'])
};

export const SkeletonCard = () => {
    return (
        <div className="skeleton-card">
            <div className="skeleton skeleton-image"></div>
            <div className="skeleton skeleton-title"></div>
            <div className="skeleton skeleton-text"></div>
            <div className="skeleton skeleton-text" style={{ width: '80%' }}></div>
            <div className="skeleton-footer">
                <div className="skeleton skeleton-button" style={{ width: '100px' }}></div>
                <div className="skeleton skeleton-button" style={{ width: '80px' }}></div>
            </div>
        </div>
    );
};

export const SkeletonText = ({ lines = 3, width = '100%' }) => {
    return (
        <div className="skeleton-text-wrapper">
            {[...Array(lines)].map((_, i) => (
                <div
                    key={i}
                    className="skeleton skeleton-text"
                    style={{
                        width: i === lines - 1 ? '70%' : width
                    }}
                />
            ))}
        </div>
    );
};

SkeletonText.propTypes = {
    lines: PropTypes.number,
    width: PropTypes.string
};

const Loading = { Spinner, SkeletonCard, SkeletonText };

export default Loading;
