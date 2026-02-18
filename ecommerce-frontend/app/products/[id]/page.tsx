'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import axios from 'axios';
import { useCart } from '@/context/CartContext';
import Link from 'next/link';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

interface Product {
    id: number;
    name: string;
    price: number;
    imageUrl?: string;
    category?: string;
    description?: string;
}

export default function ProductDetailPage() {
    const { id } = useParams<{ id: string }>();
    const { addToCart } = useCart();
    const router = useRouter();
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [added, setAdded] = useState(false);
    const [qty, setQty] = useState(1);

    useEffect(() => {
        axios.get(`${API_URL}/products/${id}`)
            .then(res => setProduct(res.data))
            .catch(() => router.push('/'))
            .finally(() => setLoading(false));
    }, [id]);

    const handleAddToCart = () => {
        if (!product) return;
        for (let i = 0; i < qty; i++) {
            addToCart({ id: product.id, name: product.name, price: product.price, imageUrl: product.imageUrl });
        }
        setAdded(true);
        setTimeout(() => setAdded(false), 2000);
    };

    if (loading) return (
        <div className="container-main" style={{ padding: '60px 24px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px' }}>
                <div className="skeleton" style={{ paddingBottom: '120%', borderRadius: 'var(--radius-lg)' }} />
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    {[...Array(5)].map((_, i) => <div key={i} className="skeleton" style={{ height: '24px', borderRadius: '4px' }} />)}
                </div>
            </div>
        </div>
    );

    if (!product) return null;

    return (
        <div className="container-main" style={{ padding: '40px 24px 80px' }}>
            {/* Breadcrumb */}
            <div style={{ fontSize: '13px', color: 'var(--color-text-muted)', marginBottom: '32px' }}>
                <Link href="/" style={{ color: 'var(--color-text-muted)', textDecoration: 'none' }}>Home</Link>
                {' / '}
                {product.category && <><Link href={`/?category=${product.category}`} style={{ color: 'var(--color-text-muted)', textDecoration: 'none' }}>{product.category}</Link>{' / '}</>}
                <span style={{ color: 'var(--color-text)' }}>{product.name}</span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) 1fr', gap: '60px', alignItems: 'start' }}>
                {/* Image */}
                <div style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', background: '#f5f5f5', aspectRatio: '3/4' }}>
                    {product.imageUrl ? (
                        <img src={product.imageUrl} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    ) : (
                        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#aaa' }}>
                            <span style={{ fontSize: '80px' }}>🛍️</span>
                            <span>No Image Available</span>
                        </div>
                    )}
                </div>

                {/* Details */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    {product.category && (
                        <div style={{ display: 'inline-block', background: 'var(--color-bg)', border: '1px solid var(--color-border)', padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 600, color: 'var(--color-text-muted)', letterSpacing: '1px', textTransform: 'uppercase' }}>
                            {product.category}
                        </div>
                    )}

                    <h1 style={{ fontSize: '2.2rem', fontFamily: 'var(--font-heading)', color: 'var(--color-text)', lineHeight: 1.2 }}>
                        {product.name}
                    </h1>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <span style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--color-primary)' }}>
                            ${Number(product.price).toFixed(2)}
                        </span>
                        <div style={{ display: 'flex', gap: '2px' }}>
                            {[1, 2, 3, 4, 5].map(s => <span key={s} style={{ color: 'var(--color-accent)', fontSize: '16px' }}>★</span>)}
                        </div>
                        <span style={{ fontSize: '13px', color: 'var(--color-text-muted)' }}>(24 reviews)</span>
                    </div>

                    {product.description && (
                        <p style={{ fontSize: '15px', color: 'var(--color-text-muted)', lineHeight: 1.8, borderTop: '1px solid var(--color-border)', paddingTop: '20px' }}>
                            {product.description}
                        </p>
                    )}

                    {/* Quantity */}
                    <div>
                        <label style={{ fontSize: '13px', fontWeight: 600, display: 'block', marginBottom: '10px' }}>Quantity</label>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0', border: '1.5px solid var(--color-border)', borderRadius: 'var(--radius)', width: 'fit-content' }}>
                            <button onClick={() => setQty(q => Math.max(1, q - 1))} style={{ width: '40px', height: '40px', border: 'none', background: 'none', fontSize: '18px', cursor: 'pointer', color: 'var(--color-text)' }}>−</button>
                            <span style={{ width: '48px', textAlign: 'center', fontWeight: 600 }}>{qty}</span>
                            <button onClick={() => setQty(q => q + 1)} style={{ width: '40px', height: '40px', border: 'none', background: 'none', fontSize: '18px', cursor: 'pointer', color: 'var(--color-text)' }}>+</button>
                        </div>
                    </div>

                    {/* Actions */}
                    <div style={{ display: 'flex', gap: '12px' }}>
                        <button
                            onClick={handleAddToCart}
                            className="btn-primary"
                            style={{ flex: 1, padding: '16px', fontSize: '15px', background: added ? 'var(--color-success)' : 'var(--color-primary)' }}
                        >
                            {added ? '✓ Added to Cart!' : '🛒 Add to Cart'}
                        </button>
                        <Link href="/cart" className="btn-outline" style={{ padding: '16px 24px', fontSize: '15px' }}>
                            View Cart
                        </Link>
                    </div>

                    {/* Trust badges */}
                    <div style={{ display: 'flex', gap: '20px', paddingTop: '16px', borderTop: '1px solid var(--color-border)', flexWrap: 'wrap' }}>
                        {['🚚 Free Shipping', '↩️ 30-Day Returns', '🔒 Secure Checkout'].map(b => (
                            <span key={b} style={{ fontSize: '13px', color: 'var(--color-text-muted)' }}>{b}</span>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
