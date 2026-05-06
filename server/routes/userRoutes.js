const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { createLog } = require('../logger');
const authenticate = require('../middleware/auth');

const ADMIN_EMAIL = 'tauhidmb800@gmail.com';

router.post('/sync', authenticate, async (req, res) => {
  const { uid, email } = req.user;

  try {
    let user = await User.findOne({ uid });
    if (!user) {
      const role = email === ADMIN_EMAIL ? 'admin' : 'user';
      user = new User({ uid, email, role });
      await user.save();
      await createLog('USER_CREATED', uid, { email, role });
      console.log(`Auto-created new profile for ${email} with role ${role}`);
    }
    res.json(user);
  } catch (error) {
    console.error('Error syncing user:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.get('/', authenticate, async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
