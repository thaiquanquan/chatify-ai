const mongoose = require('mongoose')

const messageSchema = new mongoose.Schema({
  senderId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',        // ← liên kết với collection User
    required: true
  },
  receiverId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  content: {
    type: String,
    required: true,
    trim: true
  },
  seen: {
    type: Boolean,
    default: false      // ← mới gửi thì chưa xem
  }
}, {
  timestamps: true       // ← tự động thêm createdAt, updatedAt
})

module.exports = mongoose.model('Message', messageSchema)