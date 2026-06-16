import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { SocketProvider } from './context/SocketContext'  // ← THÊM
import App from './App'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <SocketProvider>        {/* ← THÊM */}
          <App />
        </SocketProvider>       {/* ← THÊM */}
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
)