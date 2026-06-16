import { createContext, useState, useContext, useEffect } from 'react'
import axios from '../services/axiosConfig'

const AuthContext = createContext()

export const useAuth = () => useContext(AuthContext)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [token, setToken] = useState(localStorage.getItem('token'))

  useEffect(() => {
    if (token) {
      fetchUser()
    } else {
      setLoading(false)
    }
  }, [token])

  const fetchUser = async () => {
    try {
      const response = await axios.get('/auth/me')
      const userData = response.data
      setUser({
        id: userData.id || userData._id,
        ...userData
      })
    } catch (error) {
      console.error('Fetch user error:', error)
      localStorage.removeItem('token')
      setToken(null)
    } finally {
      setLoading(false)
    }
  }

  const login = async (email, password) => {
    const response = await axios.post('/auth/login', { email, password })
    const { token, user: userData } = response.data
    localStorage.setItem('token', token)
    setToken(token)
    setUser({
      id: userData.id || userData._id,
      ...userData
    })
    return response.data
  }

  const register = async (name, email, password) => {
    const response = await axios.post('/auth/register', { name, email, password })
    const { token, user: userData } = response.data
    localStorage.setItem('token', token)
    setToken(token)
    setUser({
      id: userData.id || userData._id,
      ...userData
    })
    return response.data
  }

  const logout = () => {
    localStorage.removeItem('token')
    setToken(null)
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}