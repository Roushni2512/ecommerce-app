'use client';

import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export default function AdminDashboard() {
    const { token } = useAuth();
    const [products, setProducts] = useState<any[]>([]);
    const [orders, setOrders] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        Promise.all([
            axios.get(`${API_URL}/products`),
            axios.get(`${API_URL}/orders`, { headers: { Authorization: `Bearer ${token}` } }).catch(() => ({ data: [] })),
        ]).then(([pRes, oRes]) => {
            setProducts(pRes.data);
            setOrders(oRes.data);
        }).finally(() => setLoading(false));
    }, [token]);

    const totalRevenue = orders.reduce((sum: number, o: any) =>
        sum + (o.items?.reduce((s: number, i: any) => s + (i.product?.price || 0) * i.quantity, 0) || 0), 0
    );

    const stats = [
        { label: 'Total Products', value: loading ? '—' : products.length, icon: '📦', color: '#3b82f6', bg: '#eff6ff' },
        { label: 'Total Orders', value: loading ? '—' : orders.length, icon: '🛒', color: '#8b5cf6', bg: '#f5f3ff' },
        { label: 'Total Revenue', value: loading ? '—' : `$${totalRevenue.toFixed(2)}`, icon: '💰', color: '#16a34a', bg: '#f0fdf4' },
        { label: 'Avg. Order Value', value: loading || orders.length === 0 ? '—' : `$${(totalRevenue / orders.length).toFixed(2)}`, icon: '📈', color: '#c9a84c', bg: '#fefce8' },
    ];

    return (
        <div>
            <div style={{ marginBottom: '32px' }}>
                <h1 style={{ fontSize: '2rem', color: 'var(--color-text)' }}>Dashboard</h1>
                <p style={{ color: 'var(--color-text-muted)', marginTop: '4px' }}>Welcome to your store admin panel</p>
            </div>

            {/* Stats Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '40px' }}>
                {stats.map(stat => (
                    <div key={stat.label} style={{ background: 'white', borderRadius: 'var(--radius-lg)', padding: '24px', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                            <div>
                                <div style={{ fontSize: '13px', color: 'var(--color-text-muted)', fontWeight: 500, marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{stat.label}</div>
                                <div style={{ fontSize: '2rem', fontWeight: 700, color: stat.color }}>{stat.value}</div>
                            </div>
                            <div style={{ background: stat.bg, borderRadius: 'var(--radius)', padding: '12px', fontSize: '24px' }}>{stat.icon}</div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Quick Actions */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                <div style={{ background: 'white', borderRadius: 'var(--radius-lg)', padding: '28px', border: '1px solid var(--color-border)' }}>
                    <h3 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '16px', fontFamily: 'var(--font-body)' }}>Quick Actions</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        <Link href="/admin/products/new" className="btn-accent" style={{ textAlign: 'center', padding: '12px' }}>
                            ➕ Add New Product
                        </Link>
                        <Link href="/admin/products" className="btn-outline" style={{ textAlign: 'center', padding: '12px' }}>
                            📦 Manage Products
                        </Link>
                        <Link href="/" className="btn-outline" style={{ textAlign: 'center', padding: '12px' }}>
                            🛍️ View Storefront
                        </Link>
                    </div>
                </div>

                <div style={{ background: 'white', borderRadius: 'var(--radius-lg)', padding: '28px', border: '1px solid var(--color-border)' }}>
                    <h3 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '16px', fontFamily: 'var(--font-body)' }}>Recent Products</h3>
                    {loading ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            {[...Array(3)].map((_, i) => <div key={i} className="skeleton" style={{ height: '40px', borderRadius: 'var(--radius)' }} />)}
                        </div>
                    ) : products.slice(0, 5).map((p: any) => (
                        <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid var(--color-border)', fontSize: '14px' }}>
                            <span style={{ fontWeight: 500 }}>{p.name}</span>
                            <span style={{ color: 'var(--color-text-muted)' }}>${Number(p.price).toFixed(2)}</span>
                        </div>
                    ))}
                    {products.length === 0 && !loading && (
                        <p style={{ color: 'var(--color-text-muted)', fontSize: '14px' }}>No products yet. <Link href="/admin/products/new" style={{ color: 'var(--color-accent)' }}>Add one!</Link></p>
                    )}
                </div>
            </div>
        </div>
    );
}
