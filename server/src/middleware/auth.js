const jwt = require('jsonwebtoken')
const User = require('../models/User')

module.exports = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization

    // ❌ No header
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'No token provided' })
    }

    // ✅ Extract token safely
    const token = authHeader.split(' ')[1]

    // ❌ No token after split
    if (!token) {
      return res.status(401).json({ message: 'Token missing' })
    }

    // ✅ Verify token
    const decoded = jwt.verify(token, 'secret')

    // ❌ Invalid payload
    if (!decoded || !decoded.id) {
      return res.status(401).json({ message: 'Invalid token payload' })
    }

    // ✅ Fetch user
    const user = await User.findById(decoded.id)

    if (!user) {
      return res.status(401).json({ message: 'User not found' })
    }

    // ✅ Attach user
    req.user = user

    next()

  } catch (err) {
    console.log('AUTH ERROR:', err.message)

    return res.status(401).json({
      message: 'Invalid or expired token'
    })
  }
}