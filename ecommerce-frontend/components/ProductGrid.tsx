import React from 'react';
import ProductCard from './ProductCard';

interface Product {
    id: number;
    name: string;
    price: number;
    imageUrl?: string;
    category?: string;
    description?: string;
}

interface ProductGridProps {
    title: string;
    products: Product[];
}

export default function ProductGrid({ title, products }: ProductGridProps) {
    return (
        <div style={{ marginBottom: '40px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', borderBottom: '1px solid var(--color-border)', paddingBottom: '12px' }}>
                <h3 style={{ fontSize: '20px', fontWeight: 700, color: 'var(--color-primary)' }}>{title}</h3>
                <div style={{ display: 'flex', gap: '16px', fontSize: '14px', fontWeight: 600, color: 'var(--color-text-muted)' }}>
                    <span style={{ color: 'var(--color-text)', borderBottom: '2px solid var(--color-text)', paddingBottom: '12px', marginBottom: '-14px' }}>All</span>
                    <span style={{ cursor: 'pointer' }}>New Arrivals</span>
                    <span style={{ cursor: 'pointer' }}>Best Sellers</span>
                    <span style={{ cursor: 'pointer' }}>Flash Deal</span>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px' }}>
                {products.length > 0 ? (
                    products.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))
                ) : (
                    <div style={{ padding: '20px', color: 'var(--color-text-muted)', gridColumn: 'span 4', textAlign: 'center' }}>
                        No products available in this section.
                    </div>
                )}
            </div>
        </div>
    );
}
