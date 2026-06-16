const Message = require('../models/Message')

// Object lưu trữ socketId theo userId
const users = {}  // { userId: socketId }

const setupSocket = (io) => {
  io.on('connection', (socket) => {
    console.log('Socket connected:', socket.id)

    // Đăng ký userId với socketId
    socket.on('register', (userId) => {
      users[userId] = socket.id
      console.log(`User ${userId} registered with socket ${socket.id}`)
      console.log('Online users:', Object.keys(users))
      
      // Gửi danh sách online users cho TẤT CẢ client
      io.emit('getOnlineUsers', Object.keys(users))
    })

    // Gửi tin nhắn real-time
    socket.on('sendMessage', async (data) => {
      try {
        console.log(`Received message from ${data.senderId} to ${data.receiverId}`)

        // Lưu tin nhắn vào database
        const message = await Message.create({
          senderId: data.senderId,
          receiverId: data.receiverId,
          content: data.content,
          seen: false
        })

        // Gửi tin nhắn đến người nhận (nếu đang online)
        const receiverSocketId = users[data.receiverId]
        if (receiverSocketId) {
          io.to(receiverSocketId).emit('receiveMessage', message)
          console.log(`Message sent to ${data.receiverId}`)
        } else {
          console.log(`User ${data.receiverId} is offline, message saved to DB`)
        }

        // Xác nhận cho người gửi
        socket.emit('messageSent', message)

      } catch (error) {
        console.error('Error sending message:', error)
        socket.emit('error', { message: 'Failed to send message' })
      }
    })

    // Event typing indicator
    socket.on('typing', (data) => {
      console.log(`📝 Received typing from ${data.senderId} to ${data.receiverId}: ${data.isTyping}`)
      
      const receiverSocketId = users[data.receiverId]
      if (receiverSocketId) {
        io.to(receiverSocketId).emit('typing', {
          senderId: data.senderId,
          isTyping: data.isTyping
        })
        console.log(`Sent typing to ${data.receiverId}`)
      } else {
        console.log(`User ${data.receiverId} is offline`)
      }
    })

    // Xử lý ngắt kết nối
    socket.on('disconnect', () => {
      for (let userId in users) {
        if (users[userId] === socket.id) {
          delete users[userId]
          console.log(`User ${userId} disconnected`)
          break
        }
      }
      console.log('Online users:', Object.keys(users))
      
      // Cập nhật danh sách online users cho tất cả client
      io.emit('getOnlineUsers', Object.keys(users))
    })
  })
}

module.exports = setupSocket