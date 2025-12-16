const express = require('express');
const app = express();
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');
const fileUpload = require('express-fileupload');
const path = require('path');

// Load .env
dotenv.config();
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

const donationRoutes = require('./routes/donationRoutes');
// Inside app setup:
app.use('/api/donations', donationRoutes);


const campaignRoutes = require('./routes/campaignRoutes');
app.use('/api/campaigns', campaignRoutes); // <-- VERY IMPORTANT

// 🔗 Connect auth routes
const authRoutes = require('./routes/authRoutes');
app.use('/api/auth', authRoutes); // <-- VERY IMPORTANT

// Test route
app.get('/api/test', (req, res) => {
  res.json({ success: true });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

