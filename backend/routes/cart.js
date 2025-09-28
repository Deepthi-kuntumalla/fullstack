// routes/cart.js
const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { protect } = require('../middleware/auth');

// Get user's cart
router.get('/', protect, async (req, res) => {
  res.json(req.user.cart || []);
});

// Add or update an item: body { productId, qty }
router.post('/add', protect, async (req, res) => {
  try {
    const { productId, qty, name, price, image } = req.body;
    const user = await User.findById(req.user._id);
    const existing = user.cart.find(i => i.product?.toString() === productId);
    if (existing) {
      existing.qty = Math.max(1, existing.qty + Number(qty || 1));
    } else {
      user.cart.push({ product: productId, name, image, price, qty: Number(qty || 1) });
    }
    await user.save();
    res.json(user.cart);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update qty for a specific item: body { productId, qty }
router.post('/update', protect, async (req, res) => {
  try {
    const { productId, qty } = req.body;
    const user = await User.findById(req.user._id);
    const item = user.cart.find(i => i.product?.toString() === productId);
    if (!item) return res.status(404).json({ message: 'Cart item not found' });
    item.qty = Number(qty);
    await user.save();
    res.json(user.cart);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Remove item: body { productId }
router.post('/remove', protect, async (req, res) => {
  try {
    const { productId } = req.body;
    const user = await User.findById(req.user._id);
    user.cart = user.cart.filter(i => i.product?.toString() !== productId);
    await user.save();
    res.json(user.cart);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Sync local cart to server (used after login) body: { items: [...] }
router.post('/sync', protect, async (req, res) => {
  try {
    const { items } = req.body;
    const user = await User.findById(req.user._id);
    // Replace user's cart with merged version: server takes union (server qty overwritten by client's)
    user.cart = items.map(i => ({
      product: i.product,
      name: i.name,
      image: i.image,
      price: i.price,
      qty: i.qty
    }));
    await user.save();
    res.json(user.cart);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
