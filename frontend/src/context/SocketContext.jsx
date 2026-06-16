import { createContext, useContext, useEffect, useState } from 'react'
import { io } from 'socket.io-client'
import { useAuth } from './AuthContext'

const SocketContext = createContext()

export const useSocket = () => useContext(SocketContext)

export const SocketProvider = ({ children }) => {
  const [socket, setSocket] = useState(null)
  const [onlineUsers, setOnlineUsers] = useState([])
  const { user } = useAuth()

  useEffect(() => {
    if (!user) return

    const userId = user.id || user._id
    console.log('Connecting socket for user:', userId)

    const newSocket = io('http://localhost:5000', {
      transports: ['websocket'],
      withCredentials: true
    })

    setSocket(newSocket)

    newSocket.emit('register', userId)

    newSocket.on('getOnlineUsers', (users) => {
      setOnlineUsers(users)
    })

    newSocket.on('receiveMessage', (message) => {
      console.log('Received message:', message)
    })

    return () => {
      newSocket.disconnect()
      setSocket(null)
    }
  }, [user])

  const sendMessage = (receiverId, content) => {
    const senderId = user?.id || user?._id
    
    console.log('sendMessage called:', { senderId, receiverId, content })
    
    if (!senderId) {
      console.error('Cannot send message: No senderId found')
      return
    }
    
    if (socket && content.trim()) {
      socket.emit('sendMessage', {
        senderId: senderId,
        receiverId,
        content: content.trim()
      })
      console.log('Message emitted to server')
    } else {
      console.log('Socket not connected or empty content')
    }
  }

  const sendTyping = (receiverId, isTyping) => {
    console.log('🟢 SocketContext sendTyping:', { receiverId, isTyping }) 
    const senderId = user?.id || user?._id
    if (socket && senderId) {
      socket.emit('typing', {
        senderId: senderId,
        receiverId,
        isTyping
      })
    }
  }

  return (
    <SocketContext.Provider value={{ socket, onlineUsers, sendMessage, sendTyping }}>
      {children}
    </SocketContext.Provider>
  )
}