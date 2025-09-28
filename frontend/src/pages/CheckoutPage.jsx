// src/pages/CheckoutPage.jsx
import React, { useContext, useState } from 'react';
import { CartContext } from '../contexts/CartContext';
import { AuthContext } from '../contexts/AuthContext';
import API from '../api/axios';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

function CheckoutForm({ shipping, items, onSuccess }) {
  const stripe = useStripe();
  const elements = useElements();
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');

  const handlePay = async (e) => {
    e.preventDefault();
    setProcessing(true);
    try {
      const { data } = await API.post('/orders/create-payment-intent', {
        items,
        shippingPrice: 0,
        taxPrice: 0,
      });
      const clientSecret = data.clientSecret;

      const result = await stripe.confirmCardPayment(clientSecret, {
        payment_method: { card: elements.getElement(CardElement) },
      });

      if (result.error) {
        setError(result.error.message);
        setProcessing(false);
      } else {
        if (result.paymentIntent.status === 'succeeded') {
          const order = {
            orderItems: items,
            shippingAddress: shipping,
            paymentResult: {
              id: result.paymentIntent.id,
              status: result.paymentIntent.status,
              update_time: new Date().toISOString(),
            },
            itemsPrice: items.reduce((s, i) => s + i.price * i.qty, 0),
            shippingPrice: 0,
            taxPrice: 0,
            totalPrice: items.reduce((s, i) => s + i.price * i.qty, 0),
          };
          const newOrder = await API.post('/orders', order);
          onSuccess(newOrder.data);
        }
      }
    } catch (err) {
      setError(err?.response?.data?.message || err.message);
      setProcessing(false);
    }
  };

  return (
    <form onSubmit={handlePay}>
      <div>
        <label>Card</label>
        <div>
          <CardElement />
        </div>
      </div>
      {error && <div>{error}</div>}
      <button type="submit" disabled={!stripe || processing}>
        {processing ? 'Processing...' : 'Pay Now'}
      </button>
    </form>
  );
}

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const [shipping, setShipping] = useState({
    fullName: user?.name || '',
    address: '',
    city: '',
    postalCode: '',
    country: '',
  });
  const [orderCreated, setOrderCreated] = useState(null);

  const onSuccess = (order) => {
    setOrderCreated(order);
    clearCart();
  };

  if (items.length === 0) {
    return <p>Your cart is empty</p>;
  }

  return (
    <div>
      {/* Shipping Section */}
      <div>
        <h2>Shipping</h2>
        <div>
          <input
            placeholder="Full name"
            value={shipping.fullName}
            onChange={(e) => setShipping({ ...shipping, fullName: e.target.value })}
          />
          <input
            placeholder="Address"
            value={shipping.address}
            onChange={(e) => setShipping({ ...shipping, address: e.target.value })}
          />
          <input
            placeholder="City"
            value={shipping.city}
            onChange={(e) => setShipping({ ...shipping, city: e.target.value })}
          />
          <input
            placeholder="Postal code"
            value={shipping.postalCode}
            onChange={(e) => setShipping({ ...shipping, postalCode: e.target.value })}
          />
          <input
            placeholder="Country"
            value={shipping.country}
            onChange={(e) => setShipping({ ...shipping, country: e.target.value })}
          />
        </div>
      </div>

      {/* Payment Section */}
      <div>
        <h2>Payment</h2>
        <div>Subtotal: ${subtotal.toFixed(2)}</div>
        <Elements stripe={stripePromise}>
          <CheckoutForm shipping={shipping} items={items} onSuccess={onSuccess} />
        </Elements>
        {orderCreated && (
          <div>✅ Order created! ID: {orderCreated._id}</div>
        )}
      </div>
    </div>
  );
}
