require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const admin = require('firebase-admin');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Firebase Admin Setup
// Note: In a real scenario, you'd provide the service account JSON.
// For now, we'll check if it exists in env.
try {
  const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT || '{}');
  if (serviceAccount.project_id) {
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount)
    });
    console.log('Firebase Admin initialized');
  } else {
    console.warn('Firebase Admin not initialized: Missing service account');
  }
} catch (error) {
  console.error('Error parsing FIREBASE_SERVICE_ACCOUNT:', error);
}

// MongoDB Connection
mongoose.connect(process.env.MONGO_DB)
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.error('MongoDB Connection Error:', err));

// Routes
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/ai', require('./routes/aiRoutes'));
app.use('/api/ads', require('./routes/adRoutes'));
app.use('/api/marketplace', require('./routes/marketplaceRoutes'));
app.use('/api/files', require('./routes/fileRoutes'));
app.use('/api/logs', require('./routes/logRoutes'));

// Basic Route
app.get('/', (req, res) => {
  res.send('CreatorVerse AI OS Backend Running');
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
