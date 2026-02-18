'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';

export default function Navbar() {
    const { user, logout, isAdmin } = useAuth();
    const { cartCount } = useCart();
    const { wishlistCount } = useWishlist();
    const router = useRouter();
    const [search, setSearch] = useState('');

    const handleLogout = () => {
        logout();
        router.push('/');
    };

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (search.trim()) router.push(`/?search=${encodeURIComponent(search.trim())}`);
    };

    return (
        <header style={{ background: 'white' }}>
            {/* Top Bar */}
            <div style={{
                borderBottom: '1px solid var(--color-border)',
                padding: '8px 0',
                fontSize: '12px',
                color: 'var(--color-text-muted)',
                background: 'white'
            }}>
                <div className="container-main" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', gap: '12px' }}>
                        <SocialIcon platform="facebook" />
                        <SocialIcon platform="twitter" />
                        <SocialIcon platform="instagram" />
                        <SocialIcon platform="linkedin" />
                    </div>
                    <div style={{ textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: 500 }}>
                        Free Shipping This Week Order Over - $55
                    </div>
                    <div style={{ display: 'flex', gap: '16px' }}>
                        <select style={{ border: 'none', background: 'transparent', color: 'var(--color-text-muted)', cursor: 'pointer', outline: 'none' }}>
                            <option>USD $</option>
                            <option>EUR €</option>
                        </select>
                        <select style={{ border: 'none', background: 'transparent', color: 'var(--color-text-muted)', cursor: 'pointer', outline: 'none' }}>
                            <option>English</option>
                            <option>Spanish</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Main Header */}
            <div style={{ padding: '24px 0', borderBottom: '1px solid var(--color-border)' }}>
                <div className="container-main" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '40px' }}>
                    {/* Logo */}
                    <Link href="/" style={{ textDecoration: 'none' }}>
                        <div style={{ fontSize: '32px', fontWeight: 800, color: 'var(--color-text)', letterSpacing: '-1px' }}>
                            Anon
                        </div>
                    </Link>

                    {/* Search Bar */}
                    <form onSubmit={handleSearch} style={{ flex: 1, maxWidth: '500px', position: 'relative' }}>
                        <input
                            type="text"
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            placeholder="Enter your product name..."
                            style={{
                                width: '100%',
                                padding: '12px 16px',
                                paddingRight: '40px',
                                border: '1px solid var(--color-border)',
                                borderRadius: 'var(--radius)',
                                fontSize: '14px',
                                outline: 'none',
                                background: 'white'
                            }}
                        />
                        <button type="submit" style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', border: 'none', background: 'none', cursor: 'pointer', padding: 0 }}>
                            <SearchIcon />
                        </button>
                    </form>

                    {/* Icons */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                        {user ? (
                            <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                                {isAdmin && <Link href="/admin" style={{ fontSize: '12px', fontWeight: 600, textDecoration: 'none', color: 'var(--color-text)' }}>ADMIN</Link>}
                                <Link href="/profile" style={{ color: 'var(--color-text)' }}>
                                    <UserIcon />
                                </Link>
                            </div>
                        ) : (
                            <Link href="/login" style={{ color: 'var(--color-text)' }}>
                                <UserIcon />
                            </Link>
                        )}
                        <Link href="/wishlist" style={{ position: 'relative', color: 'var(--color-text)' }}>
                            <HeartIcon />
                            <span style={{ position: 'absolute', top: '-5px', right: '-5px', background: 'var(--color-accent)', color: 'white', fontSize: '9px', fontWeight: 700, borderRadius: '50%', width: '16px', height: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{wishlistCount}</span>
                        </Link>
                        <Link href="/cart" style={{ color: 'var(--color-text)', position: 'relative' }}>
                            <BagIcon />
                            <span style={{ position: 'absolute', top: '-5px', right: '-5px', background: 'var(--color-accent)', color: 'white', fontSize: '9px', fontWeight: 700, borderRadius: '50%', width: '16px', height: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{cartCount}</span>
                        </Link>
                    </div>
                </div>
            </div>

            {/* Navigation Menu */}
            <nav style={{ padding: '16px 0', borderBottom: '1px solid var(--color-border)' }}>
                <div className="container-main">
                    <ul style={{ display: 'flex', justifyContent: 'center', gap: '32px', listStyle: 'none', margin: 0, padding: 0 }}>
                        {['HOME', 'CATEGORIES', "MEN'S", "WOMEN'S", 'JEWELRY', 'PERFUME', 'BLOG', 'HOT OFFERS'].map(item => (
                            <li key={item}>
                                <Link
                                    href={item === 'HOME' ? '/' : `/?category=${encodeURIComponent(item)}`}
                                    style={{
                                        textDecoration: 'none',
                                        color: 'var(--color-text)',
                                        fontSize: '13px',
                                        fontWeight: 600,
                                        letterSpacing: '0.5px'
                                    }}
                                    className="hover-text-accent"
                                >
                                    {item}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </nav>
        </header>
    );
}

// Icons
function SocialIcon({ platform }: { platform: string }) {
    // Simplified social icons
    return (
        <a href="#" style={{ color: 'var(--color-text-muted)', fontSize: '14px', textDecoration: 'none' }} className="hover-text-accent">
            <div style={{ width: '16px', height: '16px', background: '#eee', borderRadius: '50%' }}></div>
        </a>
    )
}

function SearchIcon() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--color-text-muted)' }}>
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>
    )
}

function UserIcon() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
            <circle cx="12" cy="7" r="4"></circle>
        </svg>
    )
}

function HeartIcon() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
        </svg>
    )
}

function BagIcon() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <path d="M16 10a4 4 0 0 1-8 0"></path>
        </svg>
    )
}
