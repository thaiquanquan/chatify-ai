import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { Link, useNavigate } from 'react-router-dom'

const LoginPage = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [remember, setRemember] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      await login(email, password)
      navigate('/chat')
    } catch (err) {
      setError(err.response?.data?.message || 'Đăng nhập thất bại')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center p-4 overflow-y-auto bg-gradient-to-tr from-indigo-900 via-purple-800 to-pink-600 h-full w-full overflow-hidden select-none">
      
      {/* Blur background circles */}
      <div className="absolute w-72 h-72 bg-pink-500 rounded-full blur-[120px] top-0 left-0 opacity-40 animate-pulse z-0"></div>
      <div className="absolute w-96 h-96 bg-purple-600 rounded-full blur-[150px] bottom-0 right-0 opacity-40 z-0"></div>
      
      {/* Decorative messages - desktop only */}
      <div className="hidden lg:block absolute top-1/4 left-16 xl:left-32 bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl text-white shadow-xl animate-bounce z-0" style={{ animationDuration: '4s' }}>
        <i className="fa-solid fa-comment-dots text-pink-400 mr-2"></i> Chatify is amazing! ✨
      </div>
      <div className="hidden lg:block absolute bottom-1/4 right-16 xl:right-32 bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl text-white shadow-xl animate-bounce z-0" style={{ animationDuration: '6s' }}>
        <i className="fa-solid fa-robot text-purple-400 mr-2"></i> AI Assistant is online... 🤖
      </div>

      {/* Login Card */}
      <div className="w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 md:p-10 shadow-2xl relative z-10 my-auto">
        
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 shadow-lg shadow-purple-500/30 mb-4 transform hover:rotate-12 transition-transform duration-300">
            <i className="fa-solid fa-comments text-white text-3xl"></i>
          </div>
          <h1 className="text-3xl font-bold text-white tracking-wide">
            Chatify <span className="bg-gradient-to-r from-pink-400 to-purple-300 bg-clip-text text-transparent">AI</span>
          </h1>
          <p className="text-purple-200 text-sm mt-1 font-light">Connect smartly, chat seamlessly</p>
        </div>

        {/* Error message */}
        {error && (
          <div className="mb-4 p-3 bg-red-500/20 border border-red-500/50 rounded-2xl text-red-200 text-sm text-center">
            {error}
          </div>
        )}

        <form className="space-y-5" onSubmit={handleSubmit}>
          <div>
            <label className="block text-white text-xs font-medium uppercase tracking-wider mb-2 ml-1 opacity-80" htmlFor="email">
              Email Address
            </label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-purple-200 group-focus-within:text-pink-400 transition-colors">
                <i className="fa-regular fa-envelope"></i>
              </div>
              <input 
                type="email" 
                id="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full pl-11 pr-4 py-3.5 bg-white/5 border border-white/10 rounded-2xl text-white placeholder-purple-300/50 outline-none transition-all duration-300 focus:bg-white/10 focus:border-pink-500/50 focus:ring-2 focus:ring-pink-500/20"
                required
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-2 ml-1">
              <label className="block text-white text-xs font-medium uppercase tracking-wider opacity-80" htmlFor="password">
                Password
              </label>
              <a href="#" className="text-xs text-pink-300 hover:text-pink-200 hover:underline transition">
                Forgot?
              </a>
            </div>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-purple-200 group-focus-within:text-pink-400 transition-colors">
                <i className="fa-solid fa-lock"></i>
              </div>
              <input 
                type={showPassword ? 'text' : 'password'}
                id="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-11 pr-12 py-3.5 bg-white/5 border border-white/10 rounded-2xl text-white placeholder-purple-300/50 outline-none transition-all duration-300 focus:bg-white/10 focus:border-pink-500/50 focus:ring-2 focus:ring-pink-500/20"
                required
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-4 flex items-center text-purple-200/60 hover:text-white transition"
              >
                <i className={`fa-regular ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
              </button>
            </div>
          </div>

          <div className="flex items-center ml-1">
            <input 
              type="checkbox" 
              id="remember" 
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
              className="w-4 h-4 rounded border-white/20 bg-white/5 text-pink-600 focus:ring-pink-500/30 transition cursor-pointer"
            />
            <label htmlFor="remember" className="text-sm text-purple-100 ml-2 select-none cursor-pointer">
              Remember me
            </label>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full mt-2 py-3.5 px-4 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-semibold rounded-2xl shadow-lg shadow-pink-500/20 hover:shadow-xl hover:shadow-pink-500/30 transform hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 flex items-center justify-center space-x-2 group disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span>{loading ? 'Đang xử lý...' : 'Sign In'}</span>
            {!loading && <i className="fa-solid fa-arrow-right text-sm group-hover:translate-x-1 transition-transform"></i>}
          </button>
        </form>

        <p className="text-center text-sm text-purple-200/80 mt-8">
          Don't have an account? 
          <Link to="/register" className="text-pink-300 font-medium hover:text-pink-200 hover:underline transition ml-1">
            Sign up
          </Link>
        </p>

      </div>
    </div>
  )
}

export default LoginPage