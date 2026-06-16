import { useEffect, useRef } from 'react'
import MessageBubble from './MessageBubble'

const MessageList = ({ messages, currentUserId, otherUserAvatar }) => {
  const messagesEndRef = useRef(null)

  // Tự động scroll xuống tin nhắn mới nhất
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  // Nhóm tin nhắn theo ngày (hiển thị header "Today", "Yesterday"...)
  const groupMessagesByDay = (msgs) => {
    const groups = {}
    msgs.forEach(msg => {
      const date = new Date(msg.createdAt).toLocaleDateString()
      if (!groups[date]) groups[date] = []
      groups[date].push(msg)
    })
    return groups
  }

  const groupedMessages = groupMessagesByDay(messages)

  const getDayLabel = (dateStr) => {
    const today = new Date().toLocaleDateString()
    const yesterday = new Date(Date.now() - 86400000).toLocaleDateString()
    if (dateStr === today) return 'Today'
    if (dateStr === yesterday) return 'Yesterday'
    return dateStr
  }

  return (
    <div className="flex-1 overflow-y-auto custom-scrollbar p-5 space-y-6">
      {Object.entries(groupedMessages).map(([date, msgs]) => (
        <div key={date} className="space-y-4">
          {/* Date Divider */}
          <div className="flex items-center justify-center">
            <span className="text-[11px] font-medium tracking-wide bg-white/5 border border-white/10 rounded-full px-3 py-1 text-purple-200/60 uppercase">
              {getDayLabel(date)}
            </span>
          </div>

          {/* Messages for this day */}
          {msgs.map((msg) => {
  console.log('=== DEBUG MESSAGE ===')
  console.log('Content:', msg.content)
  console.log('senderId:', msg.senderId)
  console.log('currentUserId:', currentUserId)
  console.log('Type of senderId:', typeof msg.senderId)
  console.log('Type of currentUserId:', typeof currentUserId)
  console.log('String(senderId):', String(msg.senderId))
  console.log('String(currentUserId):', String(currentUserId))
  console.log('isOwn:', String(msg.senderId) === String(currentUserId))
  console.log('=====================')
  
  return (
    <MessageBubble
      key={msg._id}
      message={msg}
      isOwnMessage={String(msg.senderId) === String(currentUserId)}
      senderAvatar={otherUserAvatar}
    />
  )
})}
        </div>
      ))}
      
      {/* Typing indicator sẽ được thêm sau */}
      
      {/* Auto-scroll anchor */}
      <div ref={messagesEndRef} />
    </div>
  )
}

export default MessageList