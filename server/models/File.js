const mongoose = require('mongoose');

const fileSchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: { type: String, required: true },
  size: { type: String, required: true },
  url: { type: String, required: true },
  ownerId: { type: String, required: true },
  versions: [{
    version: { type: Number, default: 1 },
    url: String,
    createdAt: { type: Date, default: Date.now }
  }],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('File', fileSchema);
