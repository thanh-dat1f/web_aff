import React, { useState, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import './VirtualList.css';

/**
 * Virtual scrolling component for rendering large lists efficiently
 * Only renders items visible in viewport + buffer
 */
const VirtualList = ({
    items,
    itemHeight,
    containerHeight = 600,
    buffer = 5,
    renderItem,
    className = ''
}) => {
    const [scrollTop, setScrollTop] = useState(0);
    const containerRef = useRef(null);

    const totalHeight = items.length * itemHeight;
    const visibleCount = Math.ceil(containerHeight / itemHeight);
    const startIndex = Math.max(0, Math.floor(scrollTop / itemHeight) - buffer);
    const endIndex = Math.min(items.length, startIndex + visibleCount + buffer * 2);
    const visibleItems = items.slice(startIndex, endIndex);
    const offsetY = startIndex * itemHeight;

    const handleScroll = (e) => {
        setScrollTop(e.target.scrollTop);
    };

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        // Use passive listener for better scroll performance
        container.addEventListener('scroll', handleScroll, { passive: true });

        return () => {
            container.removeEventListener('scroll', handleScroll);
        };
    }, []);

    return (
        <div
            ref={containerRef}
            className={`virtual-list-container ${className}`}
            style={{ height: containerHeight, overflow: 'auto' }}
        >
            <div className="virtual-list-spacer" style={{ height: totalHeight }}>
                <div
                    className="virtual-list-content"
                    style={{ transform: `translateY(${offsetY}px)` }}
                >
                    {visibleItems.map((item, index) => (
                        <div
                            key={startIndex + index}
                            className="virtual-list-item"
                            style={{ height: itemHeight }}
                        >
                            {renderItem(item, startIndex + index)}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

VirtualList.propTypes = {
    items: PropTypes.array.isRequired,
    itemHeight: PropTypes.number.isRequired,
    containerHeight: PropTypes.number,
    buffer: PropTypes.number,
    renderItem: PropTypes.func.isRequired,
    className: PropTypes.string
};

export default VirtualList;
