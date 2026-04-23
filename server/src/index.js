const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const mongoose = require('mongoose');
require('dotenv').config();

// ========================================
// EXPRESS SERVER SETUP
// ========================================
// Main server file for the WhatsApp CRM backend API

// Create Express application instance
const app = express(); // ✅ THIS LINE

// ========================================
// MIDDLEWARE CONFIGURATION
// ========================================

// CORS middleware - allows cross-origin requests from frontend
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:5174', 'http://localhost:5175'],
  credentials: true,
}))

// Body parsing middleware - parse JSON request bodies
app.use(express.json());

// HTTP request logging middleware - logs all requests in development
app.use(morgan('dev'));

// ========================================
// ROUTES & ENDPOINTS
// ========================================

// Health check endpoint - verify server is running
app.get('/api/health', (req, res) =>
  res.json({ status: 'ok', timestamp: new Date() })
);

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    message: err.message || 'Internal Server Error',
  });
});

const PORT = process.env.PORT || 5000;
const MONGODB_URI =
  process.env.MONGODB_URI || 'mongodb://localhost:27017/whatsapp-crm';

mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log('✅ MongoDB connected');
    app.listen(PORT, () =>
      console.log(`🚀 Server running on http://localhost:${PORT}`)
    );
  })
  .catch((err) => {
    console.error('❌ MongoDB connection failed:', err.message);
    process.exit(1);
  });

const authRoutes = require('./routes/auth');
const onboardingRoutes = require('./routes/onboarding');
const templateRoutes = require('./routes/templates');
const sequenceRoutes = require('./routes/sequences');
const contactRoutes = require('./routes/contacts');
const inboxRoutes = require('./routes/inbox');
const whatsappRoutes = require('./routes/whatsapp');

console.log('DEBUG ROUTES:');
console.log('auth:', typeof authRoutes);
console.log('onboarding:', typeof onboardingRoutes);
console.log('templates:', typeof templateRoutes);
console.log('sequences:', typeof sequenceRoutes);
console.log('contacts:', typeof contactRoutes);
console.log('inbox:', typeof inboxRoutes);
console.log('whatsapp:', typeof whatsappRoutes);

app.use('/api/auth', authRoutes);
app.use('/api/onboarding', onboardingRoutes);
app.use('/api/templates', templateRoutes);
app.use('/api/sequences', sequenceRoutes);
app.use('/api/contacts', contactRoutes);
app.use('/api/inbox', inboxRoutes);
app.use('/api/whatsapp', whatsappRoutes);