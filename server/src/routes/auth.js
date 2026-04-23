const express = require('express')
const router = express.Router()
const jwt = require('jsonwebtoken')
const User = require('../models/User')

// ================= REGISTER =================
router.post('/register', async (req, res) => {
  try {
    console.log("REGISTER BODY:", req.body) // 🔍 debug

    const {
      fullName,
      businessEmail,
      password,
      whatsappNumber,
      companyName
    } = req.body

    // ❌ check if user already exists
    const existing = await User.findOne({ businessEmail })
    if (existing) {
      return res.status(400).json({ message: 'User already exists' })
    }

    // ❌ validate required fields
    if (!fullName || !businessEmail || !password || !whatsappNumber || !companyName) {
      return res.status(400).json({ message: 'All fields are required' })
    }

    // ✅ create user
    const user = await User.create({
      fullName,
      businessEmail,
      password,
      whatsappNumber,
      companyName,
      onboardingComplete: false
    })

    // ✅ generate token
    const token = jwt.sign(
      { id: user._id },
      'secret',
      { expiresIn: '7d' }
    )

    res.json({ token, user })

  } catch (err) {
    console.log("REGISTER ERROR:", err.message) // 🔍 debug
    res.status(500).json({ message: err.message })
  }
})


// ================= LOGIN =================
router.post('/login', async (req, res) => {
  try {
    const { businessEmail, password } = req.body

    const user = await User.findOne({ businessEmail })

    if (!user) {
      return res.status(400).json({ message: 'Invalid email or password' })
    }

    if (user.password !== password) {
      return res.status(400).json({ message: 'Invalid email or password' })
    }

    const token = jwt.sign(
      { id: user._id },
      'secret',
      { expiresIn: '7d' }
    )

    res.json({ token, user })

  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

module.exports = router