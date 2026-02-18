'use client';

import React, { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import Link from 'next/link';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export default function ProfilePage() {
    const { user, token, logout } = useAuth();
    const router = useRouter();
    const [orders, setOrders] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!user) {
            router.push('/login');
            return;
        }

        if (token) {
            // Fetch user orders (Assuming endpoint exists, if not we'll just show empty or mock)
            axios.get(`${API_URL}/orders/my-orders`, { headers: { Authorization: `Bearer ${token}` } })
                .then(res => setOrders(res.data))
                .catch(() => setOrders([])) // Endpoint might not exist yet
                .finally(() => setLoading(false));
        }
    }, [user, token, router]);

    const handleLogout = () => {
        logout();
        router.push('/');
    };

    if (!user) return null;

    return (
        <div className="container-main" style={{ padding: '40px 0', minHeight: '60vh' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: '40px' }}>

                {/* Sidebar */}
                <div style={{ background: 'white', borderRadius: 'var(--radius-lg)', padding: '24px', border: '1px solid var(--color-border)', height: 'fit-content' }}>
                    <div style={{ textAlign: 'center', marginBottom: '24px' }}>
                        <div style={{ width: '80px', height: '80px', background: 'var(--color-bg)', borderRadius: '50%', margin: '0 auto 16px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '32px' }}>
                            👤
                        </div>
                        <div style={{ fontWeight: 700, fontSize: '18px' }}>{user.email.split('@')[0]}</div>
                        <div style={{ color: 'var(--color-text-muted)', fontSize: '14px' }}>{user.email}</div>
                        {user.role === 'ADMIN' && (
                            <div style={{ marginTop: '8px' }}>
                                <span style={{ background: '#eff6ff', color: '#2563eb', padding: '4px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 600, letterSpacing: '0.5px' }}>ADMINISTRATOR</span>
                            </div>
                        )}
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        {user.role === 'ADMIN' && (
                            <Link href="/admin" className="btn-accent" style={{ textAlign: 'center', marginBottom: '8px' }}>
                                Admin Dashboard
                            </Link>
                        )}
                        <button onClick={handleLogout} className="btn-outline" style={{ width: '100%' }}>
                            Sign Out
                        </button>
                    </div>
                </div>

                {/* Main Content */}
                <div>
                    <h1 style={{ fontSize: '24px', marginBottom: '24px' }}>My Orders</h1>

                    {loading ? (
                        <div style={{ padding: '40px', textAlign: 'center', color: 'var(--color-text-muted)' }}>Loading orders...</div>
                    ) : orders.length === 0 ? (
                        <div style={{ background: 'white', borderRadius: 'var(--radius-lg)', padding: '40px', border: '1px solid var(--color-border)', textAlign: 'center' }}>
                            <div style={{ fontSize: '48px', marginBottom: '16px' }}>🛍️</div>
                            <h3 style={{ fontSize: '18px', marginBottom: '8px' }}>No orders yet</h3>
                            <p style={{ color: 'var(--color-text-muted)', marginBottom: '24px' }}>Looks like you haven't placed any orders yet.</p>
                            <Link href="/" className="btn-primary">Start Shopping</Link>
                        </div>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            {orders.map(order => (
                                <div key={order.id} style={{ background: 'white', borderRadius: 'var(--radius-lg)', padding: '20px', border: '1px solid var(--color-border)' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', paddingBottom: '16px', borderBottom: '1px solid var(--color-border)' }}>
                                        <div>
                                            <div style={{ fontSize: '13px', color: 'var(--color-text-muted)' }}>Order ID</div>
                                            <div style={{ fontWeight: 600 }}>#{order.id}</div>
                                        </div>
                                        <div style={{ textAlign: 'right' }}>
                                            <div style={{ fontSize: '13px', color: 'var(--color-text-muted)' }}>Total</div>
                                            <div style={{ fontWeight: 700, color: 'var(--color-primary)' }}>${order.total}</div>
                                        </div>
                                    </div>
                                    <div>
                                        <div style={{ fontSize: '13px', fontWeight: 600, marginBottom: '8px' }}>Items</div>
                                        <ul style={{ paddingLeft: '20px', margin: 0, fontSize: '14px', color: 'var(--color-text-muted)' }}>
                                            {order.items?.map((item: any) => (
                                                <li key={item.id}>
                                                    {item.quantity}x {item.product?.name || 'Product'}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
