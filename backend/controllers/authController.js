const User = require('../models/User')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcryptjs')

// @desc    Đăng ký tài khoản
// @route   POST /api/auth/register
const register = async (req, res) => {
  try {
    const { name, email, password } = req.body

    // Kiểm tra email đã tồn tại chưa
    const existingUser = await User.findOne({ email })
    if (existingUser) {
      return res.status(400).json({ message: 'Email đã được sử dụng' })
    }

    // MÃ HÓA PASSWORD NGAY TẠI ĐÂY
    const salt = await bcrypt.genSalt(10)
    const hashedPassword = await bcrypt.hash(password, salt)

    // Tạo user mới với password đã mã hóa
    const user = await User.create({ 
      name, 
      email, 
      password: hashedPassword 
    })

    // Tạo JWT token
    const token = jwt.sign(
      { userId: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    )

    res.status(201).json({
      message: 'Đăng ký thành công',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        avatar: user.avatar
      }
    })
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Lỗi server' })
  }
}
// @desc    Đăng nhập
// @route   POST /api/auth/login
const login = async (req, res) => {
  try {
    const { email, password } = req.body

    // Bước 3: Tìm user trong database
    const user = await User.findOne({ email })
    
    // Bước 4: Nếu không tìm thấy
    if (!user) {
      return res.status(401).json({ message: 'Email hoặc mật khẩu không đúng' })
    }

    // Bước 6: So sánh password
    const isPasswordMatch = await user.comparePassword(password)
    
    // Bước 7: Nếu sai password
    if (!isPasswordMatch) {
      return res.status(401).json({ message: 'Email hoặc mật khẩu không đúng' })
    }

    // Bước 8: Tạo token
    const token = jwt.sign(
      { userId: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    )

    // Bước 9: Trả về kết quả
    res.json({
      message: 'Đăng nhập thành công',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        avatar: user.avatar
      }
    })
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Lỗi server' })
  }
}
  


// @desc    Lấy thông tin user hiện tại
// @route   GET /api/auth/me
const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.userId).select('-password')
    if (!user) {
      return res.status(404).json({ message: 'User not found' })
    }
    res.json(user)
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Lỗi server' })
  }
}
module.exports = { register, login, getMe }