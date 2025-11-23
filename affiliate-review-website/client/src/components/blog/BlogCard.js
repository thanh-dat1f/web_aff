import React from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { FaUser, FaCalendar, FaArrowRight } from 'react-icons/fa';
import './BlogCard.css';

const BlogCard = ({ post }) => {
    const formatDate = (date) => {
        return new Date(date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    const getExcerpt = (content, maxLength = 150) => {
        if (!content) return '';
        const text = content.replace(/<[^>]*>/g, ''); // Strip HTML
        return text.length > maxLength ? text.slice(0, maxLength) + '...' : text;
    };

    return (
        <article className="blog-card">
            <Link to={`/blog/${post.slug}`} className="blog-card-image-wrapper">
                <img
                    src={post.featuredImage || '/images/blog-placeholder.jpg'}
                    alt={post.title}
                    className="blog-card-image"
                />
                {post.category && (
                    <span className="blog-card-category">{post.category}</span>
                )}
            </Link>

            <div className="blog-card-content">
                <h3 className="blog-card-title">
                    <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                </h3>

                <div className="blog-card-meta">
                    {post.author && (
                        <span className="blog-card-meta-item">
                            <FaUser /> {post.author.name || 'Anonymous'}
                        </span>
                    )}
                    <span className="blog-card-meta-item">
                        <FaCalendar /> {formatDate(post.createdAt)}
                    </span>
                </div>

                <p className="blog-card-excerpt">
                    {getExcerpt(post.content || post.excerpt)}
                </p>

                <Link to={`/blog/${post.slug}`} className="blog-card-read-more">
                    Read More <FaArrowRight />
                </Link>
            </div>
        </article>
    );
};

BlogCard.propTypes = {
    post: PropTypes.shape({
        _id: PropTypes.string,
        title: PropTypes.string.isRequired,
        slug: PropTypes.string.isRequired,
        excerpt: PropTypes.string,
        content: PropTypes.string,
        featuredImage: PropTypes.string,
        category: PropTypes.string,
        author: PropTypes.shape({
            name: PropTypes.string
        }),
        createdAt: PropTypes.string.isRequired
    }).isRequired
};

export default BlogCard;
