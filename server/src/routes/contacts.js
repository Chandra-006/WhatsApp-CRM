const express = require('express')
const router = express.Router()
const auth = require('../middleware/auth') // JWT authentication middleware
const { Contact, ContactList } = require('../models/Contact')

// ========================================
// CONTACTS ROUTES
// ========================================
// CRUD operations for managing WhatsApp contacts
// All routes require authentication

// GET /api/contacts - Get all contacts for authenticated user
// Optional query parameter: search (searches by name)
router.get('/', auth, async (req, res) => {
  try {
    const { search } = req.query

    // Base query: only contacts belonging to current user
    const query = { userId: req.user._id }

    // Add search filter if provided (case-insensitive regex)
    if (search) {
      query.name = { $regex: search, $options: 'i' }
    }

    // Fetch contacts sorted by creation date (newest first)
    const contacts = await Contact.find(query).sort({ createdAt: -1 })

    res.json({ contacts })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// POST /api/contacts - Create new contact
router.post('/', auth, async (req, res) => {
  try {
    // Create contact with user association
    const contact = await Contact.create({
      ...req.body, // Spread all contact data from request
      userId: req.user._id, // Associate with authenticated user
    })

    res.status(201).json({ contact })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// DELETE /api/contacts/:id - Delete specific contact
router.delete('/:id', auth, async (req, res) => {
  try {
    // Delete contact only if it belongs to the authenticated user
    await Contact.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id, // Security: ensure user owns the contact
    })

    res.json({ message: 'Contact deleted' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
});

// GET contact lists
router.get('/lists', auth, async (req, res) => {
  try {
    const lists = await ContactList.find({ userId: req.user._id })
      .populate('contacts');

    res.json({ lists });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// CREATE contact list
router.post('/lists', auth, async (req, res) => {
  try {
    const { name, contacts } = req.body;

    const list = await ContactList.create({
      userId: req.user._id,
      name,
      contacts,
      contactCount: contacts.length,
    });

    res.status(201).json({ list });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// SEED demo contacts
router.post('/seed', auth, async (req, res) => {
  try {
    const demoContacts = [
      { name: 'Rahul Sharma', phoneNumber: '9876543210', email: 'rahul@test.com' },
      { name: 'Priya Singh', phoneNumber: '9123456780', email: 'priya@test.com' },
      { name: 'Amit Patel', phoneNumber: '9988776655', email: 'amit@test.com' },
    ];

    const created = await Contact.insertMany(
      demoContacts.map(c => ({ ...c, userId: req.user._id }))
    );

    res.json({ message: 'Demo contacts added', contacts: created });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;