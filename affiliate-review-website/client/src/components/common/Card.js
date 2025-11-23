import React from 'react';
import PropTypes from 'prop-types';
import './Card.css';

const Card = ({
    children,
    className = '',
    hover = true,
    onClick,
    ...rest
}) => {
    const cardClasses = [
        'card',
        hover && 'card-hover',
        onClick && 'card-clickable',
        className
    ].filter(Boolean).join(' ');

    return (
        <div
            className={cardClasses}
            onClick={onClick}
            {...rest}
        >
            {children}
        </div>
    );
};

Card.propTypes = {
    children: PropTypes.node.isRequired,
    className: PropTypes.string,
    hover: PropTypes.bool,
    onClick: PropTypes.func
};

export default Card;
