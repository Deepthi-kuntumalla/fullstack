// src/pages/ProductPage.jsx
import React, { useEffect, useState, useContext } from 'react';
import { useParams } from 'react-router-dom';
import API from '../api/axios';
import { CartContext } from '../contexts/CartContext';

export default function ProductPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { addToCart } = useContext(CartContext);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    (async () => {
      const res = await API.get(`/products/${id}`);
      setProduct(res.data);
    })();
  }, [id]);

  if (!product) return <div>Loading...</div>;

  return (
    <div>
      <div>
        <img src={product.images?.[0] || '/placeholder.png'} alt={product.name} />
        <div>
          <h2>{product.name}</h2>
          <p>{product.description}</p>
          <p>${product.price.toFixed(2)}</p>
          <div>
            <label>Qty</label>
            <input
              type="number"
              min={1}
              value={qty}
              onChange={(e) => setQty(Number(e.target.value))}
            />
            <button onClick={() => addToCart(product, qty)}>
              Add to cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
