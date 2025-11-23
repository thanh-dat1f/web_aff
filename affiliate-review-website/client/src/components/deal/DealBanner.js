import React from 'react';
import PropTypes from 'prop-types';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation, EffectFade } from 'swiper/modules';
import DealCard from './DealCard';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import 'swiper/css/effect-fade';
import './DealBanner.css';

const DealBanner = ({ deals, onGrabDeal }) => {
    if (!deals || deals.length === 0) {
        return null;
    }

    return (
        <div className="deal-banner">
            <div className="deal-banner-header">
                <h2 className="deal-banner-title">🔥 Hot Deals Today</h2>
                <p className="deal-banner-subtitle">Limited time offers - Grab them before they're gone!</p>
            </div>

            <Swiper
                modules={[Autoplay, Pagination, Navigation, EffectFade]}
                spaceBetween={30}
                slidesPerView={1}
                autoplay={{
                    delay: 5000,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true
                }}
                pagination={{
                    clickable: true,
                    dynamicBullets: true
                }}
                navigation
                effect="fade"
                fadeEffect={{
                    crossFade: true
                }}
                loop={deals.length > 1}
                className="deal-banner-slider"
                breakpoints={{
                    768: {
                        slidesPerView: 2,
                        effect: 'slide'
                    },
                    1024: {
                        slidesPerView: 3,
                        effect: 'slide'
                    }
                }}
            >
                {deals.map((deal) => (
                    <SwiperSlide key={deal._id}>
                        <DealCard deal={deal} onGrabDeal={onGrabDeal} />
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
};

DealBanner.propTypes = {
    deals: PropTypes.arrayOf(PropTypes.object),
    onGrabDeal: PropTypes.func
};

export default DealBanner;
