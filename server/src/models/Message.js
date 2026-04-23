const mongoose = require('mongoose')

// ========================================
// MESSAGE MODEL
// ========================================
// MongoDB schemas for WhatsApp messages and conversations

// Individual Message Schema
const messageSchema = new mongoose.Schema({
  // Reference to the conversation this message belongs to
  conversationId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Conversation',
    required: true
  },

  // Message sender (user or contact)
  sender: {
    type: String,
    enum: ['user', 'contact'], // Only allow these two values
    required: true
  },

  // Message content
  content: {
    type: String,
    required: true
  },

  // Message type
  type: {
    type: String,
    enum: ['text', 'image', 'template'], // Supported message types
    default: 'text'
  },

  // Delivery status
  status: {
    type: String,
    enum: ['sent', 'delivered', 'read', 'failed'], // Message delivery states
    default: 'sent'
  },

  // When the message was viewed (for read receipts)
  viewedAt: Date,
}, {
  timestamps: true // Automatically add createdAt and updatedAt
})

// Conversation Schema (groups messages between user and contact)
const conversationSchema = new mongoose.Schema({
  // References to participants
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  contactId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Contact',
    required: true
  },

  // Last message preview
  lastMessage: String, // Content of the most recent message
  lastMessageAt: {
    type: Date,
    default: Date.now
  },

  // Conversation state
  unreadCount: {
    type: Number,
    default: 0 // Number of unread messages from contact
  },
  status: {
    type: String,
    enum: ['open', 'resolved', 'pending'], // Conversation status
    default: 'open'
  },
}, {
  timestamps: true
})

// ========================================
// MODEL EXPORTS
// ========================================
// Export both Message and Conversation models
module.exports = {
  Message: mongoose.model('Message', messageSchema),
  Conversation: mongoose.model('Conversation', conversationSchema),
}