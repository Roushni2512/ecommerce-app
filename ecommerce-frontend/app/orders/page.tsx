'use client';

import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '@/context/AuthContext';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Suspense } from 'react';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

interface OrderItem {
    id: number;
    quantity: number;
    product: { id: number; name: string; price: number; imageUrl?: string };
}

interface Order {
    id: number;
    createdAt: string;
    status?: string;
    items: OrderItem[];
}

function OrdersContent() {
    const { token, user } = useAuth();
    const router = useRouter();
    const searchParams = useSearchParams();
    const success = searchParams.get('success');
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!token) { router.push('/login'); return; }
        axios.get(`${API_URL}/orders`, { headers: { Authorization: `Bearer ${token}` } })
            .then(res => setOrders(res.data))
            .catch(() => setOrders([]))
            .finally(() => setLoading(false));
    }, [token]);

    if (!user) return null;

    return (
        <div className="container-main" style={{ padding: '40px 24px 80px' }}>
            {success && (
                <div style={{ background: '#f0fdf4', border: '1px solid #86efac', color: 'var(--color-success)', padding: '16px 20px', borderRadius: 'var(--radius)', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '12px', fontSize: '15px', fontWeight: 600 }}>
                    ✅ Your order has been placed successfully! Thank you for shopping with LuxeShop.
                </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
                <h1 style={{ fontSize: '2rem' }}>My Orders</h1>
                <Link href="/" className="btn-outline" style={{ padding: '10px 20px', fontSize: '14px' }}>Continue Shopping</Link>
            </div>

            {loading ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    {[...Array(3)].map((_, i) => (
                        <div key={i} className="skeleton" style={{ height: '120px', borderRadius: 'var(--radius-lg)' }} />
                    ))}
                </div>
            ) : orders.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '80px 20px', color: 'var(--color-text-muted)' }}>
                    <div style={{ fontSize: '64px', marginBottom: '16px' }}>📦</div>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '8px', fontFamily: 'var(--font-body)' }}>No orders yet</h3>
                    <p style={{ marginBottom: '24px' }}>Start shopping to see your orders here.</p>
                    <Link href="/" className="btn-primary">Shop Now</Link>
                </div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    {orders.map(order => {
                        const orderTotal = order.items?.reduce((sum, item) => sum + (item.product?.price || 0) * item.quantity, 0) || 0;
                        return (
                            <div key={order.id} className="card" style={{ padding: '24px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px', flexWrap: 'wrap', gap: '12px' }}>
                                    <div>
                                        <div style={{ fontWeight: 700, fontSize: '16px' }}>Order #{order.id}</div>
                                        <div style={{ fontSize: '13px', color: 'var(--color-text-muted)', marginTop: '4px' }}>
                                            {new Date(order.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                                        </div>
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                                        <span style={{ background: '#f0fdf4', color: 'var(--color-success)', padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 600 }}>
                                            ✓ {order.status || 'Confirmed'}
                                        </span>
                                        <span style={{ fontWeight: 700, fontSize: '18px', color: 'var(--color-primary)' }}>
                                            ${orderTotal.toFixed(2)}
                                        </span>
                                    </div>
                                </div>

                                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                                    {order.items?.map(item => (
                                        <div key={item.id} style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'var(--color-bg)', padding: '10px 14px', borderRadius: 'var(--radius)', border: '1px solid var(--color-border)' }}>
                                            {item.product?.imageUrl ? (
                                                <img src={item.product.imageUrl} alt={item.product.name} style={{ width: '40px', height: '48px', objectFit: 'cover', borderRadius: '4px' }} />
                                            ) : (
                                                <div style={{ width: '40px', height: '48px', background: '#e5e7eb', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px' }}>🛍️</div>
                                            )}
                                            <div>
                                                <div style={{ fontSize: '13px', fontWeight: 600 }}>{item.product?.name || 'Product'}</div>
                                                <div style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>Qty: {item.quantity} · ${Number(item.product?.price || 0).toFixed(2)}</div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}

export default function OrdersPage() {
    return (
        <Suspense fallback={<div style={{ padding: '80px', textAlign: 'center' }}>Loading orders...</div>}>
            <OrdersContent />
        </Suspense>
    );
}
