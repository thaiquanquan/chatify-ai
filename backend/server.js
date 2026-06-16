const express = require('express')
const mongoose = require('mongoose')
const dotenv = require('dotenv')
const cors = require('cors')
const http = require('http')
const { Server } = require('socket.io')


dotenv.config()

const app = express()

// Middleware
app.use(cors())
app.use(express.json())



// Middleware auth
const protect = require('./middleware/auth')

// Routes
const authRoutes = require('./routes/auth')
const messageRoutes = require('./routes/messages')
const userRoutes = require('./routes/users')
const aiRoutes = require('./routes/ai')
app.use('/api/users', protect, userRoutes)

// API Routes
app.use('/api/auth', authRoutes)
app.use('/api/messages', protect, messageRoutes)
app.use('/api/ai', protect, aiRoutes)

// Route test chính
app.get('/', (req, res) => {
  res.json({ message: 'Chatify API is running!' })
})

// Route test middleware
app.get('/api/test', protect, (req, res) => {
  res.json({ message: 'Middleware hoạt động tốt!', userId: req.userId })
})

// ========== SOCKET.IO SETUP ==========
const server = http.createServer(app)
const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"]
  }
})

// Import và chạy socket handler
const setupSocket = require('./socket/socketHandler')
setupSocket(io)
// ========== END SOCKET.IO SETUP ==========

// Kết nối MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log('MongoDB error:', err))

// Start server
const PORT = process.env.PORT || 5000
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})