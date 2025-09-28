// src/components/ProductCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';

export default function ProductCard({ product }) {
  return (
    <div className="p-2">
      <Link to={`/product/${product._id}`} className="block text-center">
        {/* Product Image */}
        <div className="mb-2">
          <img
            src={product.images?.[0] || '/placeholder.png'}
            alt={product.name}
            className="w-full h-48 object-cover"
          />
        </div>

        {/* Product Title */}
        <h3 className="text-lg font-bold mb-1">
          {product.name}
        </h3>

        {/* Price */}
        <p className="text-base font-semibold">
          ${product.price.toFixed(2)}
        </p>

        {/* Category */}
        <span className="text-sm">
          {product.category}
        </span>
      </Link>
    </div>
  );
}
