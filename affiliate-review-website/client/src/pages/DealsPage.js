import React, { useState, useEffect } from 'react';
import DealCard from '../components/deal/DealCard';
import { FaFire, FaClock, FaArchive } from 'react-icons/fa';
import './DealsPage.css';

const DealsPage = () => {
    const [activeDeals, setActiveDeals] = useState([]);
    const [endingSoonDeals, setEndingSoonDeals] = useState([]);
    const [expiredDeals, setExpiredDeals] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDeals();
    }, []);

    const fetchDeals = async () => {
        setLoading(true);
        // Simulate API call
        setTimeout(() => {
            setActiveDeals([]);
            setEndingSoonDeals([]);
            setExpiredDeals([]);
            setLoading(false);
        }, 500);
    };

    const handleGrabDeal = (deal) => {
        console.log('Grab deal:', deal);
    };

    return (
        <div className="deals-page">
            {/* Page Header */}
            <div className="deals-header">
                <div className="container">
                    <h1>🔥 Hot Deals</h1>
                    <p>Don't miss out on these amazing limited-time offers!</p>
                </div>
            </div>

            <div className="container">
                {/* Active Deals */}
                <section className="deals-section">
                    <div className="section-title-wrapper">
                        <h2 className="section-title">
                            <FaFire className="icon-fire" /> Active Deals
                        </h2>
                        <span className="deals-count">{activeDeals.length} deals</span>
                    </div>

                    {loading ? (
                        <div className="deals-loading">
                            <div className="spinner"></div>
                        </div>
                    ) : activeDeals.length > 0 ? (
                        <div className="deals-grid">
                            {activeDeals.map(deal => (
                                <DealCard key={deal._id} deal={deal} onGrabDeal={handleGrabDeal} />
                            ))}
                        </div>
                    ) : (
                        <div className="empty-state">
                            <p>No active deals at the moment. Check back soon!</p>
                        </div>
                    )}
                </section>

                {/* Ending Soon */}
                <section className="deals-section ending-soon-section">
                    <div className="section-title-wrapper">
                        <h2 className="section-title">
                            <FaClock className="icon-clock" /> Ending Soon
                        </h2>
                        <span className="deals-count">{endingSoonDeals.length} deals</span>
                    </div>

                    {loading ? (
                        <div className="deals-loading">
                            <div className="spinner"></div>
                        </div>
                    ) : endingSoonDeals.length > 0 ? (
                        <div className="deals-grid">
                            {endingSoonDeals.map(deal => (
                                <DealCard key={deal._id} deal={deal} onGrabDeal={handleGrabDeal} />
                            ))}
                        </div>
                    ) : (
                        <div className="empty-state">
                            <p>No deals ending soon.</p>
                        </div>
                    )}
                </section>

                {/* Expired Deals */}
                <section className="deals-section expired-section">
                    <div className="section-title-wrapper">
                        <h2 className="section-title">
                            <FaArchive className="icon-archive" /> Expired Deals
                        </h2>
                        <span className="deals-count">{expiredDeals.length} deals</span>
                    </div>

                    {loading ? (
                        <div className="deals-loading">
                            <div className="spinner"></div>
                        </div>
                    ) : expiredDeals.length > 0 ? (
                        <div className="deals-grid expired-grid">
                            {expiredDeals.map(deal => (
                                <div key={deal._id} className="expired-deal-card">
                                    <DealCard deal={deal} onGrabDeal={handleGrabDeal} />
                                    <div className="expired-overlay">
                                        <span className="expired-label">EXPIRED</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="empty-state">
                            <p>No expired deals.</p>
                        </div>
                    )}
                </section>
            </div>
        </div>
    );
};

export default DealsPage;
