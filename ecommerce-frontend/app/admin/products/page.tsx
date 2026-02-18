'use client';

import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export default function AdminProductsPage() {
    const { token } = useAuth();
    const [products, setProducts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [deleting, setDeleting] = useState<number | null>(null);

    const fetchProducts = () => {
        axios.get(`${API_URL}/products`)
            .then(res => setProducts(res.data))
            .catch(() => setProducts([]))
            .finally(() => setLoading(false));
    };

    useEffect(() => { fetchProducts(); }, []);

    const handleDelete = async (id: number) => {
        if (!confirm('Are you sure you want to delete this product?')) return;
        setDeleting(id);
        try {
            await axios.delete(`${API_URL}/products/${id}`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            setProducts(prev => prev.filter(p => p.id !== id));
        } catch {
            alert('Failed to delete product. Make sure you have admin privileges.');
        } finally {
            setDeleting(null);
        }
    };

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
                <div>
                    <h1 style={{ fontSize: '2rem', color: 'var(--color-text)' }}>Products</h1>
                    <p style={{ color: 'var(--color-text-muted)', marginTop: '4px' }}>{products.length} products in store</p>
                </div>
                <Link href="/admin/products/new" className="btn-accent" style={{ padding: '12px 24px' }}>
                    ➕ Add New Product
                </Link>
            </div>

            {loading ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {[...Array(5)].map((_, i) => <div key={i} className="skeleton" style={{ height: '72px', borderRadius: 'var(--radius)' }} />)}
                </div>
            ) : products.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '80px 20px', background: 'white', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)' }}>
                    <div style={{ fontSize: '64px', marginBottom: '16px' }}>📦</div>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '8px', fontFamily: 'var(--font-body)' }}>No products yet</h3>
                    <p style={{ color: 'var(--color-text-muted)', marginBottom: '24px' }}>Start by adding your first product.</p>
                    <Link href="/admin/products/new" className="btn-primary">Add First Product</Link>
                </div>
            ) : (
                <div style={{ background: 'white', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', overflow: 'hidden', boxShadow: 'var(--shadow-sm)' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ background: 'var(--color-bg)', borderBottom: '1px solid var(--color-border)' }}>
                                {['Image', 'Name', 'Category', 'Price', 'Actions'].map(h => (
                                    <th key={h} style={{ padding: '14px 20px', textAlign: 'left', fontSize: '12px', fontWeight: 700, color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {products.map((product, idx) => (
                                <tr key={product.id} className="tr-hover" style={{ borderBottom: idx < products.length - 1 ? '1px solid var(--color-border)' : 'none', transition: 'background 0.15s' }}>
                                    <td style={{ padding: '14px 20px' }}>
                                        <div style={{ width: '48px', height: '56px', borderRadius: 'var(--radius)', overflow: 'hidden', background: '#f5f5f5' }}>
                                            {product.imageUrl ? (
                                                <img src={product.imageUrl} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                            ) : (
                                                <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px' }}>🛍️</div>
                                            )}
                                        </div>
                                    </td>
                                    <td style={{ padding: '14px 20px' }}>
                                        <div style={{ fontWeight: 600, fontSize: '14px' }}>{product.name}</div>
                                        {product.description && (
                                            <div style={{ fontSize: '12px', color: 'var(--color-text-muted)', marginTop: '2px', maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                                {product.description}
                                            </div>
                                        )}
                                    </td>
                                    <td style={{ padding: '14px 20px' }}>
                                        {product.category ? (
                                            <span style={{ background: 'var(--color-bg)', border: '1px solid var(--color-border)', padding: '3px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: 500 }}>
                                                {product.category}
                                            </span>
                                        ) : <span style={{ color: 'var(--color-text-muted)', fontSize: '13px' }}>—</span>}
                                    </td>
                                    <td style={{ padding: '14px 20px', fontWeight: 700, fontSize: '15px', color: 'var(--color-primary)' }}>
                                        ${Number(product.price).toFixed(2)}
                                    </td>
                                    <td style={{ padding: '14px 20px' }}>
                                        <div style={{ display: 'flex', gap: '8px' }}>
                                            <Link href={`/admin/products/${product.id}`} className="btn-outline" style={{ fontSize: '13px', padding: '6px 12px', textDecoration: 'none' }}>
                                                Edit
                                            </Link>
                                            <Link href={`/products/${product.id}`} style={{ fontSize: '13px', color: 'var(--color-text-muted)', textDecoration: 'none', padding: '6px 12px', border: '1px solid var(--color-border)', borderRadius: 'var(--radius)' }}>
                                                View
                                            </Link>
                                            <button
                                                onClick={() => handleDelete(product.id)}
                                                disabled={deleting === product.id}
                                                className="btn-danger"
                                                style={{ padding: '6px 14px', fontSize: '13px', opacity: deleting === product.id ? 0.6 : 1 }}
                                            >
                                                {deleting === product.id ? '...' : 'Delete'}
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
