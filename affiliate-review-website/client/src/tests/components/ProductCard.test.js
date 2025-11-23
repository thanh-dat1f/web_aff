import React from 'react';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import '@testing-library/jest-dom';
import ProductCard from '../../components/product/ProductCard';

const mockProduct = {
    _id: '123',
    name: 'Test Product',
    slug: 'test-product',
    images: ['https://example.com/image.jpg'],
    pricing: {
        current: 999,
        original: 1299,
        currency: 'USD'
    },
    ratings: {
        overall: 4.5
    },
    reviewCount: 120,
    platforms: [
        { name: 'Amazon', available: true },
        { name: 'BestBuy', available: true }
    ]
};

describe('ProductCard Component', () => {
    const renderProductCard = (props = {}) => {
        return render(
            <BrowserRouter>
                <ProductCard product={mockProduct} {...props} />
            </BrowserRouter>
        );
    };

    it('should render product name', () => {
        renderProductCard();
        expect(screen.getByText('Test Product')).toBeInTheDocument();
    });

    it('should render product price', () => {
        renderProductCard();
        expect(screen.getByText(/\$999/)).toBeInTheDocument();
    });

    it('should render discount percentage', () => {
        renderProductCard();
        const discountPercent = Math.round((1 - 999 / 1299) * 100);
        expect(screen.getByText(`-${discountPercent}%`)).toBeInTheDocument();
    });

    it('should render rating', () => {
        renderProductCard();
        expect(screen.getByText('4.5')).toBeInTheDocument();
    });

    it('should render review count', () => {
        renderProductCard();
        expect(screen.getByText(/120 reviews/i)).toBeInTheDocument();
    });

    it('should render product image', () => {
        renderProductCard();
        const image = screen.getByAltText('Test Product');
        expect(image).toBeInTheDocument();
        expect(image).toHaveAttribute('src', 'https://example.com/image.jpg');
    });

    it('should render platform badges', () => {
        renderProductCard();
        expect(screen.getByText('Amazon')).toBeInTheDocument();
        expect(screen.getByText('BestBuy')).toBeInTheDocument();
    });

    it('should link to product detail page', () => {
        renderProductCard();
        const link = screen.getByRole('link');
        expect(link).toHaveAttribute('href', '/products/test-product');
    });

    it('should handle missing optional data', () => {
        const minimalProduct = {
            _id: '456',
            name: 'Minimal Product',
            slug: 'minimal-product',
            pricing: {
                current: 100
            }
        };

        render(
            <BrowserRouter>
                <ProductCard product={minimalProduct} />
            </BrowserRouter>
        );

        expect(screen.getByText('Minimal Product')).toBeInTheDocument();
        expect(screen.getByText(/\$100/)).toBeInTheDocument();
    });
});
