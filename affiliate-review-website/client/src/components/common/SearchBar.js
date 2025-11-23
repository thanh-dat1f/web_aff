import React, { useState, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import { FaSearch, FaTimes } from 'react-icons/fa';
import './SearchBar.css';

const SearchBar = ({
    placeholder = 'Search...',
    onSearch,
    suggestions = [],
    showSuggestions = false,
    onSuggestionClick,
    debounceMs = 300,
    className = ''
}) => {
    const [value, setValue] = useState('');
    const [showDropdown, setShowDropdown] = useState(false);
    const searchRef = useRef(null);
    const debounceRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (searchRef.current && !searchRef.current.contains(event.target)) {
                setShowDropdown(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleChange = (e) => {
        const newValue = e.target.value;
        setValue(newValue);

        // Clear previous debounce
        if (debounceRef.current) {
            clearTimeout(debounceRef.current);
        }

        // Debounce search
        debounceRef.current = setTimeout(() => {
            if (onSearch) {
                onSearch(newValue);
            }
            if (newValue && showSuggestions) {
                setShowDropdown(true);
            } else {
                setShowDropdown(false);
            }
        }, debounceMs);
    };

    const handleClear = () => {
        setValue('');
        setShowDropdown(false);
        if (onSearch) {
            onSearch('');
        }
    };

    const handleSuggestionClick = (suggestion) => {
        setValue(suggestion.name || suggestion);
        setShowDropdown(false);
        if (onSuggestionClick) {
            onSuggestionClick(suggestion);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (onSearch) {
            onSearch(value);
        }
        setShowDropdown(false);
    };

    return (
        <div className={`search-bar ${className}`} ref={searchRef}>
            <form onSubmit={handleSubmit} className="search-form">
                <FaSearch className="search-icon" />
                <input
                    type="text"
                    className="search-input"
                    placeholder={placeholder}
                    value={value}
                    onChange={handleChange}
                    onFocus={() => value && showSuggestions && setShowDropdown(true)}
                />
                {value && (
                    <button
                        type="button"
                        className="search-clear"
                        onClick={handleClear}
                        aria-label="Clear search"
                    >
                        <FaTimes />
                    </button>
                )}
            </form>

            {showDropdown && suggestions.length > 0 && (
                <div className="search-suggestions">
                    {suggestions.map((suggestion, index) => (
                        <div
                            key={index}
                            className="search-suggestion-item"
                            onClick={() => handleSuggestionClick(suggestion)}
                        >
                            {suggestion.name || suggestion}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

SearchBar.propTypes = {
    placeholder: PropTypes.string,
    onSearch: PropTypes.func,
    suggestions: PropTypes.array,
    showSuggestions: PropTypes.bool,
    onSuggestionClick: PropTypes.func,
    debounceMs: PropTypes.number,
    className: PropTypes.string
};

export default SearchBar;
