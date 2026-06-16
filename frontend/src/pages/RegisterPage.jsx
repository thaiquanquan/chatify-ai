import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { Link, useNavigate } from 'react-router-dom'

const RegisterPage = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [terms, setTerms] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const { register } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!terms) {
      setError('Vui lòng đồng ý với Điều khoản dịch vụ')
      return
    }

    if (password.length < 6) {
      setError('Mật khẩu phải có ít nhất 6 ký tự')
      return
    }

    setLoading(true)

    try {
      await register(name, email, password)
      navigate('/chat')
    } catch (err) {
      setError(err.response?.data?.message || 'Đăng ký thất bại')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center p-4 overflow-y-auto bg-gradient-to-tr from-indigo-900 via-purple-800 to-pink-600 h-full w-full overflow-hidden select-none">
      
      {/* Background bubbles */}
      <div className="absolute w-72 h-72 bg-pink-500 rounded-full blur-[120px] top-0 left-0 opacity-40 animate-pulse z-0"></div>
      <div className="absolute w-96 h-96 bg-purple-600 rounded-full blur-[150px] bottom-0 right-0 opacity-40 z-0"></div>
      
      {/* Floating decorations */}
      <div className="hidden lg:block absolute top-1/4 right-16 xl:right-32 bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl text-white shadow-xl animate-bounce z-0" style={{ animationDuration: '5s' }}>
        <i className="fa-solid fa-wand-magic-sparkles text-pink-400 mr-2"></i> Join the future of chat! 🚀
      </div>
      <div className="hidden lg:block absolute bottom-1/4 left-16 xl:left-32 bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl text-white shadow-xl animate-bounce z-0" style={{ animationDuration: '7s' }}>
        <i className="fa-solid fa-user-plus text-purple-400 mr-2"></i> Free setup in 60 seconds.
      </div>

      {/* Register Card */}
      <div className="w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 md:p-10 shadow-2xl relative z-10 my-auto">
        
        {/* Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 shadow-lg shadow-purple-500/30 mb-3 transform hover:rotate-12 transition-transform duration-300">
            <i className="fa-solid fa-comments text-white text-2xl"></i>
          </div>
          <h1 className="text-2xl font-bold text-white tracking-wide">
            Create Account
          </h1>
          <p className="text-purple-200 text-xs mt-1 font-light">Get started with Chatify AI today</p>
        </div>

        {/* Error message */}
        {error && (
          <div className="mb-4 p-3 bg-red-500/20 border border-red-500/50 rounded-2xl text-red-200 text-sm text-center">
            {error}
          </div>
        )}

        {/* Form */}
        <form className="space-y-4" onSubmit={handleSubmit}>
          
          {/* Full Name */}
          <div>
            <label className="block text-white text-xs font-medium uppercase tracking-wider mb-1.5 ml-1 opacity-80" htmlFor="name">
              Full Name
            </label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-purple-200 group-focus-within:text-pink-400 transition-colors">
                <i className="fa-regular fa-user"></i>
              </div>
              <input 
                type="text" 
                id="name" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
                className="w-full pl-11 pr-4 py-3 bg-white/5 border border-white/10 rounded-2xl text-white placeholder-purple-300/50 outline-none transition-all duration-300 focus:bg-white/10 focus:border-pink-500/50 focus:ring-2 focus:ring-pink-500/20"
                required
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block text-white text-xs font-medium uppercase tracking-wider mb-1.5 ml-1 opacity-80" htmlFor="email">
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
                className="w-full pl-11 pr-4 py-3 bg-white/5 border border-white/10 rounded-2xl text-white placeholder-purple-300/50 outline-none transition-all duration-300 focus:bg-white/10 focus:border-pink-500/50 focus:ring-2 focus:ring-pink-500/20"
                required
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-white text-xs font-medium uppercase tracking-wider mb-1.5 ml-1 opacity-80" htmlFor="password">
              Password
            </label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-purple-200 group-focus-within:text-pink-400 transition-colors">
                <i className="fa-solid fa-lock"></i>
              </div>
              <input 
                type={showPassword ? 'text' : 'password'}
                id="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 6 characters"
                className="w-full pl-11 pr-12 py-3 bg-white/5 border border-white/10 rounded-2xl text-white placeholder-purple-300/50 outline-none transition-all duration-300 focus:bg-white/10 focus:border-pink-500/50 focus:ring-2 focus:ring-pink-500/20"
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

          {/* Terms */}
          <div className="flex items-start ml-1 pt-1">
            <input 
              type="checkbox" 
              id="terms" 
              checked={terms}
              onChange={(e) => setTerms(e.target.checked)}
              className="w-4 h-4 mt-0.5 rounded border-white/20 bg-white/5 text-pink-600 focus:ring-pink-500/30 transition cursor-pointer"
              required
            />
            <label htmlFor="terms" className="text-xs text-purple-100 ml-2 select-none cursor-pointer leading-normal">
              I agree to the <a href="#" className="text-pink-300 hover:underline">Terms of Service</a> and <a href="#" className="text-pink-300 hover:underline">Privacy Policy</a>
            </label>
          </div>

          {/* Submit Button */}
          <button 
            type="submit" 
            disabled={loading}
            className="w-full mt-4 py-3.5 px-4 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-semibold rounded-2xl shadow-lg shadow-pink-500/20 hover:shadow-xl hover:shadow-pink-500/30 transform hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 flex items-center justify-center space-x-2 group disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span>{loading ? 'Đang xử lý...' : 'Create Account'}</span>
            {!loading && <i className="fa-solid fa-user-plus text-sm group-hover:scale-110 transition-transform"></i>}
          </button>
        </form>

        {/* Footer */}
        <p className="text-center text-sm text-purple-200/80 mt-6">
          Already have an account? 
          <Link to="/login" className="text-pink-300 font-medium hover:text-pink-200 hover:underline transition ml-1">
            Sign In
          </Link>
        </p>

      </div>
    </div>
  )
}

export default RegisterPage