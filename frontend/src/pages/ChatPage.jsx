import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { useSocket } from '../context/SocketContext'
import { useNavigate } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
import ChatHeader from '../components/ChatHeader'
import MessageList from '../components/MessageList'
import MessageInput from '../components/MessageInput'
import TypingIndicator from '../components/TypingIndicator'
import AIChatModal from '../components/ai/AIChatModal'
import SummaryModal from '../components/ai/SummaryModal'
import axios from '../services/axiosConfig'

const ChatPage = () => {
  const { user, logout } = useAuth()
  const { socket, onlineUsers, sendMessage: sendSocketMessage, sendTyping } = useSocket()
  console.log(' Online users in ChatPage:', onlineUsers)
  const navigate = useNavigate()
  
  const [users, setUsers] = useState([])
  const [selectedUser, setSelectedUser] = useState(null)
  const [messages, setMessages] = useState([])
  const [isTyping, setIsTyping] = useState(false)
  const [loading, setLoading] = useState(true)
  const [showSidebar, setShowSidebar] = useState(true)

  // AI States
  const [showAIChat, setShowAIChat] = useState(false)
  const [suggestions, setSuggestions] = useState([])
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [showSummaryModal, setShowSummaryModal] = useState(false)
  const [summaryText, setSummaryText] = useState('')

  // Lấy danh sách users (trừ user hiện tại)
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axios.get('/users')
        const otherUsers = response.data.filter(u => u._id !== user?.id)
        
        const usersWithStatus = otherUsers.map(u => ({
          id: u._id,
          name: u.name,
          email: u.email,
          avatar: u.avatar,
          online: onlineUsers.includes(u._id),
          lastMessage: '',
          time: '',
          unread: 0
        }))
        
        setUsers(usersWithStatus)
      } catch (error) {
        console.error('Error fetching users:', error)
      } finally {
        setLoading(false)
      }
    }
    
    if (user) {
      fetchUsers()
    }
  }, [user, onlineUsers])

  // Lấy tin nhắn khi chọn user
  useEffect(() => {
    if (!selectedUser) return
    
    const fetchMessages = async () => {
      try {
        const response = await axios.get(`/messages/${selectedUser.id}`)
        setMessages(response.data)
      } catch (error) {
        console.error('Error fetching messages:', error)
      }
    }
    fetchMessages()
  }, [selectedUser])

  // Lắng nghe tin nhắn realtime từ Socket.IO
  useEffect(() => {
    if (!socket) return

    const handleReceiveMessage = (message) => {
      console.log('Received message:', message)
      
      const isRelatedToCurrentChat = selectedUser && (
        message.senderId === selectedUser.id || 
        message.receiverId === selectedUser.id
      )
      
      if (isRelatedToCurrentChat) {
        setMessages(prev => {
          const exists = prev.some(msg => msg._id === message._id)
          if (exists) return prev
          
          if (message.senderId === user?.id) {
            const hasTemp = prev.some(msg => msg.temp && msg.content === message.content)
            if (hasTemp) {
              return prev.map(msg => 
                msg.temp && msg.content === message.content ? message : msg
              )
            }
          }
          return [...prev, message]
        })
      }
      
      setUsers(prev => prev.map(u => 
        u.id === message.senderId 
          ? { 
              ...u, 
              lastMessage: message.content, 
              time: new Date(message.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              unread: selectedUser?.id === message.senderId ? u.unread : (u.unread || 0) + 1
            }
          : u
      ))
    }

    socket.on('receiveMessage', handleReceiveMessage)

    return () => {
      socket.off('receiveMessage', handleReceiveMessage)
    }
  }, [socket, selectedUser, user])

  // Gửi tin nhắn
  const handleSendMessage = async (content) => {
    if (!selectedUser || !content.trim()) return

    const tempId = `temp_${Date.now()}_${Math.random()}`
    
    const tempMessage = {
      _id: tempId,
      senderId: user?.id,
      receiverId: selectedUser.id,
      content: content.trim(),
      seen: false,
      createdAt: new Date().toISOString(),
      temp: true
    }

    setMessages(prev => [...prev, tempMessage])
    
    setUsers(prev => prev.map(u => 
      u.id === selectedUser.id 
        ? { 
            ...u, 
            lastMessage: content.trim(), 
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          }
        : u
    ))

    sendSocketMessage(selectedUser.id, content.trim())
    
    try {
      const response = await axios.post('/messages', {
        receiverId: selectedUser.id,
        content: content.trim()
      })
      
      setMessages(prev => prev.map(msg => 
        msg._id === tempId ? response.data : msg
      ))
    } catch (error) {
      console.error('Error sending message:', error)
      setMessages(prev => prev.filter(msg => msg._id !== tempId))
    }
  }

  const handleTyping = (isTypingNow) => {
    console.log('🟣 ChatPage handleTyping called:', isTypingNow) 
    if (!socket || !selectedUser) return
    sendTyping(selectedUser.id, isTypingNow)
  }

  // Lắng nghe typing event từ người khác
  useEffect(() => {
    if (!socket) return

    const handleTypingEvent = (data) => {
      console.log('🔥 Typing event received:', data) 
      if (selectedUser && data.senderId === selectedUser.id) {
        setIsTyping(data.isTyping)
        if (data.isTyping) {
          setTimeout(() => setIsTyping(false), 2000)
        }
      }
    }

    socket.on('typing', handleTypingEvent)

    return () => {
      socket.off('typing', handleTypingEvent)
    }
  }, [socket, selectedUser])

  // Tóm tắt đoạn chat
  const handleSummarize = async () => {
    if (messages.length === 0) {
      alert('Chưa có tin nhắn để tóm tắt')
      return
    }
    
    const chatHistory = messages.map(msg => ({
      senderName: msg.senderId === user?.id ? 'Bạn' : selectedUser?.name,
      content: msg.content
    }))
    
    try {
      const response = await axios.post('/ai/summarize', { messages: chatHistory })
      if (response.data.success) {
        setSummaryText(response.data.summary)
        setShowSummaryModal(true)
      }
    } catch (error) {
      console.error('Summarize error:', error)
      alert('Lỗi khi tóm tắt chat')
    }
  }

  // Gợi ý câu trả lời
  const getSuggestions = async () => {
    if (messages.length === 0) return
    
    const lastMessage = messages[messages.length - 1].content
    
    try {
      const response = await axios.post('/ai/suggest', { lastMessage })
      if (response.data.success) {
        setSuggestions(response.data.suggestions)
        setShowSuggestions(true)
        setTimeout(() => setShowSuggestions(false), 10000)
      }
    } catch (error) {
      console.error('Suggest error:', error)
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const handleBackClick = () => {
    setShowSidebar(!showSidebar)
  }

  if (loading) {
    return (
      <div className="h-screen w-full bg-gradient-to-tr from-indigo-900 via-purple-800 to-pink-600 flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    )
  }

  return (
    <div className="h-full w-full bg-gradient-to-tr from-indigo-900 via-purple-800 to-pink-600 overflow-hidden flex items-center justify-center md:p-4">
      
      <div className="w-full h-full md:max-w-7xl md:h-[90vh] bg-white/10 backdrop-blur-xl border border-white/20 md:rounded-3xl shadow-2xl flex overflow-hidden relative z-10">
        
        <Sidebar 
          conversations={users}
          selectedUser={selectedUser}
          onSelectUser={setSelectedUser}
          onLogout={handleLogout}
        />
        
        <main className="flex-1 flex flex-col h-full bg-white/5 backdrop-blur-sm">
          
          {selectedUser ? (
            <>
              <ChatHeader 
                selectedUser={selectedUser} 
                onBackClick={handleBackClick}
              />
              
              {/* AI Action Buttons */}
              <div className="flex space-x-2 px-4 py-2 border-b border-white/10 bg-white/5">
                <button
                  onClick={() => setShowAIChat(true)}
                  className="flex items-center space-x-2 px-3 py-1.5 bg-gradient-to-r from-pink-500 to-purple-600 rounded-xl text-white text-sm hover:shadow-lg transition"
                >
                  <i className="fa-solid fa-robot"></i>
                  <span>Chat với AI</span>
                </button>
                
                <button
                  onClick={handleSummarize}
                  className="flex items-center space-x-2 px-3 py-1.5 bg-white/10 border border-white/20 rounded-xl text-purple-200 text-sm hover:bg-white/20 transition"
                >
                  <i className="fa-solid fa-file-lines"></i>
                  <span>Tóm tắt</span>
                </button>
                
                <button
                  onClick={getSuggestions}
                  className="flex items-center space-x-2 px-3 py-1.5 bg-white/10 border border-white/20 rounded-xl text-purple-200 text-sm hover:bg-white/20 transition"
                >
                  <i className="fa-solid fa-lightbulb"></i>
                  <span>Gợi ý</span>
                </button>
              </div>
              
              {/* Suggestion Buttons */}
              {showSuggestions && suggestions.length > 0 && (
                <div className="flex space-x-2 px-4 py-2 border-b border-white/10 bg-white/5">
                  {suggestions.map((suggestion, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        handleSendMessage(suggestion)
                        setShowSuggestions(false)
                      }}
                      className="px-3 py-1.5 bg-pink-500/20 border border-pink-500/30 rounded-full text-pink-300 text-xs hover:bg-pink-500/30 transition"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              )}
              
              <MessageList 
                messages={messages}
                currentUserId={user?.id || user?._id}
                otherUserAvatar={selectedUser?.avatar}
              />
              
              <TypingIndicator 
                isTyping={isTyping}
                userName={selectedUser?.name}
              />
              
              <MessageInput 
                onSendMessage={handleSendMessage}
                onTyping={handleTyping}
              />
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center text-purple-200/60">
                <i className="fa-solid fa-comments text-5xl mb-4 opacity-50"></i>
                <p>Select a conversation to start chatting</p>
              </div>
            </div>
          )}
          
        </main>
      </div>
      
      <AIChatModal 
        isOpen={showAIChat} 
        onClose={() => setShowAIChat(false)} 
      />
      
      <SummaryModal 
        isOpen={showSummaryModal} 
        onClose={() => setShowSummaryModal(false)} 
        summaryText={summaryText}
      />
    </div>
  )
}

export default ChatPage