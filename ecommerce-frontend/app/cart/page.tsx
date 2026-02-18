'use client';

import React from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';

export default function CartPage() {
    const { cartItems, cartTotal, cartCount, updateQuantity, removeFromCart, clearCart } = useCart();

    if (cartCount === 0) {
        return (
            <div style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '60px 20px', textAlign: 'center' }}>
                <div style={{ fontSize: '80px', marginBottom: '20px' }}>🛒</div>
                <h2 style={{ fontSize: '2rem', marginBottom: '12px' }}>Your cart is empty</h2>
                <p style={{ color: 'var(--color-text-muted)', marginBottom: '32px' }}>Add some products to get started.</p>
                <Link href="/" className="btn-primary">Continue Shopping</Link>
            </div>
        );
    }

    return (
        <div className="container-main" style={{ padding: '40px 24px 80px' }}>
            <h1 style={{ fontSize: '2rem', marginBottom: '32px' }}>Shopping Cart</h1>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: '40px', alignItems: 'start' }}>
                {/* Cart Items */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    {cartItems.map(item => (
                        <div key={item.id} className="card" style={{ display: 'flex', gap: '20px', padding: '20px', alignItems: 'center' }}>
                            {/* Image */}
                            <div style={{ width: '100px', height: '120px', borderRadius: 'var(--radius)', overflow: 'hidden', background: '#f5f5f5', flexShrink: 0 }}>
                                {item.imageUrl ? (
                                    <img src={item.imageUrl} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                ) : (
                                    <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '32px' }}>🛍️</div>
                                )}
                            </div>

                            {/* Info */}
                            <div style={{ flex: 1 }}>
                                <h3 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '4px', fontFamily: 'var(--font-body)' }}>{item.name}</h3>
                                <p style={{ color: 'var(--color-text-muted)', fontSize: '14px', marginBottom: '12px' }}>${Number(item.price).toFixed(2)} each</p>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', border: '1.5px solid var(--color-border)', borderRadius: 'var(--radius)', overflow: 'hidden' }}>
                                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)} style={{ width: '36px', height: '36px', border: 'none', background: 'none', fontSize: '16px', cursor: 'pointer' }}>−</button>
                                        <span style={{ width: '40px', textAlign: 'center', fontWeight: 600, fontSize: '14px' }}>{item.quantity}</span>
                                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)} style={{ width: '36px', height: '36px', border: 'none', background: 'none', fontSize: '16px', cursor: 'pointer' }}>+</button>
                                    </div>
                                    <button onClick={() => removeFromCart(item.id)} style={{ background: 'none', border: 'none', color: 'var(--color-danger)', cursor: 'pointer', fontSize: '13px', fontWeight: 500 }}>
                                        Remove
                                    </button>
                                </div>
                            </div>

                            {/* Subtotal */}
                            <div style={{ textAlign: 'right', flexShrink: 0 }}>
                                <div style={{ fontSize: '18px', fontWeight: 700, color: 'var(--color-primary)' }}>
                                    ${(item.price * item.quantity).toFixed(2)}
                                </div>
                            </div>
                        </div>
                    ))}

                    <button onClick={clearCart} style={{ alignSelf: 'flex-start', background: 'none', border: 'none', color: 'var(--color-text-muted)', cursor: 'pointer', fontSize: '13px', textDecoration: 'underline' }}>
                        Clear cart
                    </button>
                </div>

                {/* Order Summary */}
                <div className="card" style={{ padding: '28px', position: 'sticky', top: '160px' }}>
                    <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '20px', fontFamily: 'var(--font-body)' }}>Order Summary</h3>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '20px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
                            <span style={{ color: 'var(--color-text-muted)' }}>Subtotal ({cartCount} items)</span>
                            <span>${cartTotal.toFixed(2)}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
                            <span style={{ color: 'var(--color-text-muted)' }}>Shipping</span>
                            <span style={{ color: 'var(--color-success)' }}>{cartTotal >= 75 ? 'FREE' : '$9.99'}</span>
                        </div>
                        {cartTotal < 75 && (
                            <div style={{ background: '#fef9ec', border: '1px solid #fde68a', padding: '10px 12px', borderRadius: 'var(--radius)', fontSize: '12px', color: '#92400e' }}>
                                Add ${(75 - cartTotal).toFixed(2)} more for free shipping!
                            </div>
                        )}
                    </div>

                    <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: '16px', marginBottom: '20px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '18px' }}>
                            <span>Total</span>
                            <span>${(cartTotal + (cartTotal >= 75 ? 0 : 9.99)).toFixed(2)}</span>
                        </div>
                    </div>

                    <Link href="/checkout" className="btn-accent" style={{ display: 'block', textAlign: 'center', padding: '16px', fontSize: '15px', width: '100%' }}>
                        Proceed to Checkout →
                    </Link>
                    <Link href="/" style={{ display: 'block', textAlign: 'center', marginTop: '12px', fontSize: '13px', color: 'var(--color-text-muted)', textDecoration: 'none' }}>
                        ← Continue Shopping
                    </Link>
                </div>
            </div>
        </div>
    );
}
