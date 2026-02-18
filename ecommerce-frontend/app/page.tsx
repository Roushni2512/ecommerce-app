'use client';

import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import Hero from '@/components/Hero';
import CategorySidebar from '@/components/CategorySidebar';
import CategoryRow from '@/components/CategoryRow';
import ProductGrid from '@/components/ProductGrid';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

interface Product {
  id: number;
  name: string;
  price: number;
  imageUrl?: string;
  category?: string;
  description?: string;
}

function HomeContent() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const searchParams = useSearchParams();
  const search = searchParams.get('search') || '';
  const category = searchParams.get('category') || '';

  useEffect(() => {
    // Note: Assuming API returns all products. For a real app, we'd filter on server or have specific endpoints
    axios.get(`${API_URL}/products`)
      .then(res => setProducts(res.data))
      .catch(err => {
        console.error("Failed to fetch products", err);
        setProducts([]);
      })
      .finally(() => setLoading(false));
  }, []);

  const filtered = products.filter(p => {
    const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase());
    const matchCat = !category || p.category === category;
    return matchSearch && matchCat;
  });

  // Split products for demo purposes (in a real app, these would come from specific endpoints)
  const newArrivals = filtered.slice(0, 4);
  const trending = filtered.slice(4, 8);
  const topRated = filtered.slice(8, 12);

  return (
    <div className="container-main" style={{ padding: '24px 0 60px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: '30px' }}>

        {/* Left Sidebar */}
        <div style={{ display: search || category ? 'none' : 'block', position: 'sticky', top: '100px', height: 'fit-content' }}>
          <CategorySidebar />
        </div>

        {/* Main Content */}
        <div style={{ gridColumn: search || category ? 'span 2' : 'auto' }}>

          {/* Hero & Banners - Only on Home */}
          {!search && !category && (
            <>
              <Hero />
              <CategoryRow />
            </>
          )}

          {/* Product Grids */}
          {loading ? (
            <div style={{ padding: '40px', textAlign: 'center' }}>Loading products...</div>
          ) : search || category ? (
            <ProductGrid title={search ? `Search Results: "${search}"` : category} products={filtered} />
          ) : (
            <>
              <ProductGrid title="New Arrivals" products={newArrivals.length ? newArrivals : filtered.slice(0, 4)} />
              <ProductGrid title="Trending" products={trending.length ? trending : filtered.slice(4, 8)} />
              <ProductGrid title="Top Rated" products={topRated.length ? topRated : filtered.slice(8, 12)} />
            </>
          )}

        </div>
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <Suspense fallback={<div style={{ padding: '80px', textAlign: 'center' }}>Loading...</div>}>
      <HomeContent />
    </Suspense>
  );
}
