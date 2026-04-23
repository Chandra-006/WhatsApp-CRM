const express = require('express')
const router = express.Router()
const auth = require('../middleware/auth') // JWT authentication middleware
const User = require('../models/User')

// ========================================
// ONBOARDING ROUTES
// ========================================
// Handles the multi-step onboarding process for new users
// Each step saves user preferences and business information

// In-memory OTP storage (in production, use Redis or database)
const otpStore = new Map()

// ---------------- STEP 1: Business Details ----------------
// POST /api/onboarding/business-details
// Saves basic business information (name, company, etc.)
router.post('/business-details', auth, async (req, res) => {
  try {
    // Update user with business details and mark step as complete
    await User.findByIdAndUpdate(req.user._id, {
      ...req.body, // Spread all request data
      onboardingStep: 1 // Mark current step
    })

    res.json({ message: 'Step 1 done' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// ---------------- STEP 2: Industry Selection ----------------
// POST /api/onboarding/industry
// Saves industry and sub-category preferences
router.post('/industry', auth, async (req, res) => {
  try {
    // Update user with industry information
    await User.findByIdAndUpdate(req.user._id, {
      ...req.body,
      onboardingStep: 2
    })

    res.json({ message: 'Step 2 done' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// ---------------- STEP 3: Business Objectives ----------------
// POST /api/onboarding/objectives
// Saves up to 3 business objectives/goals
router.post('/objectives', auth, async (req, res) => {
  try {
    const { objectives } = req.body

    // Validate objectives array (max 3 items)
    if (!objectives || objectives.length > 3) {
      return res.status(400).json({ message: 'Max 3 objectives allowed' })
    }

    // Update user with objectives and mark step complete
    await User.findByIdAndUpdate(req.user._id, {
      objectives,
      onboardingStep: 3
    })

    res.json({ message: 'Step 3 done' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// ---------------- STEP 4: Send OTP ----------------
// POST /api/onboarding/send-otp
// Generates and sends OTP to WhatsApp number for verification
router.post('/send-otp', auth, async (req, res) => {
  try {
    const whatsappNumber = req.body.whatsappNumber?.trim()

    // Validate phone number presence
    if (!whatsappNumber) {
      return res.status(400).json({ message: 'Phone number required' })
    }

    // Generate fixed OTP for development (in production, use random OTP)
    const otp = '123456' // dev mode fixed OTP

    // Store OTP with expiration (5 minutes)
    otpStore.set(whatsappNumber, {
      otp,
      expiresAt: Date.now() + 5 * 60 * 1000 // 5 minutes in milliseconds
    })

    // Log OTP for development debugging
    console.log(`📱 OTP for ${whatsappNumber}: ${otp}`)

    // Return success response (in production, don't return OTP)
    res.json({ message: 'OTP sent', otp })

  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// ---------------- STEP 4: Verify OTP ----------------
// POST /api/onboarding/verify-otp
// Verifies OTP and completes onboarding process
router.post('/verify-otp', auth, async (req, res) => {
  try {
// ---------------- STEP 4: Verify OTP ----------------
// POST /api/onboarding/verify-otp
// Verifies OTP and completes onboarding process
router.post('/verify-otp', auth, async (req, res) => {
  try {
    const whatsappNumber = req.body.whatsappNumber?.trim()
    const { otp } = req.body

    // Validate required fields
    if (!otp || !whatsappNumber) {
      return res.status(400).json({ message: 'OTP and phone required' })
    }

    // Retrieve stored OTP record
    const record = otpStore.get(whatsappNumber)

    // Debug logging for development
    console.log('VERIFY:', whatsappNumber)
    console.log('ENTERED OTP:', otp)
    console.log('STORED OTP:', record?.otp)

    // Check if OTP exists
    if (!record) {
      return res.status(400).json({ message: 'OTP not found' })
    }

    // Check if OTP has expired
    if (record.expiresAt < Date.now()) {
      otpStore.delete(whatsappNumber) // Clean up expired OTP
      return res.status(400).json({ message: 'OTP expired' })
    }

    // Verify OTP matches
    if (record.otp !== otp) {
      return res.status(400).json({ message: 'Invalid OTP' })
    }

    // ✅ OTP verification successful
    otpStore.delete(whatsappNumber) // Clean up used OTP

    // Complete onboarding process
    await User.findByIdAndUpdate(req.user._id, {
      whatsappNumber,
      onboardingComplete: true, // Mark onboarding as complete
      onboardingStep: 4 // Final step
    })

    res.json({ message: 'Verified successfully' })

  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

module.exports = router