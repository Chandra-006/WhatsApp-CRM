const express = require('express')
const router = express.Router()
const auth = require('../middleware/auth') // JWT authentication middleware
const Template = require('../models/Template')

// ========================================
// TEMPLATES ROUTES
// ========================================
// CRUD operations for managing message templates
// All routes require authentication

// GET /api/templates - Get all templates for authenticated user
router.get('/', auth, async (req, res) => {
  try {
    // Fetch all templates for the user, sorted by creation date
    const templates = await Template.find({ userId: req.user._id })
      .sort({ createdAt: -1 }) // Newest first

    res.json({ templates })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// POST /api/templates - Create new template
router.post('/', auth, async (req, res) => {
  try {
    // Create template with user association
    const template = await Template.create({
      ...req.body, // Spread all template data from request
      userId: req.user._id, // Associate with authenticated user
    })

    res.status(201).json({ template })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// DELETE /api/templates/:id - Delete specific template
router.delete('/:id', auth, async (req, res) => {
  try {
    // Delete template only if it belongs to the authenticated user
    await Template.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id, // Security: ensure user owns the template
    })

    res.json({ message: 'Template deleted' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

module.exports = router