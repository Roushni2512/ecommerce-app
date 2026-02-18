import React from 'react';
import Link from 'next/link';

export default function Footer() {
    return (
        <footer style={{ background: 'var(--color-primary)', color: 'rgba(255,255,255,0.8)', marginTop: '80px' }}>
            <div className="container-main" style={{ padding: '60px 24px 40px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '48px', marginBottom: '48px' }}>
                    {/* Brand */}
                    <div>
                        <div style={{ fontFamily: 'var(--font-heading)', fontSize: '24px', fontWeight: 700, color: 'white', marginBottom: '16px' }}>
                            Luxe<span style={{ color: 'var(--color-accent)' }}>Shop</span>
                        </div>
                        <p style={{ fontSize: '14px', lineHeight: 1.7, color: 'rgba(255,255,255,0.6)' }}>
                            Curated fashion and lifestyle products for the modern individual.
                        </p>
                    </div>

                    {/* Customer Service */}
                    <div>
                        <h4 style={{ color: 'white', fontSize: '14px', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '20px' }}>Customer Service</h4>
                        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            {['Contact Us', 'Returns & Exchanges', 'Shipping Info', 'Size Guide', 'Track Order'].map(item => (
                                <li key={item}>
                                    <Link href="#" className="hover-text-accent" style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontSize: '14px' }}>
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* About */}
                    <div>
                        <h4 style={{ color: 'white', fontSize: '14px', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '20px' }}>About Us</h4>
                        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            {['Our Story', 'Sustainability', 'Careers', 'Press', 'Affiliates'].map(item => (
                                <li key={item}>
                                    <Link href="#" className="hover-text-accent" style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontSize: '14px' }}>
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 style={{ color: 'white', fontSize: '14px', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '20px' }}>Stay Connected</h4>
                        <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.6)', marginBottom: '16px' }}>
                            Get exclusive offers and new arrivals in your inbox.
                        </p>
                        <div style={{ display: 'flex', gap: '0' }}>
                            <input
                                type="email"
                                placeholder="Your email address"
                                style={{
                                    flex: 1,
                                    padding: '10px 14px',
                                    border: 'none',
                                    borderRadius: 'var(--radius) 0 0 var(--radius)',
                                    fontSize: '13px',
                                    outline: 'none',
                                    background: 'rgba(255,255,255,0.1)',
                                    color: 'white',
                                }}
                            />
                            <button style={{
                                background: 'var(--color-accent)',
                                color: 'var(--color-primary)',
                                border: 'none',
                                padding: '10px 16px',
                                borderRadius: '0 var(--radius) var(--radius) 0',
                                fontWeight: 700,
                                fontSize: '13px',
                                cursor: 'pointer',
                            }}>
                                Subscribe
                            </button>
                        </div>
                        <div style={{ display: 'flex', gap: '16px', marginTop: '24px' }}>
                            {['Instagram', 'Twitter', 'Facebook', 'Pinterest'].map(s => (
                                <Link key={s} href="#" className="hover-text-accent" style={{ color: 'rgba(255,255,255,0.5)', fontSize: '12px', textDecoration: 'none' }}>
                                    {s}
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>

                <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
                    <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)' }}>
                        © 2026 LuxeShop. All rights reserved.
                    </p>
                    <div style={{ display: 'flex', gap: '20px' }}>
                        {['Privacy Policy', 'Terms of Service', 'Accessibility'].map(item => (
                            <Link key={item} href="#" className="hover-text-accent" style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)', textDecoration: 'none' }}>{item}</Link>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
