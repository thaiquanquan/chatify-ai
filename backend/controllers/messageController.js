const Message = require('../models/Message')

// @desc    Lấy tin nhắn giữa 2 người
// @route   GET /api/messages/:userId
const getMessages = async (req, res) => {
  try {
    const currentUserId = req.userId
    const otherUserId = req.params.userId

    const messages = await Message.find({
      $or: [
        { senderId: currentUserId, receiverId: otherUserId },
        { senderId: otherUserId, receiverId: currentUserId }
      ]
    }).sort({ createdAt: 1 })

    res.json(messages)
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Lỗi lấy tin nhắn' })
  }
}

// @desc    Gửi tin nhắn mới
// @route   POST /api/messages
const sendMessage = async (req, res) => {
  try {
    const { receiverId, content } = req.body
    const senderId = req.userId

    if (!content || content.trim() === '') {
      return res.status(400).json({ message: 'Nội dung không được để trống' })
    }

    const message = await Message.create({
      senderId,
      receiverId,
      content: content.trim()
    })

    res.status(201).json(message)
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Lỗi gửi tin nhắn' })
  }
}

module.exports = { getMessages, sendMessage }