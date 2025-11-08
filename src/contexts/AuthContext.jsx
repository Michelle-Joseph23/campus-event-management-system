// AuthContext - follows OCP (Open/Closed) - open for extension, closed for modification
// Provides authentication state to entire app without tight coupling

import React, { createContext, useContext, useState, useEffect } from 'react'
import { AuthService } from '../utils/auth.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check for existing session on mount
    const session = AuthService.getSession()
    if (session) {
      setUser(session.user)
    }
    setLoading(false)
  }, [])

  const login = async (email, password) => {
    const result = AuthService.login(email, password)
    if (result.success) {
      setUser(result.user)
      return { success: true }
    }
    return { success: false, error: result.error }
  }

  const register = async (email, password, name, role) => {
    const result = AuthService.register(email, password, name, role)
    if (result.success) {
      setUser(result.user)
      return { success: true }
    }
    return { success: false, error: result.error }
  }

  const logout = () => {
    AuthService.logout()
    setUser(null)
  }

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    isAuthenticated: !!user,
    isAdmin: user?.role === 'admin'
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}

