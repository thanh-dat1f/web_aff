import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import ProductGrid from '../components/product/ProductGrid';
import Pagination from '../components/common/Pagination';
import { FaSearch, FaFilter, FaTimes } from 'react-icons/fa';
import './SearchResultsPage.css';

const SearchResultsPage = () => {
    const [searchParams] = useSearchParams();
    const query = searchParams.get('q') || '';
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState({
        categories: [],
        priceRange: [0, 100000000],
        rating: 0,
        brands: []
    });
    const [sortBy, setSortBy] = useState('relevance');
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [showMobileFilters, setShowMobileFilters] = useState(false);
    const [resultsCount, setResultsCount] = useState(0);

    const categories = ['Laptops', 'Smartphones', 'Headphones', 'Cameras'];
    const brands = ['Apple', 'Samsung', 'Sony', 'Dell', 'HP'];
    const suggestions = [
        'Try different keywords',
        'Check your spelling',
        'Use more general terms',
        'Browse our categories'
    ];

    useEffect(() => {
        if (query) {
            fetchSearchResults();
        }
    }, [query, filters, sortBy, currentPage]);

    const fetchSearchResults = async () => {
        setLoading(true);
        // Simulate API call
        setTimeout(() => {
            setProducts([]);
            setResultsCount(0);
            setTotalPages(1);
            setLoading(false);
        }, 500);
    };

    const handleFilterChange = (filterType, value) => {
        setFilters(prev => ({
            ...prev,
            [filterType]: value
        }));
        setCurrentPage(1);
    };

    const handleCategoryToggle = (category) => {
        const newCategories = filters.categories.includes(category)
            ? filters.categories.filter(c => c !== category)
            : [...filters.categories, category];
        handleFilterChange('categories', newCategories);
    };

    const handleBrandToggle = (brand) => {
        const newBrands = filters.brands.includes(brand)
            ? filters.brands.filter(b => b !== brand)
            : [...filters.brands, brand];
        handleFilterChange('brands', newBrands);
    };

    const clearFilters = () => {
        setFilters({
            categories: [],
            priceRange: [0, 100000000],
            rating: 0,
            brands: []
        });
    };

    const getActiveFiltersCount = () => {
        return (
            filters.categories.length +
            filters.brands.length +
            (filters.rating > 0 ? 1 : 0) +
            (filters.priceRange[0] > 0 || filters.priceRange[1] < 100000000 ? 1 : 0)
        );
    };

    const filterCount = getActiveFiltersCount();

    return (
        <div className="search-results-page">
            {/* Search Header */}
            <div className="search-header">
                <div className="container">
                    <h1>
                        <FaSearch /> Search Results for "{query}"
                    </h1>
                    <p className="results-summary">
                        {resultsCount > 0
                            ? `Found ${resultsCount} results`
                            : 'No results found'}
                    </p>
                </div>
            </div>

            <div className="container">
                {resultsCount === 0 && !loading ? (
                    /* No Results State */
                    <div className="no-results">
                        <div className="no-results-icon">🔍</div>
                        <h2>No results found for "{query}"</h2>
                        <div className="suggestions">
                            <h3>Suggestions:</h3>
                            <ul>
                                {suggestions.map((suggestion, index) => (
                                    <li key={index}>{suggestion}</li>
                                ))}
                            </ul>
                        </div>
                        <div className="popular-categories">
                            <h3>Browse Popular Categories:</h3>
                            <div className="category-links">
                                {categories.map(cat => (
                                    <Link key={cat} to={`/categories/${cat.toLowerCase()}`} className="category-link">
                                        {cat}
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="search-layout">
                        {/* Filters Sidebar */}
                        <aside className={`filters-sidebar ${showMobileFilters ? 'mobile-open' : ''}`}>
                            <div className="filters-header">
                                <h3>Filters {filterCount > 0 && <span className="filter-count">{filterCount}</span>}</h3>
                                <button className="close-filters" onClick={() => setShowMobileFilters(false)}>
                                    <FaTimes />
                                </button>
                            </div>

                            {filterCount > 0 && (
                                <button className="clear-filters-btn" onClick={clearFilters}>
                                    Clear All Filters
                                </button>
                            )}

                            {/* Categories */}
                            <div className="filter-group">
                                <h4>Categories</h4>
                                {categories.map(cat => (
                                    <label key={cat} className="filter-checkbox">
                                        <input
                                            type="checkbox"
                                            checked={filters.categories.includes(cat)}
                                            onChange={() => handleCategoryToggle(cat)}
                                        />
                                        <span>{cat}</span>
                                    </label>
                                ))}
                            </div>

                            {/* Price Range */}
                            <div className="filter-group">
                                <h4>Price Range</h4>
                                <div className="price-range-inputs">
                                    <input
                                        type="number"
                                        placeholder="Min"
                                        value={filters.priceRange[0]}
                                        onChange={(e) => handleFilterChange('priceRange', [parseInt(e.target.value) || 0, filters.priceRange[1]])}
                                        className="price-input"
                                    />
                                    <span>-</span>
                                    <input
                                        type="number"
                                        placeholder="Max"
                                        value={filters.priceRange[1]}
                                        onChange={(e) => handleFilterChange('priceRange', [filters.priceRange[0], parseInt(e.target.value) || 100000000])}
                                        className="price-input"
                                    />
                                </div>
                            </div>

                            {/* Rating */}
                            <div className="filter-group">
                                <h4>Minimum Rating</h4>
                                {[4, 3, 2, 1].map(rating => (
                                    <label key={rating} className="filter-radio">
                                        <input
                                            type="radio"
                                            name="rating"
                                            checked={filters.rating === rating}
                                            onChange={() => handleFilterChange('rating', rating)}
                                        />
                                        <span>{rating}+ Stars</span>
                                    </label>
                                ))}
                            </div>

                            {/* Brands */}
                            <div className="filter-group">
                                <h4>Brands</h4>
                                {brands.map(brand => (
                                    <label key={brand} className="filter-checkbox">
                                        <input
                                            type="checkbox"
                                            checked={filters.brands.includes(brand)}
                                            onChange={() => handleBrandToggle(brand)}
                                        />
                                        <span>{brand}</span>
                                    </label>
                                ))}
                            </div>
                        </aside>

                        {/* Main Content */}
                        <main className="search-main">
                            {/* Toolbar */}
                            <div className="search-toolbar">
                                <button
                                    className="mobile-filter-btn"
                                    onClick={() => setShowMobileFilters(true)}
                                >
                                    <FaFilter /> Filters {filterCount > 0 && <span className="badge">{filterCount}</span>}
                                </button>

                                <select
                                    className="sort-select"
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value)}
                                >
                                    <option value="relevance">Most Relevant</option>
                                    <option value="popular">Most Popular</option>
                                    <option value="price-low">Price: Low to High</option>
                                    <option value="price-high">Price: High to Low</option>
                                    <option value="rating">Highest Rated</option>
                                    <option value="newest">Newest</option>
                                </select>
                            </div>

                            {/* Product Grid */}
                            <ProductGrid
                                products={products}
                                loading={loading}
                                columns={{ mobile: 1, tablet: 2, desktop: 3, large: 3 }}
                            />

                            {/* Pagination */}
                            {totalPages > 1 && (
                                <Pagination
                                    currentPage={currentPage}
                                    totalPages={totalPages}
                                    onPageChange={setCurrentPage}
                                />
                            )}
                        </main>
                    </div>
                )}
            </div>

            {/* Mobile Filter Overlay */}
            {showMobileFilters && (
                <div className="filter-overlay" onClick={() => setShowMobileFilters(false)} />
            )}
        </div>
    );
};

export default SearchResultsPage;
