// Example: Update CategoryPage.js to use custom hooks

import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import ProductGrid from '../components/product/ProductGrid';
import Pagination from '../components/common/Pagination';

const CategoryPage = () => {
    const { slug } = useParams();
    const [sortBy, setSortBy] = useState('popular');
    const [currentPage, setCurrentPage] = useState(1);

    // Use custom hook with filters
    const {
        products,
        pagination,
        loading,
        error,
        updateFilters
    } = useProducts({
        category: slug,
        sort: sortBy,
        page: currentPage,
        limit: 12
    });

    const handleSortChange = (newSort) => {
        setSortBy(newSort);
        updateFilters({ sort: newSort });
    };

    const handlePageChange = (page) => {
        setCurrentPage(page);
        updateFilters({ page });
    };

    const handleFilterChange = (filterType, value) => {
        updateFilters({ [filterType]: value, page: 1 });
        setCurrentPage(1);
    };

    return (
        <div className="category-page">
            <div className="category-banner">
                <h1>{slug}</h1>
            </div>

            <div className="container">
                <div className="category-layout">
                    {/* Filters Sidebar */}
                    <aside className="filters-sidebar">
                        {/* ... filter controls ... */}
                        <button onClick={() => handleFilterChange('priceRange', [0, 50000])}>
                            Under $500
                        </button>
                    </aside>

                    {/* Main Content */}
                    <main className="category-main">
                        {/* Toolbar */}
                        <div className="category-toolbar">
                            <select value={sortBy} onChange={(e) => handleSortChange(e.target.value)}>
                                <option value="popular">Most Popular</option>
                                <option value="-price">Price: High to Low</option>
                                <option value="price">Price: Low to High</option>
                                <option value="-ratings.overall">Highest Rated</option>
                            </select>
                        </div>

                        {/* Error State */}
                        {error && (
                            <div className="error-message">
                                <p>Failed to load products: {error}</p>
                            </div>
                        )}

                        {/* Product Grid */}
                        {!error && (
                            <>
                                <ProductGrid
                                    products={products}
                                    loading={loading}
                                    columns={{ mobile: 1, tablet: 2, desktop: 3 }}
                                />

                                {/* Pagination */}
                                {pagination.totalPages > 1 && (
                                    <Pagination
                                        currentPage={pagination.page || currentPage}
                                        totalPages={pagination.totalPages}
                                        onPageChange={handlePageChange}
                                    />
                                )}
                            </>
                        )}
                    </main>
                </div>
            </div>
        </div>
    );
};

export default CategoryPage;
