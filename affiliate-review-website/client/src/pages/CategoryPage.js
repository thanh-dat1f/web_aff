import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import ProductGrid from '../components/product/ProductGrid';
import Pagination from '../components/common/Pagination';
import { FaFilter, FaTimes } from 'react-icons/fa';
import './CategoryPage.css';

const CategoryPage = () => {
    const { slug } = useParams();
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState({
        subcategories: [],
        priceRange: [0, 100000000],
        rating: 0,
        brands: []
    });
    const [sortBy, setSortBy] = useState('popular');
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [showMobileFilters, setShowMobileFilters] = useState(false);

    const subcategories = ['Laptops', 'Ultrabooks', 'Gaming Laptops', '2-in-1'];
    const brands = ['Apple', 'Dell', 'HP', 'Lenovo', 'Asus', 'MSI'];

    useEffect(() => {
        fetchProducts();
    }, [slug, filters, sortBy, currentPage]);

    const fetchProducts = async () => {
        setLoading(true);
        // Simulate API call
        setTimeout(() => {
            setProducts([]);
            setTotalPages(5);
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

    const handleSubcategoryToggle = (subcategory) => {
        const newSubcategories = filters.subcategories.includes(subcategory)
            ? filters.subcategories.filter(s => s !== subcategory)
            : [...filters.subcategories, subcategory];
        handleFilterChange('subcategories', newSubcategories);
    };

    const handleBrandToggle = (brand) => {
        const newBrands = filters.brands.includes(brand)
            ? filters.brands.filter(b => b !== brand)
            : [...filters.brands, brand];
        handleFilterChange('brands', newBrands);
    };

    const clearFilters = () => {
        setFilters({
            subcategories: [],
            priceRange: [0, 100000000],
            rating: 0,
            brands: []
        });
    };

    const getActiveFiltersCount = () => {
        return (
            filters.subcategories.length +
            filters.brands.length +
            (filters.rating > 0 ? 1 : 0) +
            (filters.priceRange[0] > 0 || filters.priceRange[1] < 100000000 ? 1 : 0)
        );
    };

    const filterCount = getActiveFiltersCount();

    return (
        <div className="category-page">
            {/* Category Banner */}
            <div className="category-banner">
                <div className="container">
                    <h1>Laptops</h1>
                    <p>Find the perfect laptop for your needs. Expert reviews and best deals.</p>
                </div>
            </div>

            <div className="container">
                <div className="category-layout">
                    {/* Sidebar Filters */}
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

                        {/* Subcategories */}
                        <div className="filter-group">
                            <h4>Subcategories</h4>
                            {subcategories.map(sub => (
                                <label key={sub} className="filter-checkbox">
                                    <input
                                        type="checkbox"
                                        checked={filters.subcategories.includes(sub)}
                                        onChange={() => handleSubcategoryToggle(sub)}
                                    />
                                    <span>{sub}</span>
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

                        {/* Rating Filter */}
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
                    <main className="category-main">
                        {/* Toolbar */}
                        <div className="category-toolbar">
                            <button
                                className="mobile-filter-btn"
                                onClick={() => setShowMobileFilters(true)}
                            >
                                <FaFilter /> Filters {filterCount > 0 && <span className="badge">{filterCount}</span>}
                            </button>

                            <div className="results-count">
                                Showing {products.length} products
                            </div>

                            <select
                                className="sort-select"
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                            >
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
            </div>

            {/* Mobile Filter Overlay */}
            {showMobileFilters && (
                <div className="filter-overlay" onClick={() => setShowMobileFilters(false)} />
            )}
        </div>
    );
};

export default CategoryPage;
