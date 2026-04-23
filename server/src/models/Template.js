const mongoose = require('mongoose')

// ========================================
// TEMPLATE MODEL
// ========================================
// MongoDB schema for WhatsApp message templates (WhatsApp Business API compliant)

// Button Schema (for interactive buttons in templates)
const buttonSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ['QUICK_REPLY', 'URL', 'PHONE_NUMBER', 'COPY_CODE'] // WhatsApp button types
  },
  text: {
    type: String // Button display text
  },

  // Button-specific fields (only one will be used based on type)
  url: String, // For URL buttons
  phoneNumber: String, // For phone number buttons
  couponCode: String, // For copy code buttons
})

// Main Template Schema
const templateSchema = new mongoose.Schema({
  // Ownership
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },

  // Basic template information
  name: {
    type: String,
    required: true,
    trim: true
  },

  // WhatsApp Business API requirements
  category: {
    type: String,
    enum: ['MARKETING', 'UTILITY', 'AUTHENTICATION'], // WhatsApp template categories
    required: true
  },
  language: {
    type: String,
    default: 'English'
  },

  // Template structure
  buttonType: String, // Type of buttons used (if any)

  // Header section (optional)
  header: {
    type: {
      type: String,
      enum: ['NONE', 'TEXT', 'IMAGE', 'VIDEO', 'DOCUMENT'],
      default: 'NONE'
    },
    text: String, // Header text content
  },

  // Body content (required)
  body: {
    type: String,
    required: true
  },

  // Footer (optional)
  footer: String,

  // Interactive buttons (up to 3 allowed by WhatsApp)
  buttons: [buttonSchema],

  // Template variables (placeholders like {{1}}, {{2}})
  variables: [String], // Array of variable names used in template

  // Approval status (WhatsApp Business API requirement)
  status: {
    type: String,
    enum: ['DRAFT', 'PENDING', 'APPROVED', 'REJECTED'], // Template approval states
    default: 'PENDING'
  },

  // Performance metrics
  sent: {
    type: Number,
    default: 0 // Number of times template was sent
  },
  delivered: {
    type: Number,
    default: 0 // Number of successful deliveries
  },
  clicked: {
    type: Number,
    default: 0 // Number of button clicks
  },
  opened: {
    type: Number,
    default: 0 // Number of template opens/views
  },
}, {
  timestamps: true // Automatically add createdAt and updatedAt
})

// ========================================
// MODEL EXPORT
// ========================================
module.exports = mongoose.model('Template', templateSchema)