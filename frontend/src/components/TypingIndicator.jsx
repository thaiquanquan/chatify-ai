const TypingIndicator = ({ isTyping, userName }) => {
  if (!isTyping) return null

  return (
    <div className="flex items-center space-x-2 text-purple-200/70 text-xs ml-10 animate-pulse">
      <div className="flex space-x-1 items-center bg-white/5 px-3 py-2 rounded-xl border border-white/5">
        <span 
          className="w-1.5 h-1.5 bg-pink-400 rounded-full animate-bounce" 
          style={{ animationDelay: '0.1s' }}
        ></span>
        <span 
          className="w-1.5 h-1.5 bg-pink-400 rounded-full animate-bounce" 
          style={{ animationDelay: '0.2s' }}
        ></span>
        <span 
          className="w-1.5 h-1.5 bg-pink-400 rounded-full animate-bounce" 
          style={{ animationDelay: '0.3s' }}
        ></span>
        <span className="ml-1 text-purple-200/60 font-light">
          {userName} is typing...
        </span>
      </div>
    </div>
  )
}

export default TypingIndicator