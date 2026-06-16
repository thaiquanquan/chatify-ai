const jwt = require('jsonwebtoken')

const protect = (req, res, next) => {
  try {
    // 1. Lấy token từ header Authorization
    // Client gửi: Authorization: Bearer <token>
    const authHeader = req.headers.authorization
    
    if (!authHeader || !authHeader.startsWith('Bearer')) {
      return res.status(401).json({ message: 'Không có token, vui lòng đăng nhập' })
    }

    // 2. Tách lấy token (bỏ chữ "Bearer " phía trước)
    const token = authHeader.split(' ')[1]

    // 3. Giải mã token để lấy thông tin
    const decoded = jwt.verify(token, process.env.JWT_SECRET)

    // 4. Gắn userId vào req để các hàm sau dùng
    req.userId = decoded.userId

    // 5. Chuyển sang hàm xử lý tiếp theo
    next()
  } catch (error) {
    // Token hết hạn hoặc không hợp lệ
    res.status(401).json({ message: 'Token không hợp lệ hoặc đã hết hạn' })
  }
}

module.exports = protect