const express = require('express');
const router = express.Router();
const Ad = require('../models/Ad');
const authenticate = require('../middleware/auth');
const { createLog } = require('../logger');

router.get('/', authenticate, async (req, res) => {
  try {
    const ads = await Ad.find();
    res.json(ads);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch ads' });
  }
});

router.post('/', authenticate, async (req, res) => {
  try {
    const ad = new Ad(req.body);
    await ad.save();
    await createLog('AD_CAMPAIGN_CREATED', req.user.uid, { title: ad.title });
    res.json(ad);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create ad' });
  }
});

module.exports = router;
