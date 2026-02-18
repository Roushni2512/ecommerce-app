'use client';

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '@/context/AuthContext';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

const CATEGORIES = ["Men's", "Women's", "Kids'", 'Accessories', 'Sale', 'New Arrivals', 'Clothes', 'Footwear', 'Jewelry', 'Perfume', 'Cosmetics', 'Glasses', 'Bags'];

export default function EditProductPage() {
    const { token } = useAuth();
    const router = useRouter();
    const params = useParams();
    const id = params.id;

    const [form, setForm] = useState({
        name: '',
        price: '',
        description: '',
        imageUrl: '',
        category: '',
    });
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);

    useEffect(() => {
        if (id) {
            axios.get(`${API_URL}/products/${id}`)
                .then(res => {
                    const p = res.data;
                    setForm({
                        name: p.name,
                        price: p.price,
                        description: p.description || '',
                        imageUrl: p.imageUrl || '',
                        category: p.category || '',
                    });
                })
                .catch(err => setError('Failed to load product.'))
                .finally(() => setLoading(false));
        }
    }, [id]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!form.name || !form.price) { setError('Name and price are required.'); return; }
        if (isNaN(Number(form.price)) || Number(form.price) <= 0) { setError('Price must be a positive number.'); return; }
        setSubmitting(true);
        setError('');
        try {
            await axios.put(
                `${API_URL}/products/${id}`,
                { ...form, price: Number(form.price) },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            setSuccess(true);
            setTimeout(() => router.push('/admin/products'), 1500);
        } catch (err: any) {
            setError(err?.response?.data?.message || 'Failed to update product. Make sure you have admin privileges.');
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) return <div style={{ padding: '40px' }}>Loading...</div>;

    return (
        <div style={{ maxWidth: '680px' }}>
            <div style={{ marginBottom: '32px' }}>
                <Link href="/admin/products" style={{ color: 'var(--color-text-muted)', textDecoration: 'none', fontSize: '13px' }}>
                    ← Back to Products
                </Link>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h1 style={{ fontSize: '2rem', color: 'var(--color-text)', marginTop: '8px' }}>Edit Product</h1>
                    <span style={{ color: 'var(--color-text-muted)', fontSize: '14px' }}>ID: {id}</span>
                </div>
            </div>

            {success && (
                <div style={{ background: '#f0fdf4', border: '1px solid #86efac', color: 'var(--color-success)', padding: '16px 20px', borderRadius: 'var(--radius)', marginBottom: '24px', fontWeight: 600 }}>
                    ✅ Product updated successfully! Redirecting...
                </div>
            )}

            <div style={{ background: 'white', borderRadius: 'var(--radius-lg)', padding: '36px', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)' }}>
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    <div>
                        <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--color-text-muted)' }}>
                            Product Name *
                        </label>
                        <input
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            className="input-field"
                            placeholder="e.g. Classic White Sneakers"
                            required
                        />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                        <div>
                            <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--color-text-muted)' }}>
                                Price (USD) *
                            </label>
                            <input
                                name="price"
                                type="number"
                                step="0.01"
                                min="0"
                                value={form.price}
                                onChange={handleChange}
                                className="input-field"
                                placeholder="0.00"
                                required
                            />
                        </div>
                        <div>
                            <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--color-text-muted)' }}>
                                Category
                            </label>
                            <select
                                name="category"
                                value={form.category}
                                onChange={handleChange}
                                className="input-field"
                                style={{ cursor: 'pointer' }}
                            >
                                <option value="">Select category...</option>
                                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                            </select>
                        </div>
                    </div>

                    <div>
                        <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--color-text-muted)' }}>
                            Image URL
                        </label>
                        <input
                            name="imageUrl"
                            value={form.imageUrl}
                            onChange={handleChange}
                            className="input-field"
                            placeholder="https://example.com/image.jpg"
                        />
                        {form.imageUrl && (
                            <div style={{ marginTop: '12px', borderRadius: 'var(--radius)', overflow: 'hidden', width: '120px', height: '144px', background: '#f5f5f5' }}>
                                <img src={form.imageUrl} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={e => (e.currentTarget.style.display = 'none')} />
                            </div>
                        )}
                    </div>

                    <div>
                        <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--color-text-muted)' }}>
                            Description
                        </label>
                        <textarea
                            name="description"
                            value={form.description}
                            onChange={handleChange}
                            className="input-field"
                            placeholder="Describe the product..."
                            rows={4}
                            style={{ resize: 'vertical', fontFamily: 'var(--font-body)' }}
                        />
                    </div>

                    {error && (
                        <div style={{ background: '#fef2f2', border: '1px solid #fecaca', color: 'var(--color-danger)', padding: '12px 16px', borderRadius: 'var(--radius)', fontSize: '14px' }}>
                            ⚠️ {error}
                        </div>
                    )}

                    <div style={{ display: 'flex', gap: '12px', paddingTop: '8px' }}>
                        <button
                            type="submit"
                            disabled={submitting || success}
                            className="btn-accent"
                            style={{ flex: 1, padding: '14px', fontSize: '15px', opacity: submitting || success ? 0.7 : 1 }}
                        >
                            {submitting ? 'Updating...' : '✓ Save Changes'}
                        </button>
                        <Link href="/admin/products" className="btn-outline" style={{ padding: '14px 24px', fontSize: '15px' }}>
                            Cancel
                        </Link>
                    </div>
                </form>
            </div>
        </div>
    );
}
