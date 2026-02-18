'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';

interface Product {
    id: number;
    name: string;
    price: number;
    imageUrl?: string;
    category?: string;
}

export default function ProductCard({ product }: { product: Product }) {
    const { addToCart } = useCart();
    const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist();
    const [hovered, setHovered] = useState(false);
    const [added, setAdded] = useState(false);

    const isWishlisted = isInWishlist(product.id);

    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault();
        addToCart({ id: product.id, name: product.name, price: product.price, imageUrl: product.imageUrl });
        setAdded(true);
        setTimeout(() => setAdded(false), 1500);
    };

    const handleWishlist = (e: React.MouseEvent) => {
        e.preventDefault();
        if (isWishlisted) {
            removeFromWishlist(product.id);
        } else {
            addToWishlist(product);
        }
    };

    return (
        <Link href={`/products/${product.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
            <div
                className="card"
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
                style={{ position: 'relative', overflow: 'hidden', cursor: 'pointer' }}
            >
                {/* ... Image ... */}
                <div style={{ position: 'relative', paddingBottom: '133%', background: '#f5f5f5', overflow: 'hidden' }}>
                    {product.imageUrl ? (
                        <img
                            src={product.imageUrl}
                            alt={product.name}
                            style={{
                                position: 'absolute',
                                inset: 0,
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                                transition: 'transform 0.4s ease',
                                transform: hovered ? 'scale(1.05)' : 'scale(1)',
                            }}
                        />
                    ) : (
                        <div style={{
                            position: 'absolute',
                            inset: 0,
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            background: 'linear-gradient(135deg, #f0f0f0, #e0e0e0)',
                            color: '#aaa',
                        }}>
                            <span style={{ fontSize: '48px', marginBottom: '8px' }}>🛍️</span>
                            <span style={{ fontSize: '12px' }}>No Image</span>
                        </div>
                    )}

                    {/* Wishlist Button */}
                    <button
                        onClick={handleWishlist}
                        style={{
                            position: 'absolute',
                            top: '12px',
                            right: '12px',
                            background: 'white',
                            border: 'none',
                            borderRadius: '50%',
                            width: '36px',
                            height: '36px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                            boxShadow: 'var(--shadow-sm)',
                            fontSize: '16px',
                            opacity: hovered || isWishlisted ? 1 : 0,
                            transition: 'opacity 0.2s ease',
                        }}
                    >
                        {isWishlisted ? '❤️' : '🤍'}
                    </button>

                    {/* Category Badge */}
                    {product.category && (
                        <div style={{
                            position: 'absolute',
                            top: '12px',
                            left: '12px',
                            background: 'var(--color-primary)',
                            color: 'white',
                            fontSize: '11px',
                            fontWeight: 600,
                            padding: '4px 10px',
                            borderRadius: '20px',
                            letterSpacing: '0.5px',
                        }}>
                            {product.category}
                        </div>
                    )}

                    {/* Add to Cart Overlay */}
                    <div style={{
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        right: 0,
                        padding: '12px',
                        background: 'linear-gradient(to top, rgba(0,0,0,0.6), transparent)',
                        transform: hovered ? 'translateY(0)' : 'translateY(100%)',
                        transition: 'transform 0.3s ease',
                    }}>
                        <button
                            onClick={handleAddToCart}
                            style={{
                                width: '100%',
                                padding: '10px',
                                background: added ? 'var(--color-success)' : 'white',
                                color: added ? 'white' : 'var(--color-primary)',
                                border: 'none',
                                borderRadius: 'var(--radius)',
                                fontWeight: 700,
                                fontSize: '13px',
                                cursor: 'pointer',
                                transition: 'all 0.2s ease',
                                letterSpacing: '0.5px',
                            }}
                        >
                            {added ? '✓ Added to Cart' : '+ Add to Cart'}
                        </button>
                    </div>
                </div>

                {/* Product Info */}
                <div style={{ padding: '16px' }}>
                    <h3 style={{
                        fontSize: '15px',
                        fontWeight: 600,
                        fontFamily: 'var(--font-body)',
                        color: 'var(--color-text)',
                        marginBottom: '6px',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                    }}>
                        {product.name}
                    </h3>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <span style={{ fontSize: '18px', fontWeight: 700, color: 'var(--color-primary)' }}>
                            ${Number(product.price).toFixed(2)}
                        </span>
                        <div style={{ display: 'flex', gap: '2px' }}>
                            {[1, 2, 3, 4, 5].map(s => (
                                <span key={s} style={{ fontSize: '11px', color: 'var(--color-accent)' }}>★</span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    );
}
