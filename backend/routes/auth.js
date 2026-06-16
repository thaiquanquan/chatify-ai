const express = require('express')
const router = express.Router()
const { register, login, getMe } = require('../controllers/authController')
const protect = require('../middleware/auth')  // ← THÊM DÒNG NÀY

// Đăng ký
router.post('/register', register)

// Đăng nhập
router.post('/login', login)

// Lấy thông tin user hiện tại (cần xác thực)
router.get('/me', protect, getMe)  // ← THÊM protect

module.exports = router