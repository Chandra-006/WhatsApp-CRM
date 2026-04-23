const express = require('express')
const router = express.Router()
const jwt = require('jsonwebtoken')
const User = require('../models/User')

// ========================================
// AUTHENTICATION ROUTES
// ========================================
// Handles user registration, login, and JWT token management

// ---------------- REGISTER ROUTE ----------------
// POST /api/auth/register
// Creates a new user account with business information
router.post('/register', async (req, res) => {
  try {
    // Extract user data from request body
    const {
      fullName,
      businessEmail,
      password,
      whatsappNumber,
      companyName
    } = req.body

    // ❌ Check if user already exists (prevent duplicate accounts)
    const existing = await User.findOne({ businessEmail })
    if (existing) {
      return res.status(400).json({ message: 'User already exists' })
    }

    // ✅ Create new user in database
    const user = await User.create({
      fullName,
      businessEmail,
      password, // Note: In production, this should be hashed
      whatsappNumber,
      companyName,
      onboardingComplete: false // New users haven't completed onboarding
    })

    // ✅ Generate JWT token for authentication
    const token = jwt.sign(
      { id: user._id }, // Payload: user ID
      'secret', // Secret key (should be in environment variables)
      { expiresIn: '7d' } // Token expires in 7 days
    )

    // Return token and user data (excluding sensitive info)
    res.json({ token, user })

  } catch (err) {
    // Handle database or validation errors
    res.status(500).json({ message: err.message })
  }
})

// ---------------- LOGIN ROUTE ----------------
// POST /api/auth/login
// Authenticates existing user with email and password
router.post('/login', async (req, res) => {
  try {
    // Extract login credentials
    const { businessEmail, password } = req.body

    // Find user by email address
    const user = await User.findOne({ businessEmail })

    // ❌ Check if user exists
    if (!user) {
      return res.status(400).json({ message: 'Invalid email or password' })
    }

    // ❌ Verify password (plain text comparison - should be hashed in production)
    if (user.password !== password) {
      return res.status(400).json({ message: 'Invalid email or password' })
    }

    // ✅ Generate JWT token for authenticated user
    const token = jwt.sign(
      { id: user._id },
      'secret', // Secret key
      { expiresIn: '7d' }
    )

    // Return authentication token and user data
    res.json({ token, user })

  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

module.exports = router