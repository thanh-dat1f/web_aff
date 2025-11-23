import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { FaHome, FaChevronRight, FaHeart, FaRegHeart, FaFacebook, FaTwitter, FaLinkedin, FaShareAlt, FaShoppingCart, FaExternalLinkAlt } from 'react-icons/fa';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';
import Rating from '../components/common/Rating';
import Button from '../components/common/Button';
import ProductCard from '../components/product/ProductCard';
import ReviewList from '../components/review/ReviewList';
import ReviewRating from '../components/review/ReviewRating';
import ReviewForm from '../components/review/ReviewForm';
import { Spinner } from '../components/common/Loading';
import api from '../services/api';
import 'swiper/css';
import 'swiper/css/navigation';
import './ProductDetailPage.css';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const ProductDetailPage = () => {
    const { slug } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('overview');
    const [selectedImage, setSelectedImage] = useState(0);
    const [isBookmarked, setIsBookmarked] = useState(false);
    const [relatedProducts, setRelatedProducts] = useState([]);
    const [reviews, setReviews] = useState([]);

    useEffect(() => {
        fetchProduct();
    }, [slug]);

    const fetchProduct = async () => {
        try {
            setLoading(true);
            // Fetch product data
            const response = await api.get(`/products/${slug}`);
            setProduct(response.data.data);
            // Fetch related products and reviews
            // This would be real API calls in production
            setRelatedProducts([]);
            setReviews([]);
        } catch (error) {
            console.error('Error fetching product:', error);
        } finally {
            setLoading(false);
        }
    };

    const formatPrice = (price) => {
        return new Intl.NumberFormat('vi-VN', {
            style: 'currency',
            currency: 'VND'
        }).format(price);
    };

    const handleAffiliateClick = (link) => {
        // Track affiliate click
        api.post('/affiliate/track', {
            productId: product._id,
            platform: link.platform,
            url: link.url
        });
        window.open(link.url, '_blank');
    };

    const handleShare = (platform) => {
        const url = window.location.href;
        const title = product?.name;

        let shareUrl = '';
        switch (platform) {
            case 'facebook':
                shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
                break;
            case 'twitter':
                shareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`;
                break;
            case 'linkedin':
                shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
                break;
            default:
                return;
        }

        window.open(shareUrl, '_blank', 'width=600,height=400');
    };

    // Mock price history data
    const priceHistoryData = {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [
            {
                label: 'Price',
                data: [25000000, 24000000, 23500000, 23000000, 22500000, 22000000],
                borderColor: 'rgb(26, 125, 255)',
                backgroundColor: 'rgba(26, 125, 255, 0.1)',
                tension: 0.4
            }
        ]
    };

    if (loading) {
        return (
            <div className="page-loading">
                <Spinner size="large" />
            </div>
        );
    }

    if (!product) {
        return (
            <div className="page-error">
                <h2>Product not found</h2>
                <Link to="/">Return to homepage</Link>
            </div>
        );
    }

    return (
        <>
            <Helmet>
                <title>{product.name} - Review &amp; Price Comparison | TechSavvy Review</title>
                <meta name="description" content={product.description} />
                <meta property="og:title" content={product.name} />
                <meta property="og:description" content={product.description} />
                <meta property="og:image" content={product.images?.[0]} />
                <script type="application/ld+json">
                    {JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'Product',
                        name: product.name,
                        image: product.images,
                        description: product.description,
                        aggregateRating: {
                            '@type': 'AggregateRating',
                            ratingValue: product.ratings?.overall || 0,
                            reviewCount: product.reviewCount || 0
                        },
                        offers: {
                            '@type': 'AggregateOffer',
                            lowPrice: product.pricing?.current,
                            priceCurrency: product.pricing?.currency || 'VND'
                        }
                    })}
                </script>
            </Helmet>

            <div className="product-detail-page">
                {/* Breadcrumb */}
                <div className="container">
                    <nav className="breadcrumb">
                        <Link to="/"><FaHome /></Link>
                        <FaChevronRight />
                        <Link to={`/categories/${product.category?.slug}`}>{product.category?.name || 'Category'}</Link>
                        <FaChevronRight />
                        <span>{product.name}</span>
                    </nav>
                </div>

                {/* Product Info Section */}
                <section className="product-info-section">
                    <div className="container">
                        <div className="product-info-grid">
                            {/* Image Gallery */}
                            <div className="product-gallery">
                                <div className="gallery-main">
                                    <img
                                        src={product.images?.[selectedImage] || '/images/no-image.jpg'}
                                        alt={product.name}
                                        className="gallery-main-image"
                                    />
                                </div>
                                <div className="gallery-thumbnails">
                                    {product.images?.map((image, index) => (
                                        <img
                                            key={index}
                                            src={image}
                                            alt={`${product.name} - ${index + 1}`}
                                            className={`gallery-thumbnail ${selectedImage === index ? 'active' : ''}`}
                                            onClick={() => setSelectedImage(index)}
                                        />
                                    ))}
                                </div>
                            </div>

                            {/* Product Info */}
                            <div className="product-info">
                                <h1 className="product-name">{product.name}</h1>

                                <div className="product-rating-section">
                                    <Rating value={product.ratings?.overall || 0} size="large" readonly />
                                    <span className="rating-text">
                                        {product.ratings?.overall?.toFixed(1)} ({product.reviewCount || 0} reviews)
                                    </span>
                                    {product.expertScore && (
                                        <span className="expert-score">
                                            Expert Score: <strong>{product.expertScore}/100</strong>
                                        </span>
                                    )}
                                </div>

                                <div className="product-actions-top">
                                    <button
                                        className={`bookmark-btn ${isBookmarked ? 'active' : ''}`}
                                        onClick={() => setIsBookmarked(!isBookmarked)}
                                    >
                                        {isBookmarked ? <FaHeart /> : <FaRegHeart />}
                                    </button>
                                    <div className="share-buttons">
                                        <button onClick={() => handleShare('facebook')} title="Share on Facebook">
                                            <FaFacebook />
                                        </button>
                                        <button onClick={() => handleShare('twitter')} title="Share on Twitter">
                                            <FaTwitter />
                                        </button>
                                        <button onClick={() => handleShare('linkedin')} title="Share on LinkedIn">
                                            <FaLinkedin />
                                        </button>
                                    </div>
                                </div>

                                {/* Quick Specs */}
                                {product.specifications && (
                                    <div className="quick-specs">
                                        <h3>Key Specifications</h3>
                                        <ul>
                                            {Object.entries(product.specifications).slice(0, 5).map(([key, value]) => (
                                                <li key={key}>
                                                    <span className="spec-key">{key}:</span>
                                                    <span className="spec-value">{value}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}

                                {/* Price Comparison */}
                                <div className="price-comparison-section">
                                    <h3>Buy from:</h3>
                                    {product.affiliateLinks?.map((link, index) => (
                                        <Button
                                            key={index}
                                            variant="accent"
                                            size="large"
                                            fullWidth
                                            onClick={() => handleAffiliateClick(link)}
                                            className="affiliate-btn"
                                        >
                                            <FaShoppingCart /> Buy on {link.platform} <FaExternalLinkAlt size={12} />
                                        </Button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Tabs Section */}
                <section className="product-tabs-section">
                    <div className="container">
                        <div className="tabs-header">
                            <button
                                className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
                                onClick={() => setActiveTab('overview')}
                            >
                                Overview
                            </button>
                            <button
                                className={`tab-btn ${activeTab === 'specs' ? 'active' : ''}`}
                                onClick={() => setActiveTab('specs')}
                            >
                                Specifications
                            </button>
                            <button
                                className={`tab-btn ${activeTab === 'proscons' ? 'active' : ''}`}
                                onClick={() => setActiveTab('proscons')}
                            >
                                Pros & Cons
                            </button>
                            <button
                                className={`tab-btn ${activeTab === 'reviews' ? 'active' : ''}`}
                                onClick={() => setActiveTab('reviews')}
                            >
                                Reviews ({product.reviewCount || 0})
                            </button>
                            <button
                                className={`tab-btn ${activeTab === 'price-history' ? 'active' : ''}`}
                                onClick={() => setActiveTab('price-history')}
                            >
                                Price History
                            </button>
                        </div>

                        <div className="tabs-content">
                            {activeTab === 'overview' && (
                                <div className="tab-pane">
                                    <div dangerouslySetInnerHTML={{ __html: product.fullReview || product.description }} />
                                </div>
                            )}

                            {activeTab === 'specs' && (
                                <div className="tab-pane">
                                    <table className="specs-table">
                                        <tbody>
                                            {Object.entries(product.specifications || {}).map(([key, value]) => (
                                                <tr key={key}>
                                                    <th>{key}</th>
                                                    <td>{value}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}

                            {activeTab === 'proscons' && (
                                <div className="tab-pane">
                                    <div className="pros-cons-grid">
                                        {product.prosAndCons?.pros && (
                                            <div className="pros-section">
                                                <h3>Pros</h3>
                                                <ul>
                                                    {product.prosAndCons.pros.map((pro, i) => (
                                                        <li key={i}>{pro}</li>
                                                    ))}
                                                </ul>
                                            </div>
                                        )}
                                        {product.prosAndCons?.cons && (
                                            <div className="cons-section">
                                                <h3>Cons</h3>
                                                <ul>
                                                    {product.prosAndCons.cons.map((con, i) => (
                                                        <li key={i}>{con}</li>
                                                    ))}
                                                </ul>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}

                            {activeTab === 'reviews' && (
                                <div className="tab-pane">
                                    <ReviewRating
                                        overallRating={product.ratings?.overall || 0}
                                        totalReviews={product.reviewCount || 0}
                                        ratingBreakdown={{}}
                                    />
                                    <ReviewForm productId={product._id} onSubmit={() => { }} />
                                    <ReviewList reviews={reviews} />
                                </div>
                            )}

                            {activeTab === 'price-history' && (
                                <div className="tab-pane">
                                    <h3>Price Trend</h3>
                                    <Line data={priceHistoryData} />
                                </div>
                            )}
                        </div>
                    </div>
                </section>

                {/* Related Products */}
                <section className="related-products-section">
                    <div className="container">
                        <h2>Similar Products</h2>
                        <Swiper
                            modules={[Navigation, Autoplay]}
                            spaceBetween={30}
                            slidesPerView={1}
                            navigation
                            autoplay={{ delay: 5000 }}
                            breakpoints={{
                                640: { slidesPerView: 2 },
                                1024: { slidesPerView: 3 },
                                1280: { slidesPerView: 4 }
                            }}
                        >
                            {relatedProducts.map((relatedProduct) => (
                                <SwiperSlide key={relatedProduct._id}>
                                    <ProductCard product={relatedProduct} />
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    </div>
                </section>

                {/* Mobile Bottom Bar */}
                <div className="mobile-bottom-bar">
                    <div className="mobile-bar-content">
                        <div className="mobile-price">
                            {formatPrice(product.pricing?.current)}
                        </div>
                        <Button
                            variant="accent"
                            size="large"
                            onClick={() => handleAffiliateClick(product.affiliateLinks?.[0])}
                        >
                            <FaShoppingCart /> Buy Now
                        </Button>
                    </div>
                </div>
            </div>
        </>
    );
};

export default ProductDetailPage;
