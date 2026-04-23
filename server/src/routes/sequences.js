const express = require('express')
const router = express.Router()
const auth = require('../middleware/auth') // JWT authentication middleware
const Sequence = require('../models/Sequence')

// ========================================
// SEQUENCES ROUTES
// ========================================
// CRUD operations for managing automated message sequences
// All routes require authentication

// GET /api/sequences - Get all sequences for authenticated user
router.get('/', auth, async (req, res) => {
  try {
    // Fetch all sequences for the user, sorted by creation date
    const sequences = await Sequence.find({ userId: req.user._id })
      .sort({ createdAt: -1 }) // Newest first

    res.json({ sequences })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// POST /api/sequences - Create new sequence
router.post('/', auth, async (req, res) => {
  try {
    // Create sequence with default status 'DRAFT'
    const sequence = await Sequence.create({
      ...req.body, // Spread all sequence data from request
      userId: req.user._id, // Associate with authenticated user
      status: 'DRAFT', // All new sequences start as drafts
    })

    res.status(201).json({ sequence })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// PUT /api/sequences/:id - Update existing sequence
router.put('/:id', auth, async (req, res) => {
  try {
    // Update sequence only if it belongs to the authenticated user
    const sequence = await Sequence.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      req.body, // Update with request data
      { new: true } // Return updated document
    )

    if (!sequence)
      return res.status(404).json({ message: 'Sequence not found' })

    res.json({ sequence })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
});

// DELETE sequence
router.delete('/:id', auth, async (req, res) => {
  try {
    await Sequence.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id,
    });

    res.json({ message: 'Sequence deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// SUBMIT (run sequence)
router.post('/:id/submit', auth, async (req, res) => {
  try {
    const sequence = await Sequence.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!sequence)
      return res.status(404).json({ message: 'Sequence not found' });

    // simulate running
    sequence.status = 'RUNNING';
    await sequence.save();

    setTimeout(async () => {
      sequence.status = Math.random() > 0.2 ? 'COMPLETED' : 'FAILED';
      await sequence.save();
    }, 3000);

    res.json({ message: 'Sequence started', sequence });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// TOGGLE ON/OFF
router.patch('/:id/toggle', auth, async (req, res) => {
  try {
    const sequence = await Sequence.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!sequence)
      return res.status(404).json({ message: 'Sequence not found' });

    sequence.status = sequence.status === 'RUNNING' ? 'DRAFT' : 'RUNNING';
    await sequence.save();

    res.json({ sequence });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;