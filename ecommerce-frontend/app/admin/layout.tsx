'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const { user, isAdmin, loading } = useAuth();
    const router = useRouter();
    const pathname = usePathname();

    useEffect(() => {
        if (!loading && (!user || !isAdmin)) {
            router.push('/login');
        }
    }, [user, isAdmin, loading]);

    if (loading || !isAdmin) return (
        <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ textAlign: 'center', color: 'var(--color-text-muted)' }}>
                <div style={{ fontSize: '48px', marginBottom: '16px' }}>🔒</div>
                <p>Checking permissions...</p>
            </div>
        </div>
    );

    const navItems = [
        { href: '/admin', label: '📊 Dashboard', exact: true },
        { href: '/admin/products', label: '📦 Products', exact: false },
        { href: '/admin/products/new', label: '➕ Add Product', exact: false },
    ];

    return (
        <div style={{ display: 'flex', minHeight: 'calc(100vh - 160px)' }}>
            {/* Sidebar */}
            <aside style={{
                width: '240px',
                background: 'var(--color-primary)',
                color: 'white',
                flexShrink: 0,
                padding: '32px 0',
            }}>
                <div style={{ padding: '0 24px 24px', borderBottom: '1px solid rgba(255,255,255,0.1)', marginBottom: '16px' }}>
                    <div style={{ fontFamily: 'var(--font-heading)', fontSize: '18px', fontWeight: 700, color: 'white' }}>
                        Admin Panel
                    </div>
                    <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)', marginTop: '4px' }}>
                        {user?.email}
                    </div>
                </div>

                <nav>
                    {navItems.map(item => {
                        const isActive = item.exact ? pathname === item.href : pathname.startsWith(item.href) && !(item.exact && pathname !== item.href);
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                style={{
                                    display: 'block',
                                    padding: '12px 24px',
                                    color: isActive ? 'var(--color-accent)' : 'rgba(255,255,255,0.75)',
                                    textDecoration: 'none',
                                    fontSize: '14px',
                                    fontWeight: isActive ? 600 : 400,
                                    background: isActive ? 'rgba(201,168,76,0.1)' : 'transparent',
                                    borderLeft: isActive ? '3px solid var(--color-accent)' : '3px solid transparent',
                                    transition: 'all 0.2s',
                                }}
                            >
                                {item.label}
                            </Link>
                        );
                    })}
                </nav>

                <div style={{ padding: '24px', marginTop: 'auto', borderTop: '1px solid rgba(255,255,255,0.1)', position: 'absolute', bottom: 0, width: '240px' }}>
                    <Link href="/" style={{ color: 'rgba(255,255,255,0.5)', textDecoration: 'none', fontSize: '13px' }}>
                        ← Back to Store
                    </Link>
                </div>
            </aside>

            {/* Main Content */}
            <main style={{ flex: 1, background: 'var(--color-bg)', padding: '40px', overflowY: 'auto' }}>
                {children}
            </main>
        </div>
    );
}
