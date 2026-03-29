const express = require('express');
const router = express.Router();
const pool = require('../db');

// GET all products
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM products ORDER BY created_at DESC');
    res.status(200).json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET product by ID
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM products WHERE id = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ error: 'Product not found' });
    res.status(200).json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create product
router.post('/', async (req, res) => {
  const { name, brand, type, detail, coverimage, price, rating } = req.body;
  try {
    const [result] = await pool.query(
      'INSERT INTO products (name, brand, type, detail, coverimage, price, rating) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [name, brand, type, detail, coverimage, price, rating || 0]
    );
    const [rows] = await pool.query('SELECT * FROM products WHERE id = ?', [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT update product
router.put('/:id', async (req, res) => {
  const { name, brand, type, detail, coverimage, price, rating } = req.body;
  try {
    const [check] = await pool.query('SELECT id FROM products WHERE id = ?', [req.params.id]);
    if (check.length === 0) return res.status(404).json({ error: 'Product not found' });

    await pool.query(
      'UPDATE products SET name = ?, brand = ?, type = ?, detail = ?, coverimage = ?, price = ?, rating = ? WHERE id = ?',
      [name, brand, type, detail, coverimage, price, rating, req.params.id]
    );
    res.status(200).json({ message: 'Product updated' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE product
router.delete('/:id', async (req, res) => {
  try {
    const [check] = await pool.query('SELECT id FROM products WHERE id = ?', [req.params.id]);
    if (check.length === 0) return res.status(404).json({ error: 'Product not found' });

    await pool.query('DELETE FROM products WHERE id = ?', [req.params.id]);
    res.status(200).json({ message: 'Product deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PATCH increment likes
router.patch('/:id/like', async (req, res) => {
  try {
    const [check] = await pool.query('SELECT id FROM products WHERE id = ?', [req.params.id]);
    if (check.length === 0) return res.status(404).json({ error: 'Product not found' });

    await pool.query('UPDATE products SET likes = likes + 1 WHERE id = ?', [req.params.id]);
    const [rows] = await pool.query('SELECT * FROM products WHERE id = ?', [req.params.id]);
    res.status(200).json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
