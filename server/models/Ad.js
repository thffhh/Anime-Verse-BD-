const mongoose = require('mongoose');

const adSchema = new mongoose.Schema({
  title: { type: String, required: true },
  type: { type: String, enum: ['Feed', 'Banner', 'Video', 'Marketplace'], required: true },
  budget: { type: Number, required: true },
  status: { type: String, enum: ['Running', 'Paused', 'Completed'], default: 'Running' },
  clicks: { type: Number, default: 0 },
  impressions: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Ad', adSchema);
