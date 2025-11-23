import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { FaFire, FaShoppingCart } from 'react-icons/fa';
import Button from '../common/Button';
import './DealCard.css';

const DealCard = ({ deal, onGrabDeal }) => {
    const [timeLeft, setTimeLeft] = useState('');

    useEffect(() => {
        const calculateTimeLeft = () => {
            const endDate = new Date(deal.endDate);
            const now = new Date();
            const difference = endDate - now;

            if (difference <= 0) {
                return 'EXPIRED';
            }

            const hours = Math.floor(difference / (1000 * 60 * 60));
            const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((difference % (1000 * 60)) / 1000);

            return `${hours.toString().padStart(2, '0')}:${minutes
                .toString()
                .padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        };

        setTimeLeft(calculateTimeLeft());

        const timer = setInterval(() => {
            setTimeLeft(calculateTimeLeft());
        }, 1000);

        return () => clearInterval(timer);
    }, [deal.endDate]);

    const formatPrice = (price) => {
        return new Intl.NumberFormat('vi-VN', {
            style: 'currency',
            currency: deal.currency || 'VND'
        }).format(price);
    };

    const handleGrabDeal = () => {
        if (onGrabDeal) {
            onGrabDeal(deal);
        }
        window.open(deal.affiliateLink, '_blank');
    };

    return (
        <div className="deal-card">
            <div className={`deal-card-badge ${deal.featured ? 'featured' : ''}`}>
                <FaFire /> HOT DEAL
            </div>

            <Link to={`/products/${deal.productId?.slug}`} className="deal-card-image-wrapper">
                <img
                    src={deal.productId?.images?.[0] || '/images/no-image.jpg'}
                    alt={deal.title}
                    className="deal-card-image"
                />
            </Link>

            <div className="deal-card-content">
                <div className="deal-card-platform-badge" title={deal.platform}>
                    {deal.platform}
                </div>

                <h3 className="deal-card-title">
                    <Link to={`/products/${deal.productId?.slug}`}>
                        {deal.title}
                    </Link>
                </h3>

                {deal.description && (
                    <p className="deal-card-description">{deal.description}</p>
                )}

                <div className="deal-card-discount">
                    <span className="discount-percentage">-{deal.discountPercent}%</span>
                </div>

                <div className="deal-card-pricing">
                    <span className="deal-card-price-original">
                        {formatPrice(deal.originalPrice)}
                    </span>
                    <span className="deal-card-price-deal">
                        {formatPrice(deal.dealPrice)}
                    </span>
                </div>

                <div className="deal-card-countdown">
                    <span className="countdown-label">Ends in:</span>
                    <span className={`countdown-timer ${timeLeft === 'EXPIRED' ? 'expired' : ''}`}>
                        {timeLeft}
                    </span>
                </div>

                {deal.couponCode && (
                    <div className="deal-card-coupon">
                        <span className="coupon-label">Code:</span>
                        <span className="coupon-code">{deal.couponCode}</span>
                    </div>
                )}

                <Button
                    variant="accent"
                    size="large"
                    fullWidth
                    onClick={handleGrabDeal}
                    disabled={timeLeft === 'EXPIRED'}
                    className="deal-card-cta"
                >
                    <FaShoppingCart /> {timeLeft === 'EXPIRED' ? 'Deal Expired' : 'Grab Deal Now'}
                </Button>
            </div>
        </div>
    );
};

DealCard.propTypes = {
    deal: PropTypes.shape({
        _id: PropTypes.string,
        title: PropTypes.string.isRequired,
        description: PropTypes.string,
        discountPercent: PropTypes.number.isRequired,
        originalPrice: PropTypes.number.isRequired,
        dealPrice: PropTypes.number.isRequired,
        currency: PropTypes.string,
        endDate: PropTypes.string.isRequired,
        affiliateLink: PropTypes.string.isRequired,
        platform: PropTypes.string.isRequired,
        couponCode: PropTypes.string,
        featured: PropTypes.bool,
        productId: PropTypes.shape({
            slug: PropTypes.string,
            images: PropTypes.arrayOf(PropTypes.string)
        })
    }).isRequired,
    onGrabDeal: PropTypes.func
};

export default DealCard;
