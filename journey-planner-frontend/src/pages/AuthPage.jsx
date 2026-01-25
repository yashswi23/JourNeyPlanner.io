import React, { useState } from 'react'
import { Plane } from 'lucide-react'
import AuthForm from '../components/AuthForm'

export default function AuthPage({ onLoginSuccess }) {
  const [isLogin, setIsLogin] = useState(true)

  return (
    <div className="page-container flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-blue-100 rounded-full">
              <Plane className="w-8 h-8 text-blue-600" strokeWidth={2} />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Journey Planner</h1>
          <p className="text-slate-600">Plan your travels with ease</p>
        </div>

        {/* Auth Card */}
        <div className="card p-8">
          <h2 className="text-xl font-bold text-slate-900 mb-6 text-center">
            {isLogin ? 'Welcome Back' : 'Create Account'}
          </h2>

          <AuthForm isLogin={isLogin} onSuccess={onLoginSuccess} />

          {/* Toggle */}
          <div className="mt-6 text-center">
            <p className="text-sm text-slate-600">
              {isLogin ? "Don't have an account? " : 'Already have an account? '}
              <button
                onClick={() => setIsLogin(!isLogin)}
                className="font-semibold text-blue-600 hover:text-blue-700 transition-colors duration-200"
              >
                {isLogin ? 'Sign up' : 'Sign in'}
              </button>
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center">
          <p className="text-xs text-slate-500">
            Your journeys are safely stored in our database
          </p>
        </div>
      </div>
    </div>
  )
}
