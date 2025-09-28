// src/contexts/CartContext.jsx
import React, { createContext, useContext, useEffect, useState } from 'react';
import API from '../api/axios';
import { AuthContext } from './AuthContext';

export const CartContext = createContext();

const LOCAL_KEY = 'ecom_cart_v1';

export const CartProvider = ({ children }) => {
  const { user } = useContext(AuthContext);
  const [items, setItems] = useState(() => {
    const raw = localStorage.getItem(LOCAL_KEY);
    return raw ? JSON.parse(raw) : [];
  });

  // persist to localStorage
  useEffect(() => {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(items));
  }, [items]);

  // sync with server on login
  useEffect(() => {
    const sync = async () => {
      if (user) {
        try {
          await API.post('/cart/sync', { items });
          const resp = await API.get('/cart');
          setItems(resp.data);
        } catch (err) {
          console.error('[Cart] Sync error:', err);
        }
      }
    };
    sync();
    // eslint-disable-next-line
  }, [user]);

  const addToCart = async (product, qty = 1) => {
    const exists = items.find(i => i.product === product._id);
    let newItems;
    if (exists) {
      newItems = items.map(i =>
        i.product === product._id
          ? { ...i, qty: Math.min(product.countInStock || 999, i.qty + qty) }
          : i
      );
    } else {
      newItems = [
        ...items,
        {
          product: product._id,
          name: product.name,
          image: product.images?.[0] || '',
          price: product.price,
          qty,
        },
      ];
    }
    setItems(newItems);

    if (user) {
      try {
        await API.post('/cart/add', {
          productId: product._id,
          qty,
          name: product.name,
          price: product.price,
          image: product.images?.[0] || '',
        });
      } catch (err) {
        console.error('[Cart] Add to server failed:', err);
      }
    }
  };

  const updateQty = async (productId, qty) => {
    const newItems = items.map(i => (i.product === productId ? { ...i, qty } : i));
    setItems(newItems);
    if (user) {
      await API.post('/cart/update', { productId, qty });
    }
  };

  const removeItem = async (productId) => {
    const newItems = items.filter(i => i.product !== productId);
    setItems(newItems);
    if (user) {
      await API.post('/cart/remove', { productId });
    }
  };

  const clearCart = async () => {
    setItems([]);
    // server clearing handled after order creation
  };

  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);

  return (
    <CartContext.Provider value={{ items, addToCart, updateQty, removeItem, clearCart, subtotal }}>
      {children}
    </CartContext.Provider>
  );
};
