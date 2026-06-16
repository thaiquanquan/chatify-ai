// components/ai/SummaryModal.jsx
const SummaryModal = ({ isOpen, onClose, summaryText }) => {
  if (!isOpen) return null
  
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-gradient-to-tr from-indigo-900 via-purple-800 to-pink-600 rounded-3xl w-full max-w-lg max-h-[70vh] flex flex-col overflow-hidden border border-white/20 shadow-2xl">
        
        <div className="p-4 border-b border-white/20 flex justify-between items-center bg-white/5">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 flex items-center justify-center">
              <i className="fa-solid fa-file-lines text-white text-sm"></i>
            </div>
            <h3 className="text-white font-semibold">Tóm tắt cuộc trò chuyện</h3>
          </div>
          <button onClick={onClose} className="text-purple-200 hover:text-white">
            <i className="fa-solid fa-times text-xl"></i>
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4">
          <div className="bg-white/10 rounded-xl p-4 border border-white/20">
            <div className="text-white whitespace-pre-wrap leading-relaxed text-sm">
              {summaryText.split('\n').map((line, i) => (
                <p key={i} className="mb-2">{line}</p>
              ))}
            </div>
          </div>
        </div>
        
        <div className="p-4 border-t border-white/20 bg-white/5 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gradient-to-r from-pink-500 to-purple-600 rounded-xl text-white hover:shadow-lg transition"
          >
            Đóng
          </button>
        </div>
      </div>
    </div>
  )
}

export default SummaryModal