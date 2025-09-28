// src/pages/Home.jsx
import React, { useEffect, useState } from 'react';
import API from '../api/axios';
import ProductCard from '../components/ProductCard';

export default function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const res = await API.get('/products');
        setProducts(res.data.products);
      } catch (err) {
        console.error('Failed to fetch products:', err);
      }
    })();
  }, []);

  return (
    <div className="min-h-screen p-6">
      <h1 className="text-2xl font-bold text-center mb-6">
        Products
      </h1>

      {products.length === 0 ? (
        <p className="text-center">Loading products...</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {products.map((p) => (
            <div key={p._id} className="border rounded p-2">
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
