import { useState } from 'react'
import { useAuth } from '../context/AuthContext'

const Sidebar = ({ conversations, selectedUser, onSelectUser, onLogout }) => {
  const [searchTerm, setSearchTerm] = useState('')
  const { user } = useAuth()

  const filteredConversations = conversations.filter(conv =>
    conv.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <aside className="hidden md:flex flex-col w-[300px] border-r border-white/10 bg-white/5 flex-shrink-0 h-full">
      {/* Header */}
      <div className="p-5 flex items-center justify-between border-b border-white/10">
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 flex items-center justify-center shadow-md">
            <i className="fa-solid fa-comments text-white text-lg"></i>
          </div>
          <span className="text-xl font-bold text-white tracking-wide">Chatify <span className="text-pink-400">AI</span></span>
        </div>
        
        {/* Current User Avatar */}
        <div className="relative group cursor-pointer">
          <img 
            src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80'} 
            alt="My Profile" 
            className="w-9 h-9 rounded-full border border-white/40 object-cover" 
          />
          <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-400 border-2 border-indigo-900 rounded-full"></span>
        </div>
      </div>

      {/* Search */}
      <div className="px-4 pt-4 pb-2">
        <div className="relative">
          <i className="fa-solid fa-magnifying-glass absolute left-4 top-3.5 text-purple-200/50 text-sm"></i>
          <input 
            type="text" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search conversations..." 
            className="w-full bg-white/5 border border-white/10 rounded-2xl py-2.5 pl-11 pr-4 text-sm text-white placeholder-purple-200/40 outline-none focus:bg-white/10 focus:border-pink-500/30 transition-all duration-200"
          />
        </div>
      </div>

      {/* Conversation List */}
      <div className="flex-1 overflow-y-auto custom-scrollbar px-2 space-y-1 py-2">
        {filteredConversations.map((conv) => (
          <div 
            key={conv.id}
            onClick={() => onSelectUser(conv)}
            className={`flex items-center justify-between p-3 rounded-2xl cursor-pointer transition-all ${
              selectedUser?.id === conv.id 
                ? 'bg-white/10 border border-white/10' 
                : 'hover:bg-white/5'
            }`}
          >
            <div className="flex items-center space-x-3 overflow-hidden">
              <div className="relative flex-shrink-0">
                <img 
                  src={conv.avatar || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80'} 
                  alt={conv.name} 
                  className="w-11 h-11 rounded-full border border-white/20 object-cover" 
                />
                <span className={`absolute bottom-0 right-0 w-3 h-3 border-2 border-purple-800 rounded-full ${
                  conv.online ? 'bg-green-400' : 'bg-gray-500'
                }`}></span>
              </div>
              <div className="overflow-hidden">
                <h3 className="text-sm font-semibold text-white truncate">{conv.name}</h3>
                <p className="text-xs text-purple-200/60 truncate">{conv.lastMessage || 'Say hello!'}</p>
              </div>
            </div>
            <div className="text-right flex-shrink-0">
              <span className="text-[10px] text-purple-200/60 block mb-1">{conv.time || ''}</span>
              {conv.unread > 0 && (
                <span className="inline-flex items-center justify-center w-4 h-4 text-[10px] font-bold bg-pink-500 text-white rounded-full">
                  {conv.unread}
                </span>
              )}
            </div>
          </div>
        ))}
        
        {filteredConversations.length === 0 && (
          <div className="text-center text-purple-200/50 text-sm py-10">
            No conversations found
          </div>
        )}
      </div>

      {/* Logout Button */}
      <div className="p-4 border-t border-white/10 bg-black/10">
        <button 
          onClick={onLogout}
          className="w-full flex items-center justify-center space-x-2 py-2.5 bg-white/5 hover:bg-red-500/20 border border-white/10 hover:border-red-500/40 text-purple-200 hover:text-red-200 font-medium text-sm rounded-xl transition-all duration-200"
        >
          <i className="fa-solid fa-right-from-bracket"></i>
          <span>Log Out</span>
        </button>
      </div>
    </aside>
  )
}

export default Sidebar