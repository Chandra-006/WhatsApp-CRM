const express = require('express')
const router = express.Router()
const auth = require('../middleware/auth') // JWT authentication middleware
const User = require('../models/User')

// ========================================
// WHATSAPP ROUTES
// ========================================
// Handles WhatsApp Business API integration and status management
// All routes require authentication

// GET /api/whatsapp/home - Get home dashboard checklist and status
router.get('/home', auth, async (req, res) => {
  try {
    const user = req.user

    // Generate mock checklist status (in production, check actual WhatsApp API status)
    const checklist = {
      connectNumber: user.whatsappStatus === 'connected', // WhatsApp number connected
      greetingFlow: Math.random() > 0.5, // Random status for demo
      faqAutoReplies: Math.random() > 0.5, // Random status for demo
      profileUpdated: true, // Always true for demo
    }

    res.json({
      checklist, // Setup completion checklist
      objectives: user.objectives || [], // User's business objectives
      whatsappStatus: user.whatsappStatus, // Current WhatsApp connection status
    })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// POST /api/whatsapp/connect - Connect WhatsApp Business account (mock)
router.post('/connect', auth, async (req, res) => {
  try {
    // Update user with connected status (mock implementation)
    await User.findByIdAndUpdate(req.user._id, {
      whatsappStatus: 'connected',
      verificationStatus: 'Verified',
    })

    res.json({ message: 'WhatsApp connected successfully' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// GET /api/whatsapp/integration - Get WhatsApp integration details
router.get('/integration', auth, async (req, res) => {
  try {
    // Fetch WhatsApp-related fields from user profile
    const user = await User.findById(req.user._id).select(
      'whatsappStatus wabId displayName verificationStatus messagingTier failureReason whatsappNumber companyName'
    )

    res.json({ integration: user })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// POST /api/whatsapp/sync - Sync WhatsApp data (mock)
router.post('/sync', auth, async (req, res) => {
  try {
    // Mock sync operation (in production, sync with WhatsApp Business API)
    res.json({ message: 'Data synced successfully' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// POST /api/whatsapp/send-test - Send test WhatsApp message
router.post('/send-test', auth, async (req, res) => {
  try {
    // Simulate random success/failure for demo purposes
    const success = Math.random() > 0.2 // 80% success rate

    if (!success) {
      return res.status(400).json({
        message: 'Test message failed to send',
      })
    }

    res.json({
      message: 'Test message sent successfully',
    })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

module.exports = router