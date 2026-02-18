import React from 'react';
import { Shirt, Snowflake, Glasses, Scissors } from 'lucide-react';

export default function CategoryRow() {
    const items = [
        { title: 'Dress & Frock', amount: '53', icon: <Shirt size={20} /> },
        { title: 'Winter Wear', amount: '58', icon: <Snowflake size={20} /> },
        { title: 'Glasses & Lens', amount: '68', icon: <Glasses size={20} /> },
        { title: 'Shorts & Jeans', amount: '84', icon: <Scissors size={20} /> }, // Using Scissors as generic apparel icon
    ];

    return (
        <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '24px',
            margin: '40px 0'
        }}>
            {items.map(item => (
                <div key={item.title} style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '16px',
                    padding: '20px',
                    border: '1px solid var(--color-border)',
                    borderRadius: '12px',
                    background: 'white'
                }}>
                    <div style={{
                        background: '#f5f5f5',
                        width: '40px',
                        height: '40px',
                        borderRadius: '4px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--color-text)'
                    }}>
                        {item.icon}
                    </div>
                    <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                            <h4 style={{ fontSize: '13px', fontWeight: 700, color: 'var(--color-text)' }}>{item.title}</h4>
                            <span style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>({item.amount})</span>
                        </div>
                        <a href="#" style={{ fontSize: '11px', color: 'var(--color-accent)', fontWeight: 600, textDecoration: 'none' }}>Show All</a>
                    </div>
                </div>
            ))}
        </div>
    );
}
