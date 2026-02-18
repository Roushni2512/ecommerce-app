import React from 'react';
import Link from 'next/link';
import { Shirt, Footprints, Gem, SprayCan, Palette, Glasses, ShoppingBag, Star } from 'lucide-react';

export default function CategorySidebar() {
    const categories = [
        { name: 'Clothes', icon: <Shirt size={16} /> },
        { name: 'Footwear', icon: <Footprints size={16} /> },
        { name: 'Jewelry', icon: <Gem size={16} /> },
        { name: 'Perfume', icon: <SprayCan size={16} /> },
        { name: 'Cosmetics', icon: <Palette size={16} /> },
        { name: 'Glasses', icon: <Glasses size={16} /> },
        { name: 'Bags', icon: <ShoppingBag size={16} /> },
    ];

    return (
        <aside style={{
            background: 'white',
            borderRadius: '12px',
            border: '1px solid var(--color-border)',
            padding: '24px 20px',
            minWidth: '260px'
        }}>
            <div style={{ marginBottom: '32px' }}>
                <h3 style={{ fontSize: '15px', fontWeight: 700, color: 'var(--color-text)', marginBottom: '20px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    Category
                </h3>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                    {categories.map(cat => (
                        <li key={cat.name} style={{ borderBottom: '1px solid var(--color-border)' }}>
                            <Link href={`/?category=${cat.name}`} style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                padding: '14px 0',
                                textDecoration: 'none',
                                color: 'var(--color-text-muted)',
                                fontSize: '14px'
                            }} className="hover-text-primary">
                                <span style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <span style={{ color: 'var(--color-text-muted)' }}>{cat.icon}</span>
                                    {cat.name}
                                </span>
                                <span>+</span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>

            <div>
                <h3 style={{ fontSize: '15px', fontWeight: 700, color: 'var(--color-text)', marginBottom: '20px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    Best Sellers
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    {[1, 2, 3].map(i => (
                        <div key={i} style={{ display: 'flex', gap: '12px' }}>
                            <div style={{ width: '60px', height: '60px', background: '#f5f5f5', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ccc' }}>
                                <ShoppingBag size={20} />
                            </div>
                            <div>
                                <h4 style={{ fontSize: '13px', fontWeight: 600, color: 'var(--color-text)', marginBottom: '4px' }}>
                                    Baby Fabric Shoes
                                </h4>
                                <div style={{ display: 'flex', gap: '2px', marginBottom: '4px' }}>
                                    {[...Array(4)].map((_, i) => <Star key={i} size={10} fill="#ffb300" color="#ffb300" />)}
                                    <Star size={10} color="#ffb300" />
                                </div>
                                <div style={{ display: 'flex', gap: '8px', fontSize: '13px' }}>
                                    <span style={{ textDecoration: 'line-through', color: 'var(--color-text-muted)' }}>$5.00</span>
                                    <span style={{ fontWeight: 700 }}>$4.00</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </aside>
    );
}
