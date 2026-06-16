import { useState } from 'react'

const MessageInput = ({ onSendMessage, onTyping }) => {
  const [message, setMessage] = useState('')
  const [typingTimeout, setTypingTimeout] = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (message.trim() === '') return
    
    onSendMessage(message.trim())
    setMessage('')
  }

  const handleTyping = (e) => {
     console.log('🔴 TYPING DETECTED, calling onTyping(true)')  
    setMessage(e.target.value)
    
    // Gửi typing event (debounce)
    if (typingTimeout) clearTimeout(typingTimeout)
    
    onTyping(true)
    
    const timeout = setTimeout(() => {
      console.log('🔴 TYPING STOPPED, calling onTyping(false)')
      onTyping(false)
    }, 1000)
    
    setTypingTimeout(timeout)
  }

  return (
    <footer className="p-4 border-t border-white/10 bg-black/5 relative">
      <form onSubmit={handleSubmit} className="flex items-center space-x-2.5">
        
        {/* Attachment buttons */}
        <div className="flex items-center space-x-1">
          <button 
            type="button" 
            className="w-9 h-9 rounded-xl hover:bg-white/10 text-purple-200 transition flex items-center justify-center"
          >
            <i className="fa-solid fa-circle-plus text-base"></i>
          </button>
          <button 
            type="button" 
            className="w-9 h-9 rounded-xl hover:bg-white/10 text-purple-200 transition flex items-center justify-center"
          >
            <i className="fa-regular fa-image text-base"></i>
          </button>
        </div>

        {/* Text input */}
        <div className="relative flex-1">
          <input 
            type="text" 
            value={message}
            onChange={handleTyping}
            placeholder="Type a smart message..." 
            className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-4 pr-12 text-sm text-white placeholder-purple-200/40 outline-none focus:bg-white/10 focus:border-pink-500/40 focus:ring-2 focus:ring-pink-500/10 transition-all duration-200"
          />
          <button 
            type="button" 
            className="absolute right-4 top-3 text-purple-200/50 hover:text-pink-400 transition"
          >
            <i className="fa-regular fa-face-smile text-lg"></i>
          </button>
        </div>

        {/* Send button */}
        <button 
          type="submit" 
          className="w-11 h-11 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white shadow-md shadow-pink-500/20 transform hover:scale-105 active:scale-100 rounded-2xl flex items-center justify-center transition-all duration-150 flex-shrink-0"
        >
          <i className="fa-solid fa-paper-plane text-sm ml-0.5"></i>
        </button>
      </form>
    </footer>
  )
}

export default MessageInput