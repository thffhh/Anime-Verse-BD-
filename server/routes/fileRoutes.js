const express = require('express');
const router = express.Router();
const File = require('../models/File');
const authenticate = require('../middleware/auth');
const { createLog } = require('../logger');

router.get('/', authenticate, async (req, res) => {
  try {
    const files = await File.find();
    res.json(files);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch files' });
  }
});

router.post('/', authenticate, async (req, res) => {
  try {
    const file = new File({ ...req.body, ownerId: req.user.uid });
    await file.save();
    await createLog('FILE_UPLOADED', req.user.uid, { name: file.name });
    res.json(file);
  } catch (error) {
    res.status(500).json({ error: 'Failed to save file' });
  }
});

module.exports = router;
