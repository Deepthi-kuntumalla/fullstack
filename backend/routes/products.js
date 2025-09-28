// routes/products.js
const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const { protect, admin } = require('../middleware/auth');

// GET /api/products?search=&category=&min=&max=&sort=&page=
router.get('/', async (req, res) => {
  try {
    const { search = '', category, min, max, sort = '-createdAt', page = 1, limit = 12 } = req.query;
    const query = { name: { $regex: search, $options: 'i' } };
    if (category) query.category = category;
    if (min) query.price = { ...(query.price || {}), $gte: Number(min) };
    if (max) query.price = { ...(query.price || {}), $lte: Number(max) };
    const skip = (Number(page) - 1) * Number(limit);
    const products = await Product.find(query).sort(sort).skip(skip).limit(Number(limit));
    const count = await Product.countDocuments(query);
    res.json({ products, count });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET single
router.get('/:id', async (req, res) => {
  try {
    const p = await Product.findById(req.params.id);
    if (!p) return res.status(404).json({ message: 'Product not found' });
    res.json(p);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Admin Create
router.post('/', protect, admin, async (req, res) => {
  try {
    const p = new Product(req.body);
    await p.save();
    res.status(201).json(p);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Admin Update
router.put('/:id', protect, admin, async (req, res) => {
  try {
    const p = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(p);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Admin Delete
router.delete('/:id', protect, admin, async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
