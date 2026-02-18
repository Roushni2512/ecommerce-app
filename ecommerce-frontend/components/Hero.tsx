import React from 'react';

export default function Hero() {
    return (
        <section style={{
            background: '#fcece3', // Light pinkish beige
            borderRadius: '20px',
            overflow: 'hidden',
            position: 'relative',
            height: '400px',
            display: 'flex',
            alignItems: 'center'
        }}>

            <div style={{ flex: 1, padding: '0 60px', zIndex: 2 }}>
                <h3 style={{ color: 'var(--color-accent)', fontSize: '24px', marginBottom: '10px', fontStyle: 'italic', fontWeight: 500 }}>
                    Trending Accessories
                </h3>
                <h1 style={{ fontSize: '48px', fontWeight: 900, lineHeight: 1.2, marginBottom: '20px', color: 'var(--color-primary)' }}>
                    MODERN<br />SUNGLASSES
                </h1>
                <p style={{ fontSize: '20px', color: 'var(--color-text-muted)', marginBottom: '30px' }}>
                    starting at <span style={{ fontWeight: 700, fontSize: '24px', color: 'var(--color-text)' }}>$ 15.00</span>
                </p>
                <button className="btn-accent" style={{
                    borderRadius: '8px',
                    padding: '12px 24px',
                    fontSize: '14px',
                    fontWeight: 700,
                    textTransform: 'uppercase'
                }}>
                    Shop Now
                </button>
            </div>

            {/* Placeholder for Hero Image */}
            <div style={{ flex: 1, height: '100%', background: '#fcece3', display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}>
                {/* In a real app, this would be an <Image /> */}
                <div style={{
                    width: '80%',
                    height: '90%',
                    background: 'linear-gradient(to top, rgba(0,0,0,0.1), transparent)',
                    borderRadius: '20px 20px 0 0',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'rgba(0,0,0,0.2)'
                }}>
                    Hero Image Placeholder
                </div>
            </div>
        </section>
    );
}
