const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const leadRoutes = require('./routes/leads');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/leads', leadRoutes);

// Base route for sanity check
app.get('/', (req, res) => {
  res.json({ message: 'Titan Fitness Gym CRM API is running successfully.' });
});

// Database Connection
const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/titan_fitness_crm';
const port = process.env.PORT || 5000;

console.log('Connecting to MongoDB database at:', mongoUri);

mongoose.connect(mongoUri)
  .then(() => {
    console.log('MongoDB connected successfully!');
    app.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });
  })
  .catch((err) => {
    console.error('Failed to connect to MongoDB:', err.message);
    process.exit(1);
  });
