import React from 'react'
import { LogOut, MapPin, Compass, Image, LayoutDashboard } from 'lucide-react'
import { authService } from '../services/api'

export default function Navbar({ onLogout, username, currentView = 'dashboard', onNavigateToGallery, onNavigateBack }) {
  const handleLogout = () => {
    authService.logout()
    onLogout()
  }

  return (
    <nav className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <Compass className="w-7 h-7 text-blue-600" strokeWidth={2.5} />
            <span className="text-xl font-bold text-slate-900">Journey Planner</span>
          </div>
          
          {username && (
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 px-4 py-2 bg-blue-50 rounded-lg">
                <MapPin className="w-4 h-4 text-blue-600" />
                <span className="text-sm font-medium text-slate-700">{username}</span>
              </div>
              {currentView === 'dashboard' ? (
                <button
                  onClick={onNavigateToGallery}
                  className="flex items-center gap-2 px-4 py-2 text-slate-700 hover:bg-slate-100 rounded-lg transition-colors duration-200"
                >
                  <Image className="w-4 h-4" />
                  <span className="text-sm font-medium">Gallery</span>
                </button>
              ) : (
                <button
                  onClick={onNavigateBack}
                  className="flex items-center gap-2 px-4 py-2 text-slate-700 hover:bg-slate-100 rounded-lg transition-colors duration-200"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  <span className="text-sm font-medium">Dashboard</span>
                </button>
              )}
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 text-slate-700 hover:bg-slate-100 rounded-lg transition-colors duration-200"
              >
                <LogOut className="w-4 h-4" />
                <span className="text-sm font-medium">Logout</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}
