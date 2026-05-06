const mongoose = require('mongoose');

const logSchema = new mongoose.Schema({
  actionType: { type: String, required: true },
  userId: { type: String },
  data: { type: mongoose.Schema.Types.Mixed },
  timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Log', logSchema);
