// routes/orders.js
const express = require('express');
const router = express.Router();
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const { protect } = require('../middleware/auth');
const Order = require('../models/Order');
const User = require('../models/User');

// Create payment intent; server calculates final amount for security
// body: { items: [{price, qty}], shippingPrice, taxPrice, currency }
router.post('/create-payment-intent', protect, async (req, res) => {
  try {
    const { items = [], shippingPrice = 0, taxPrice = 0, currency = 'usd' } = req.body;
    const itemsPrice = items.reduce((s, it) => s + Number(it.price) * Number(it.qty), 0);
    const total = Math.round((itemsPrice + Number(shippingPrice) + Number(taxPrice)) * 100); // cents
    const paymentIntent = await stripe.paymentIntents.create({
      amount: total,
      currency,
      metadata: { integration_check: 'accept_a_payment' }
    });
    res.json({ clientSecret: paymentIntent.client_secret, amount: total });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
});

// Create Order after successful payment
// body: { orderItems, shippingAddress, paymentResult, itemsPrice, shippingPrice, taxPrice, totalPrice }
router.post('/', protect, async (req, res) => {
  try {
    const { orderItems, shippingAddress, paymentResult, itemsPrice, shippingPrice, taxPrice, totalPrice } = req.body;
    const order = new Order({
      user: req.user._id,
      orderItems,
      shippingAddress,
      paymentResult,
      itemsPrice,
      shippingPrice,
      taxPrice,
      totalPrice,
      isPaid: paymentResult?.status === 'succeeded',
      paidAt: paymentResult?.created ? new Date(paymentResult.created * 1000) : null
    });
    await order.save();
    // clear user's cart
    await User.findByIdAndUpdate(req.user._id, { cart: [] });
    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get user's orders
router.get('/myorders', protect, async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(orders);
});

module.exports = router;
