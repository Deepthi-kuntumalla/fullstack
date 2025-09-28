// src/pages/CartPage.jsx
import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../contexts/CartContext';

export default function CartPage() {
  const { items, updateQty, removeItem, subtotal } = useContext(CartContext);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen p-6">
      <h1 className="text-2xl font-bold text-center mb-6">Your Cart</h1>

      {items.length === 0 ? (
        <div className="text-center">
          <p className="mb-4">Your cart is empty.</p>
          <Link to="/" className="underline">
            Go Shopping
          </Link>
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">
          {/* Items List */}
          <div className="md:col-span-2 border p-4 space-y-4 rounded">
            {items.map((it) => (
              <div
                key={it.product}
                className="flex items-center space-x-4 border-b py-4"
              >
                <img
                  src={it.image || '/placeholder.png'}
                  alt={it.name}
                  className="w-24 h-24 object-cover border rounded"
                />
                <div className="flex-1">
                  <div className="font-semibold">{it.name}</div>
                  <div>${it.price.toFixed(2)}</div>
                </div>
                <div>
                  <input
                    type="number"
                    value={it.qty}
                    min={1}
                    onChange={(e) =>
                      updateQty(it.product, Number(e.target.value))
                    }
                    className="w-20 border p-1 text-center"
                  />
                </div>
                <button onClick={() => removeItem(it.product)}>Remove</button>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="border p-4 rounded flex flex-col space-y-4">
            <div className="font-bold text-lg">Order Summary</div>
            <div>
              Subtotal: <span>${subtotal.toFixed(2)}</span>
            </div>
            <button
              onClick={() => navigate('/checkout')}
              className="border p-2 rounded"
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
