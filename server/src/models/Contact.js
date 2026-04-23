const mongoose = require('mongoose')

// ========================================
// CONTACT MODEL
// ========================================
// MongoDB schema for managing WhatsApp contacts and contact lists

// Individual Contact Schema
const contactSchema = new mongoose.Schema({
  // Reference to the user who owns this contact
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', // Reference to User model
    required: true
  },

  // Basic contact information
  name: {
    type: String,
    required: true,
    trim: true
  },
  phoneNumber: {
    type: String,
    required: true,
    trim: true
  },

  // Optional contact details
  email: String,
  location: String,

  // Contact categorization
  tags: [String], // Array of tags for organization
  source: {
    type: String,
    default: 'WhatsApp' // How the contact was added
  },

  // Contact availability status
  status: {
    type: String,
    enum: ['Online', 'Offline', 'Away', 'busy'], // Allowed status values
    default: 'Offline'
  },
}, {
  timestamps: true // Automatically add createdAt and updatedAt
})

// Contact List Schema (for grouping contacts)
const contactListSchema = new mongoose.Schema({
  // Reference to the user who owns this list
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },

  // List metadata
  name: {
    type: String,
    required: true,
    trim: true
  },
  source: {
    type: String,
    default: 'Manual' // How the list was created
  },

  // Contacts in this list
  contacts: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Contact' // References to Contact documents
  }],

  // Cached count for performance
  contactCount: {
    type: Number,
    default: 0
  },
}, {
  timestamps: true
})

// ========================================
// MODEL EXPORTS
// ========================================
// Export both Contact and ContactList models
module.exports = {
  Contact: mongoose.model('Contact', contactSchema),
  ContactList: mongoose.model('ContactList', contactListSchema),
}