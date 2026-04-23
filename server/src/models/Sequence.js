const mongoose = require('mongoose')

// ========================================
// SEQUENCE MODEL
// ========================================
// MongoDB schema for automated message sequences and campaigns

// Individual Step Schema (within a sequence)
const sequenceStepSchema = new mongoose.Schema({
  // Template reference for this step
  templateId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Template' // Reference to message template
  },
  templateName: String, // Cached template name for display

  // Timing configuration
  day: {
    type: Number,
    default: 0 // Day offset from sequence start (0 = same day)
  },
  sendTime: {
    type: String,
    default: '09:00' // Time to send (24-hour format)
  },
  timezone: {
    type: String,
    default: 'Asia/Kolkata' // IANA timezone identifier
  },

  // Step status
  active: {
    type: Boolean,
    default: true // Whether this step is enabled
  },
})

// Main Sequence Schema
const sequenceSchema = new mongoose.Schema({
  // Ownership
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },

  // Basic sequence information
  name: {
    type: String,
    required: true,
    trim: true
  },

  // Sequence type and behavior
  type: {
    type: String,
    enum: ['ONE_TIME', 'ONGOING'], // One-time campaign or ongoing sequence
    default: 'ONE_TIME'
  },
  fromNumber: String, // WhatsApp number to send from

  // Advanced features
  activateRetries: {
    type: Boolean,
    default: false // Retry failed messages
  },
  enableWhatsappSwapping: {
    type: Boolean,
    default: false // Switch numbers if blocked
  },
  sendFirstImmediately: {
    type: Boolean,
    default: false // Send first message immediately
  },

  // Sequence steps (messages to send)
  steps: [sequenceStepSchema],

  // Recipients configuration
  recipientType: {
    type: String,
    enum: ['CONTACT_LIST', 'MANUAL'], // How recipients are defined
    default: 'CONTACT_LIST'
  },
  contactListIds: [{
    type: mongoose.Schema.Types.ObjectId // References to contact lists
  }],
  manualRecipients: [{
    name: String,
    whatsappNumber: {
      type: String,
      required: true
    },
  }],

  // Scheduling
  scheduleType: {
    type: String,
    enum: ['IMMEDIATELY', 'CUSTOM'], // When to start the sequence
    default: 'IMMEDIATELY'
  },
  scheduledAt: Date, // Custom start date/time

  // Fallback options
  fallbackChannel: {
    type: String,
    enum: ['EMAIL', 'WHATSAPP'], // Alternative channel if WhatsApp fails
    default: 'WHATSAPP'
  },

  // Status and metrics
  status: {
    type: String,
    enum: ['DRAFT', 'SCHEDULED', 'RUNNING', 'COMPLETED', 'FAILED', 'PENDING'],
    default: 'DRAFT'
  },

  // Performance tracking
  attempted: {
    type: Number,
    default: 0 // Messages attempted to send
  },
  sent: {
    type: Number,
    default: 0 // Messages successfully sent
  },
  delivered: {
    type: Number,
    default: 0 // Messages delivered
  },
}, {
  timestamps: true // Automatically add createdAt and updatedAt
})

// ========================================
// MODEL EXPORT
// ========================================
module.exports = mongoose.model('Sequence', sequenceSchema)