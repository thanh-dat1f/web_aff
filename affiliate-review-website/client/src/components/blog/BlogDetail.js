import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { FaFacebook, FaTwitter, FaLinkedin, FaCopy, FaUser, FaCalendar } from 'react-icons/fa';
import { toast } from 'react-toastify';
import BlogCard from './BlogCard';
import ProductCard from '../product/ProductCard';
import './BlogDetail.css';

const BlogDetail = ({ post, relatedPosts = [], relatedProducts = [] }) => {
    const [activeSection, setActiveSection] = useState('');

    const formatDate = (date) => {
        return new Date(date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    // Extract headings for table of contents
    useEffect(() => {
        const content = document.querySelector('.blog-detail-content');
        if (!content) return;

        const headings = content.querySelectorAll('h2, h3');
        headings.forEach((heading, index) => {
            if (!heading.id) {
                heading.id = `heading-${index}`;
            }
        });

        // Scroll spy
        const handleScroll = () => {
            let currentSection = '';
            headings.forEach((heading) => {
                const rect = heading.getBoundingClientRect();
                if (rect.top <= 100 && rect.bottom >= 100) {
                    currentSection = heading.id;
                }
            });
            setActiveSection(currentSection);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [post]);

    const handleShare = (platform) => {
        const url = window.location.href;
        const title = post.title;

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
            case 'copy':
                navigator.clipboard.writeText(url);
                toast.success('Link copied to clipboard!');
                return;
            default:
                return;
        }

        window.open(shareUrl, '_blank', 'width=600,height=400');
    };

    const renderTableOfContents = () => {
        const content = document.querySelector('.blog-detail-content');
        if (!content) return null;

        const headings = content.querySelectorAll('h2, h3');
        if (headings.length === 0) return null;

        return (
            <div className="blog-toc">
                <h3 className="blog-toc-title">Table of Contents</h3>
                <ul className="blog-toc-list">
                    {Array.from(headings).map((heading) => (
                        <li
                            key={heading.id}
                            className={`blog-toc-item ${heading.tagName.toLowerCase()} ${activeSection === heading.id ? 'active' : ''
                                }`}
                        >
                            <a href={`#${heading.id}`}>{heading.textContent}</a>
                        </li>
                    ))}
                </ul>
            </div>
        );
    };

    return (
        <article className="blog-detail">
            <div className="blog-detail-header">
                <div className="blog-detail-header-content">
                    {post.category && (
                        <span className="blog-detail-category">{post.category}</span>
                    )}
                    <h1 className="blog-detail-title">{post.title}</h1>

                    <div className="blog-detail-meta">
                        {post.author && (
                            <span className="blog-detail-meta-item">
                                <FaUser /> {post.author.name || 'Anonymous'}
                            </span>
                        )}
                        <span className="blog-detail-meta-item">
                            <FaCalendar /> {formatDate(post.createdAt)}
                        </span>
                    </div>
                </div>

                {post.featuredImage && (
                    <img
                        src={post.featuredImage}
                        alt={post.title}
                        className="blog-detail-featured-image"
                    />
                )}
            </div>

            <div className="blog-detail-container">
                <aside className="blog-detail-sidebar">
                    {renderTableOfContents()}

                    <div className="blog-detail-share">
                        <h3 className="blog-detail-share-title">Share this article</h3>
                        <div className="blog-detail-share-buttons">
                            <button
                                onClick={() => handleShare('facebook')}
                                className="share-btn share-facebook"
                                title="Share on Facebook"
                            >
                                <FaFacebook />
                            </button>
                            <button
                                onClick={() => handleShare('twitter')}
                                className="share-btn share-twitter"
                                title="Share on Twitter"
                            >
                                <FaTwitter />
                            </button>
                            <button
                                onClick={() => handleShare('linkedin')}
                                className="share-btn share-linkedin"
                                title="Share on LinkedIn"
                            >
                                <FaLinkedin />
                            </button>
                            <button
                                onClick={() => handleShare('copy')}
                                className="share-btn share-copy"
                                title="Copy link"
                            >
                                <FaCopy />
                            </button>
                        </div>
                    </div>
                </aside>

                <div className="blog-detail-main">
                    <div
                        className="blog-detail-content"
                        dangerouslySetInnerHTML={{ __html: post.content }}
                    />

                    {/* Related Products */}
                    {relatedProducts.length > 0 && (
                        <div className="blog-detail-related-products">
                            <h2>Related Products</h2>
                            <div className="related-products-grid">
                                {relatedProducts.map((product) => (
                                    <ProductCard key={product._id} product={product} />
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Related Articles */}
                    {relatedPosts.length > 0 && (
                        <div className="blog-detail-related-posts">
                            <h2>Related Articles</h2>
                            <div className="related-posts-grid">
                                {relatedPosts.map((relatedPost) => (
                                    <BlogCard key={relatedPost._id} post={relatedPost} />
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </article>
    );
};

BlogDetail.propTypes = {
    post: PropTypes.shape({
        _id: PropTypes.string,
        title: PropTypes.string.isRequired,
        content: PropTypes.string.isRequired,
        featuredImage: PropTypes.string,
        category: PropTypes.string,
        author: PropTypes.shape({
            name: PropTypes.string
        }),
        createdAt: PropTypes.string.isRequired
    }).isRequired,
    relatedPosts: PropTypes.arrayOf(PropTypes.object),
    relatedProducts: PropTypes.arrayOf(PropTypes.object)
};

export default BlogDetail;
