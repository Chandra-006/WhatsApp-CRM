const express = require('express')
const router = express.Router()
const auth = require('../middleware/auth') // JWT authentication middleware
const { Message, Conversation } = require('../models/Message')
const { Contact } = require('../models/Contact')

// ========================================
// INBOX ROUTES
// ========================================
// Handles WhatsApp conversation and message management
// All routes require authentication

// GET /api/inbox/conversations - Get all conversations for user
router.get('/conversations', auth, async (req, res) => {
  try {
    // Fetch all conversations for the authenticated user
    // Populate contactId to get contact details
    const conversations = await Conversation.find({ userId: req.user._id })
      .populate('contactId') // Include contact information
      .sort({ updatedAt: -1 }) // Most recent first

    res.json({ conversations })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// GET /api/inbox/conversations/:id/messages - Get messages for specific conversation
router.get('/conversations/:id/messages', auth, async (req, res) => {
  try {
    // Fetch all messages for the conversation, sorted chronologically
    const messages = await Message.find({ conversationId: req.params.id })
      .sort({ createdAt: 1 }) // Oldest first for chat flow

    res.json({ messages })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// POST /api/inbox/conversations/:id/messages - Send new message
router.post('/conversations/:id/messages', auth, async (req, res) => {
  try {
    const { content } = req.body

    // Create new message in the conversation
    const message = await Message.create({
      conversationId: req.params.id,
      sender: 'user', // Mark as sent by user
      content,
    })

    // Update conversation with last message info
    const conversation = await Conversation.findById(req.params.id)

    conversation.lastMessage = content
    conversation.lastMessageAt = new Date()
    await conversation.save()

    // Simulate auto-reply for development (remove in production)
    setTimeout(async () => {
      // Predefined reply options for demo purposes
      const replies = [
        "Thanks for reaching out!",
        "We'll get back to you shortly.",
        "Can you share more details?",
        "Sounds good 👍",
      ]

      // Select random reply
      const reply = replies[Math.floor(Math.random() * replies.length)]

      // Create contact's reply message
      await Message.create({
        conversationId: req.params.id,
        sender: 'contact', // Mark as received from contact
        content: reply,
      })

      // Update conversation with reply info
      conversation.lastMessage = reply
      conversation.unreadCount += 1 // Increment unread count
      await conversation.save()
    }, 2000) // Delay 2 seconds to simulate real conversation

    res.status(201).json({ message });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/inbox/seed - Seed demo conversations (development only)
router.post('/seed', auth, async (req, res) => {
  try {
    // Get all user's contacts
    const contacts = await Contact.find({ userId: req.user._id })

    if (contacts.length === 0)
      return res.status(400).json({ message: 'No contacts found. Seed contacts first.' })

    const conversations = []

    // Create conversation for each contact with sample message
    for (let contact of contacts) {
      // Create conversation
      const conv = await Conversation.create({
        userId: req.user._id,
        contactId: contact._id,
        lastMessage: 'Hello!',
      })

      // Add initial message from contact
      await Message.create({
        conversationId: conv._id,
        sender: 'contact',
        content: 'Hello!',
      })

      conversations.push(conv)
    }

    res.json({ message: 'Inbox seeded', conversations })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

module.exports = router