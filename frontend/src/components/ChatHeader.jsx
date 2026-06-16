const ChatHeader = ({ selectedUser, onBackClick }) => {
  return (
    <header className="p-4 border-b border-white/10 flex items-center justify-between bg-black/5">
      <div className="flex items-center space-x-3">
        {/* Mobile back button */}
        <button 
          onClick={onBackClick}
          className="md:hidden text-white mr-1 hover:text-pink-400"
        >
          <i className="fa-solid fa-chevron-left text-lg"></i>
        </button>
        
        {/* Avatar */}
        <div className="relative">
          <img 
            src={selectedUser?.avatar || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80'} 
            alt={selectedUser?.name} 
            className="w-10 h-10 rounded-full border border-white/20 object-cover" 
          />
          <span className={`absolute bottom-0 right-0 w-2.5 h-2.5 border-2 border-purple-900 rounded-full ${selectedUser?.online ? 'bg-green-400' : 'bg-gray-500'}`}></span>
        </div>
        
        {/* Name & Status */}
        <div>
          <h2 className="text-sm font-bold text-white">{selectedUser?.name || 'Select a chat'}</h2>
          <span className="text-[11px] text-green-300 font-light flex items-center">
            {selectedUser?.online ? (
              <>
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 mr-1.5 animate-pulse"></span>
                Active Now
              </>
            ) : (
              <span className="text-purple-200/50">Offline</span>
            )}
          </span>
        </div>
      </div>
      
      {/* Action buttons */}
      <div className="flex items-center space-x-1.5">
        <button className="w-9 h-9 rounded-xl bg-white/5 hover:bg-white/10 text-white transition flex items-center justify-center border border-white/5">
          <i className="fa-solid fa-phone text-sm"></i>
        </button>
        <button className="w-9 h-9 rounded-xl bg-white/5 hover:bg-white/10 text-white transition flex items-center justify-center border border-white/5">
          <i className="fa-solid fa-video text-sm"></i>
        </button>
        <button className="w-9 h-9 rounded-xl bg-white/5 hover:bg-white/10 text-white transition flex items-center justify-center border border-white/5">
          <i className="fa-solid fa-circle-info text-sm"></i>
        </button>
      </div>
    </header>
  )
}

export default ChatHeader