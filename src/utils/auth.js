// Authentication service - follows SRP (Single Responsibility) and DIP (Dependency Inversion)
// This abstraction allows swapping implementations (localStorage, API, etc.) without changing consumers

import { getUserByEmail, addUser, seedUsersIfEmpty } from './userStorage.js'

const AUTH_KEY = 'cem_auth_v1'

// Seed users on first load
seedUsersIfEmpty()

export const AuthService = {
  // Register new user
  register(email, password, name, role = 'student') {
    // Validation
    if (!email || !password || !name) {
      return { success: false, error: 'All fields are required' }
    }

    if (password.length < 6) {
      return { success: false, error: 'Password must be at least 6 characters' }
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return { success: false, error: 'Invalid email format' }
    }

    // Add user to storage
    const result = addUser({ email, password, name, role })
    
    if (result.success) {
      // Auto-login after registration
      return this.login(email, password)
    }
    
    return result
  },

  // Login with credentials
  login(email, password) {
    // Get user from storage
    const user = getUserByEmail(email)
    
    if (!user) {
      return { success: false, error: 'Invalid email or password' }
    }

    if (user.password !== password) {
      return { success: false, error: 'Invalid email or password' }
    }

    // Store auth session
    const session = {
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role
      },
      loggedInAt: Date.now()
    }

    window.localStorage.setItem(AUTH_KEY, JSON.stringify(session))
    return { success: true, user: session.user }
  },

  // Logout
  logout() {
    window.localStorage.removeItem(AUTH_KEY)
  },

  // Get current session
  getSession() {
    const raw = window.localStorage.getItem(AUTH_KEY)
    if (!raw) return null
    
    try {
      const session = JSON.parse(raw)
      // Optional: Check if session expired (e.g., 24 hours)
      const EXPIRY = 24 * 60 * 60 * 1000 // 24 hours
      if (Date.now() - session.loggedInAt > EXPIRY) {
        this.logout()
        return null
      }
      return session
    } catch {
      return null
    }
  },

  // Check if user is authenticated
  isAuthenticated() {
    return this.getSession() !== null
  },

  // Get current user
  getCurrentUser() {
    const session = this.getSession()
    return session ? session.user : null
  },

  // Check if user has specific role
  hasRole(role) {
    const user = this.getCurrentUser()
    return user && user.role === role
  },

  // Check if user is admin
  isAdmin() {
    return this.hasRole('admin')
  }
}

