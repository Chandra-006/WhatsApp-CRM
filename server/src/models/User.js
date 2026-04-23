const mongoose = require('mongoose')

// ========================================
// USER MODEL
// ========================================
// MongoDB schema for user accounts in the WhatsApp CRM system
// Defines the structure and validation for user data

const UserSchema = new mongoose.Schema({
  // Personal Information
  fullName: {
    type: String,
    required: true,
    trim: true // Remove whitespace from start/end
  },

  // Authentication
  businessEmail: {
    type: String,
    required: true,
    unique: true, // Ensure email uniqueness
    lowercase: true, // Store emails in lowercase
    trim: true
  },
  password: {
    type: String,
    required: true
    // Note: In production, this should be hashed using bcrypt
  },

  // WhatsApp Business Information
  whatsappNumber: {
    type: String,
    required: true,
    trim: true
  },
  companyName: {
    type: String,
    required: true,
    trim: true
  },

  // Onboarding Progress Tracking
  onboardingStep: {
    type: Number,
    default: 1, // Start at step 1
    min: 1,
    max: 4
  },
  onboardingComplete: {
    type: Boolean,
    default: false // New users haven't completed onboarding
  }
}, {
  // Schema options
  timestamps: true // Automatically add createdAt and updatedAt fields
})

// ========================================
// MODEL EXPORT
// ========================================
// Create and export the User model for use in routes and controllers
module.exports = mongoose.model('User', UserSchema)