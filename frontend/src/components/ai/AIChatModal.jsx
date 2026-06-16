// components/ai/AIChatModal.jsx
import { useState, useEffect, useRef } from 'react'
import axios from '../../services/axiosConfig'

const AIChatModal = ({ isOpen, onClose, onSendMessage }) => {
  const [localInput, setLocalInput] = useState('')
  const [localMessages, setLocalMessages] = useState([])
  const [localLoading, setLocalLoading] = useState(false)
  const inputRef = useRef(null)

  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 100)
    }
  }, [isOpen])

  const handleAIChat = async (userMessage, currentMessages) => {
    try {
      const response = await axios.post('/ai/chat', {
        message: userMessage,
        history: currentMessages.map(msg => ({
          sender: msg.role === 'user' ? 'user' : 'assistant',
          content: msg.content
        }))
      })
      return response.data.success ? response.data.reply : null
    } catch (error) {
      console.error('AI Chat error:', error)
      return null
    }
  }

  const handleSend = async () => {
    if (!localInput.trim()) return
    
    const userMessage = localInput.trim()
    setLocalMessages(prev => [...prev, { role: 'user', content: userMessage }])
    setLocalInput('')
    setLocalLoading(true)
    
    const reply = await handleAIChat(userMessage, [...localMessages, { role: 'user', content: userMessage }])
    
    setLocalMessages(prev => [...prev, { 
      role: 'assistant', 
      content: reply || 'Xin lỗi, có lỗi xảy ra. Vui lòng thử lại sau.' 
    }])
    
    setLocalLoading(false)
    setTimeout(() => inputRef.current?.focus(), 100)
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  if (!isOpen) return null
  
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-gradient-to-tr from-indigo-900 via-purple-800 to-pink-600 rounded-3xl w-full max-w-md h-[500px] flex flex-col overflow-hidden border border-white/20 shadow-2xl">
        
        <div className="p-4 border-b border-white/20 flex justify-between items-center bg-white/5">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 flex items-center justify-center">
              <i className="fa-solid fa-robot text-white text-sm"></i>
            </div>
            <h3 className="text-white font-semibold">Chatify AI Assistant</h3>
          </div>
          <button onClick={onClose} className="text-purple-200 hover:text-white">
            <i className="fa-solid fa-times text-xl"></i>
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {localMessages.length === 0 && (
            <div className="text-center text-purple-200/60 py-10">
              <i className="fa-solid fa-robot text-4xl mb-3 opacity-50"></i>
              <p>Ask me anything!</p>
            </div>
          )}
          {localMessages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] px-4 py-2 rounded-2xl ${msg.role === 'user' 
                ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-br-sm' 
                : 'bg-white/10 text-white rounded-bl-sm'}`}>
                <p className="text-sm whitespace-pre-wrap break-words">{msg.content}</p>
              </div>
            </div>
          ))}
          {localLoading && (
            <div className="flex justify-start">
              <div className="bg-white/10 text-white px-4 py-2 rounded-2xl rounded-bl-sm">
                <div className="flex space-x-1">
                  <span className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"></span>
                  <span className="w-2 h-2 bg-purple-400 rounded-full animate-bounce delay-100"></span>
                  <span className="w-2 h-2 bg-purple-400 rounded-full animate-bounce delay-200"></span>
                </div>
              </div>
            </div>
          )}
        </div>
        
        <div className="p-4 border-t border-white/20 bg-white/5">
          <div className="flex space-x-2">
            <input
              ref={inputRef}
              type="text"
              value={localInput}
              onChange={(e) => setLocalInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message..."
              className="flex-1 px-4 py-2 bg-white/10 border border-white/20 rounded-xl text-white placeholder-purple-300/50 outline-none focus:border-pink-500/50"
            />
            <button
              onClick={handleSend}
              disabled={localLoading}
              className="px-4 py-2 bg-gradient-to-r from-pink-500 to-purple-600 rounded-xl text-white hover:shadow-lg transition disabled:opacity-50"
            >
              <i className="fa-solid fa-paper-plane"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AIChatModal