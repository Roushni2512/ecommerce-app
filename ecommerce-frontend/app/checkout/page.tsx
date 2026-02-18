'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import axios from 'axios';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export default function CheckoutPage() {
    const { cartItems, cartTotal, clearCart } = useCart();
    const { token, user } = useAuth();
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const shipping = cartTotal >= 75 ? 0 : 9.99;
    const total = cartTotal + shipping;

    const handlePlaceOrder = async () => {
        if (!token) { router.push('/login'); return; }
        if (cartItems.length === 0) return;
        setLoading(true);
        setError('');
        try {
            await axios.post(
                `${API_URL}/orders`,
                { items: cartItems.map(i => ({ productId: i.id, quantity: i.quantity })) },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            clearCart();
            router.push('/orders?success=1');
        } catch (err: any) {
            setError(err?.response?.data?.message || 'Failed to place order. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    if (cartItems.length === 0) {
        return (
            <div style={{ textAlign: 'center', padding: '80px 20px' }}>
                <h2>Your cart is empty</h2>
                <Link href="/" className="btn-primary" style={{ marginTop: '20px', display: 'inline-block' }}>Shop Now</Link>
            </div>
        );
    }

    if (!user) {
        return (
            <div style={{ textAlign: 'center', padding: '80px 20px' }}>
                <h2 style={{ marginBottom: '16px' }}>Sign in to checkout</h2>
                <p style={{ color: 'var(--color-text-muted)', marginBottom: '24px' }}>You need to be logged in to place an order.</p>
                <Link href="/login" className="btn-primary">Sign In</Link>
            </div>
        );
    }

    return (
        <div className="container-main" style={{ padding: '40px 24px 80px' }}>
            <h1 style={{ fontSize: '2rem', marginBottom: '32px' }}>Checkout</h1>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '40px', alignItems: 'start' }}>
                {/* Order Details */}
                <div>
                    {/* Customer Info */}
                    <div className="card" style={{ padding: '28px', marginBottom: '24px' }}>
                        <h3 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '16px', fontFamily: 'var(--font-body)' }}>Customer Information</h3>
                        <div style={{ background: 'var(--color-bg)', padding: '16px', borderRadius: 'var(--radius)', fontSize: '14px' }}>
                            <div style={{ fontWeight: 600 }}>{user.email}</div>
                            <div style={{ color: 'var(--color-text-muted)', marginTop: '4px' }}>Account #{user.id}</div>
                        </div>
                    </div>

                    {/* Shipping */}
                    <div className="card" style={{ padding: '28px', marginBottom: '24px' }}>
                        <h3 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '16px', fontFamily: 'var(--font-body)' }}>Shipping Address</h3>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                            {['First Name', 'Last Name', 'Address', 'City', 'State', 'ZIP Code'].map(field => (
                                <div key={field} style={{ gridColumn: field === 'Address' ? 'span 2' : 'span 1' }}>
                                    <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '6px', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{field}</label>
                                    <input type="text" className="input-field" placeholder={field} />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Payment */}
                    <div className="card" style={{ padding: '28px' }}>
                        <h3 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '16px', fontFamily: 'var(--font-body)' }}>Payment Method</h3>
                        <div style={{ background: 'var(--color-bg)', border: '2px solid var(--color-accent)', borderRadius: 'var(--radius)', padding: '16px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <span style={{ fontSize: '24px' }}>💳</span>
                            <div>
                                <div style={{ fontWeight: 600, fontSize: '14px' }}>Demo Mode — No payment required</div>
                                <div style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>Orders are placed directly for testing purposes</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Summary */}
                <div className="card" style={{ padding: '28px', position: 'sticky', top: '160px' }}>
                    <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '20px', fontFamily: 'var(--font-body)' }}>Order Summary</h3>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '20px' }}>
                        {cartItems.map(item => (
                            <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
                                <span style={{ color: 'var(--color-text-muted)' }}>{item.name} × {item.quantity}</span>
                                <span>${(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                        ))}
                    </div>

                    <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: '16px', display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
                            <span style={{ color: 'var(--color-text-muted)' }}>Subtotal</span>
                            <span>${cartTotal.toFixed(2)}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
                            <span style={{ color: 'var(--color-text-muted)' }}>Shipping</span>
                            <span style={{ color: shipping === 0 ? 'var(--color-success)' : 'inherit' }}>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
                        </div>
                    </div>

                    <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: '16px', marginBottom: '24px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '20px' }}>
                            <span>Total</span>
                            <span>${total.toFixed(2)}</span>
                        </div>
                    </div>

                    {error && (
                        <div style={{ background: '#fef2f2', border: '1px solid #fecaca', color: 'var(--color-danger)', padding: '12px', borderRadius: 'var(--radius)', fontSize: '13px', marginBottom: '16px' }}>
                            ⚠️ {error}
                        </div>
                    )}

                    <button
                        onClick={handlePlaceOrder}
                        disabled={loading}
                        className="btn-accent"
                        style={{ width: '100%', padding: '16px', fontSize: '15px', opacity: loading ? 0.7 : 1 }}
                    >
                        {loading ? 'Placing Order...' : '✓ Place Order'}
                    </button>

                    <Link href="/cart" style={{ display: 'block', textAlign: 'center', marginTop: '12px', fontSize: '13px', color: 'var(--color-text-muted)', textDecoration: 'none' }}>
                        ← Back to Cart
                    </Link>
                </div>
            </div>
        </div>
    );
}
