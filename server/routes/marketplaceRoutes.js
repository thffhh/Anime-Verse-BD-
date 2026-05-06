const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const authenticate = require('../middleware/auth');
const { createLog } = require('../logger');

router.get('/', authenticate, async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

router.post('/', authenticate, async (req, res) => {
  try {
    const product = new Product({ ...req.body, sellerId: req.user.uid });
    await product.save();
    await createLog('PRODUCT_LISTED', req.user.uid, { name: product.name });
    res.json(product);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create product' });
  }
});

module.exports = router;
