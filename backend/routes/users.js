const express = require('express')
const router = express.Router()
const User = require('../models/User')
const protect = require('../middleware/auth')

// GET /api/users - Lấy danh sách tất cả user (trừ chính mình)
router.get('/', protect, async (req, res) => {
  try {
    const users = await User.find({ _id: { $ne: req.userId } })
      .select('-password')
      .sort({ createdAt: -1 })
    
    res.json(users)
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Lỗi lấy danh sách user' })
  }
})

module.exports = router