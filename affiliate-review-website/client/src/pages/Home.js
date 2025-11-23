import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaSearch, FaLaptop, FaHeadphones, FaCamera, FaMobileAlt, FaTv, FaGamepad, FaArrowRight, FaCheckCircle } from 'react-icons/fa';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';
import SearchBar from '../components/common/SearchBar';
import Button from '../components/common/Button';
import ProductCard from '../components/product/ProductCard';
import DealCard from '../components/deal/DealCard';
import ReviewCard from '../components/review/ReviewCard';
import BlogCard from '../components/blog/BlogCard';
import 'swiper/css';
import 'swiper/css/navigation';
import './Home.css';

const Home = () => {
    const [newsletterEmail, setNewsletterEmail] = useState('');
    const [stats, setStats] = useState({
        products: 0,
        reviews: 0,
        users: 0
    });

    // Animated counter for stats
    useEffect(() => {
        const targets = { products: 10000, reviews: 25000, users: 50000 };
        const duration = 2000;
        const steps = 60;
        const increment = {
            products: targets.products / steps,
            reviews: targets.reviews / steps,
            users: targets.users / steps
        };

        let currentStep = 0;
        const timer = setInterval(() => {
            if (currentStep < steps) {
                setStats({
                    products: Math.floor(increment.products * currentStep),
                    reviews: Math.floor(increment.reviews * currentStep),
                    users: Math.floor(increment.users * currentStep)
                });
                currentStep++;
            } else {
                setStats(targets);
                clearInterval(timer);
            }
        }, duration / steps);

        return () => clearInterval(timer);
    }, []);

    const categories = [
        { name: 'Laptops', icon: <FaLaptop />, slug: 'laptops', color: '#1a7dff' },
        { name: 'Headphones', icon: <FaHeadphones />, slug: 'headphones', color: '#8f34ff' },
        { name: 'Cameras', icon: <FaCamera />, slug: 'cameras', color: '#ff9419' },
        { name: 'Smartphones', icon: <FaMobileAlt />, slug: 'smartphones', color: '#34cc78' },
        { name: 'TVs', icon: <FaTv />, slug: 'tvs', color: '#f44336' },
        { name: 'Gaming', icon: <FaGamepad />, slug: 'gaming', color: '#f59e0b' }
    ];

    const handleNewsletterSubmit = (e) => {
        e.preventDefault();
        // Handle newsletter subscription
        console.log('Newsletter subscription:', newsletterEmail);
        setNewsletterEmail('');
    };

    const handleSearch = (query) => {
        // Handle search
        console.log('Search:', query);
    };

    return (
        <div className="home">
            {/* Hero Section */}
            <section className="hero-section">
                <div className="container">
                    <div className="hero-content">
                        <h1 className="hero-title animate-slide-up">
                            Find the <span className="gradient-text">Perfect Tech</span> for You
                        </h1>
                        <p className="hero-subtitle animate-slide-up">
                            Expert reviews, detailed comparisons, and the best deals - all in one place
                        </p>

                        <div className="hero-search animate-slide-up">
                            <SearchBar
                                placeholder="Search for products, reviews, or deals..."
                                onSearch={handleSearch}
                                showSuggestions={true}
                            />
                        </div>

                        <div className="hero-cta animate-slide-up">
                            <Button variant="accent" size="large">
                                Explore Products <FaArrowRight />
                            </Button>
                            <Button variant="outline" size="large">
                                View Hot Deals
                            </Button>
                        </div>
                    </div>

                    <div className="hero-image animate-fade-in">
                        <div className="hero-image-bg"></div>
                    </div>
                </div>
            </section>

            {/* Featured Categories */}
            <section className="categories-section">
                <div className="container">
                    <h2 className="section-title">Browse by Category</h2>
                    <div className="categories-grid">
                        {categories.map((category) => (
                            <Link
                                key={category.slug}
                                to={`/categories/${category.slug}`}
                                className="category-card"
                                style={{ '--category-color': category.color }}
                            >
                                <div className="category-icon">{category.icon}</div>
                                <h3 className="category-name">{category.name}</h3>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Products */}
            <section className="featured-products-section">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">Editor's Choice</h2>
                        <Link to="/products" className="section-link">
                            View All <FaArrowRight />
                        </Link>
                    </div>

                    <Swiper
                        modules={[Autoplay, Navigation]}
                        spaceBetween={30}
                        slidesPerView={1}
                        navigation
                        autoplay={{ delay: 5000, pauseOnMouseEnter: true }}
                        breakpoints={{
                            640: { slidesPerView: 2 },
                            1024: { slidesPerView: 3 },
                            1280: { slidesPerView: 4 }
                        }}
                    >
                        {/* Map through featured products */}
                        <SwiperSlide>
                            <div style={{ padding: '10px' }}>
                                {/* ProductCard component would go here */}
                                <div className="placeholder-card">Featured Product 1</div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div style={{ padding: '10px' }}>
                                <div className="placeholder-card">Featured Product 2</div>
                            </div>
                        </SwiperSlide>
                    </Swiper>
                </div>
            </section>

            {/* Hot Deals */}
            <section className="hot-deals-section">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">🔥 Hot Deals Today</h2>
                        <Link to="/deals" className="section-link">
                            View All Deals <FaArrowRight />
                        </Link>
                    </div>
                    <div className="deals-grid">
                        {/* Map through hot deals */}
                        <div className="placeholder-card">Deal Card 1</div>
                        <div className="placeholder-card">Deal Card 2</div>
                        <div className="placeholder-card">Deal Card 3</div>
                    </div>
                </div>
            </section>

            {/* Latest Reviews */}
            <section className="reviews-section">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">Latest Reviews</h2>
                        <Link to="/reviews" className="section-link">
                            Read All Reviews <FaArrowRight />
                        </Link>
                    </div>
                    <div className="reviews-grid">
                        {/* Map through latest reviews */}
                        <div className="placeholder-card">Review Card 1</div>
                        <div className="placeholder-card">Review Card 2</div>
                    </div>
                </div>
            </section>

            {/* Popular Comparisons */}
            <section className="comparisons-section">
                <div className="container">
                    <h2 className="section-title">Popular Comparisons</h2>
                    <div className="comparisons-grid">
                        <Link to="/compare" className="comparison-card">
                            <h3>iPhone 15 Pro vs Samsung Galaxy S24</h3>
                            <p>Compare specs, features, and prices</p>
                        </Link>
                        <Link to="/compare" className="comparison-card">
                            <h3>MacBook Pro vs Dell XPS 15</h3>
                            <p>Which laptop is right for you?</p>
                        </Link>
                        <Link to="/compare" className="comparison-card">
                            <h3>Sony WH-1000XM5 vs Bose QC Ultra</h3>
                            <p>Battle of the premium headphones</p>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Blog Section */}
            <section className="blog-section">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">Latest Articles</h2>
                        <Link to="/blog" className="section-link">
                            View All Articles <FaArrowRight />
                        </Link>
                    </div>
                    <div className="blog-grid">
                        {/* Map through latest blog posts */}
                        <div className="placeholder-card">Blog Post 1</div>
                        <div className="placeholder-card">Blog Post 2</div>
                        <div className="placeholder-card">Blog Post 3</div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="stats-section">
                <div className="container">
                    <div className="stats-grid">
                        <div className="stat-card">
                            <div className="stat-number">{stats.products.toLocaleString()}+</div>
                            <div className="stat-label">Products Reviewed</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-number">{stats.reviews.toLocaleString()}+</div>
                            <div className="stat-label">User Reviews</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-number">{stats.users.toLocaleString()}+</div>
                            <div className="stat-label">Users Trust Us</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Newsletter Section */}
            <section className="newsletter-section">
                <div className="container">
                    <div className="newsletter-content">
                        <h2 className="newsletter-title">Get Weekly Deals & Reviews</h2>
                        <p className="newsletter-subtitle">
                            Subscribe to our newsletter for exclusive deals, expert reviews, and tech news
                        </p>
                        <form className="newsletter-form" onSubmit={handleNewsletterSubmit}>
                            <input
                                type="email"
                                placeholder="Enter your email address"
                                value={newsletterEmail}
                                onChange={(e) => setNewsletterEmail(e.target.value)}
                                required
                                className="newsletter-input"
                            />
                            <Button type="submit" variant="accent" size="large">
                                Subscribe Now
                            </Button>
                        </form>
                        <div className="newsletter-benefits">
                            <span className="benefit-item">
                                <FaCheckCircle /> Exclusive Deals
                            </span>
                            <span className="benefit-item">
                                <FaCheckCircle /> Expert Reviews
                            </span>
                            <span className="benefit-item">
                                <FaCheckCircle /> Tech News
                            </span>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
