import React, { useEffect, useState } from 'react'
import AuthPage from './pages/AuthPage'
import Dashboard from './pages/Dashboard'
import Gallery from './pages/Gallery'
import { authService } from './services/api'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [currentUser, setCurrentUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [currentView, setCurrentView] = useState('dashboard')

  useEffect(() => {
    // Check if user is already authenticated
    const user = authService.getCurrentUser()
    if (user) {
      setCurrentUser(user)
      setIsAuthenticated(true)
    }
    setLoading(false)
  }, [])

  const handleLoginSuccess = (user) => {
    const username = typeof user === 'string' ? user : user?.username || user
    setCurrentUser(username)
    setIsAuthenticated(true)
  }

  const handleLogout = () => {
    setCurrentUser(null)
    setIsAuthenticated(false)
    setCurrentView('dashboard')
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-slate-300 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <>
      {isAuthenticated ? (
        currentView === 'dashboard' ? (
          <Dashboard
            username={currentUser}
            onLogout={handleLogout}
            onNavigateToGallery={() => setCurrentView('gallery')}
          />
        ) : (
          <Gallery
            username={currentUser}
            onLogout={handleLogout}
            onNavigateBack={() => setCurrentView('dashboard')}
          />
        )
      ) : (
        <AuthPage onLoginSuccess={(u) => { handleLoginSuccess(u); setCurrentView('dashboard') }} />
      )}
    </>
  )
}

export default App
