const MessageBubble = ({ message, isOwnMessage, senderAvatar }) => {
  return (
    <div className={`flex items-end space-x-2.5 max-w-[85%] md:max-w-[70%] ${isOwnMessage ? 'ml-auto justify-end' : ''}`}>
      
      {/* Avatar (chỉ hiển thị nếu không phải tin nhắn của mình) */}
      {!isOwnMessage && (
        <img 
          src={senderAvatar || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80'} 
          alt="Avatar" 
          className="w-7 h-7 rounded-full object-cover border border-white/20 mb-1 flex-shrink-0" 
        />
      )}
      
      {/* Nội dung tin nhắn */}
      <div className={isOwnMessage ? 'text-right' : ''}>
        <div className={`text-sm px-4 py-3 rounded-2xl shadow-md leading-relaxed ${
          isOwnMessage 
            ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-br-sm' 
            : 'bg-white text-slate-800 rounded-bl-sm'
        }`}>
          {message.content}
        </div>
        <span className="text-[10px] text-purple-200/50 block mt-1 ml-1">
          {message.time || new Date(message.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </span>
      </div>
      
      {/* Avatar cho tin nhắn của mình (bên phải) */}
      {isOwnMessage && (
        <img 
          src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80" 
          alt="Me" 
          className="w-7 h-7 rounded-full object-cover border border-white/20 mb-1 flex-shrink-0" 
        />
      )}
    </div>
  )
}

export default MessageBubble