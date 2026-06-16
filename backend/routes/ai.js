const express = require('express')
const router = express.Router()
const { chatWithAI, summarizeChat, suggestReplies } = require('../controllers/aiController')
const protect = require('../middleware/auth')

// Tất cả AI routes đều cần xác thực
router.post('/chat', protect, chatWithAI)
router.post('/summarize', protect, summarizeChat)
router.post('/suggest', protect, suggestReplies)

module.exports = router