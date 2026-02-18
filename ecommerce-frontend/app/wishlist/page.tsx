'use client';

import React from 'react';
import Link from 'next/link';
import { useWishlist } from '@/context/WishlistContext';
import ProductCard from '@/components/ProductCard';

export default function WishlistPage() {
    const { wishlist } = useWishlist();

    return (
        <div className="container-main" style={{ padding: '40px 0', minHeight: '60vh' }}>
            <h1 style={{ fontSize: '2rem', marginBottom: '24px' }}>My Wishlist ({wishlist.length})</h1>

            {wishlist.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '60px 20px', background: 'white', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)' }}>
                    <div style={{ fontSize: '48px', marginBottom: '16px' }}>❤️</div>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>Your wishlist is empty</h3>
                    <p style={{ color: 'var(--color-text-muted)', marginBottom: '24px' }}>Save items you love to buy later.</p>
                    <Link href="/" className="btn-primary">Start Shopping</Link>
                </div>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '24px' }}>
                    {wishlist.map((product: any) => (
                        <div key={product.id}>
                            <ProductCard product={product} />
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
