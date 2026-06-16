const express = require('express')
const router = express.Router()
const { getMessages, sendMessage } = require('../controllers/messageController')

// Lấy tin nhắn giữa 2 người
router.get('/:userId', getMessages)

// Gửi tin nhắn mới
router.post('/', sendMessage)

module.exports = router