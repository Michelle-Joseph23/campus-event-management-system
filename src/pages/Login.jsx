// Login page - follows ISP (Interface Segregation) - focused, single-purpose component
// Follows best practices: form validation, accessibility, error handling

import React, { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext.jsx'
import { getUsers, seedUsersIfEmpty } from '../utils/userStorage.js'

export default function Login() {
  const [mode, setMode] = useState('login') // 'login' | 'register' | 'select'
  const [form, setForm] = useState({ email: '', password: '', name: '', role: 'student' })
  const [selectedUserId, setSelectedUserId] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [users, setUsers] = useState([])
  const { login, register, isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  // Load users and seed if empty
  useEffect(() => {
    seedUsersIfEmpty()
    setUsers(getUsers())
  }, [])

  // Redirect if already logged in
  useEffect(() => {
    if (isAuthenticated) {
      const from = location.state?.from?.pathname || '/'
      navigate(from, { replace: true })
    }
  }, [isAuthenticated, navigate, location])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    if (mode === 'register') {
      // Registration
      if (!form.email || !form.password || !form.name) {
        setError('Please fill in all fields')
        setLoading(false)
        return
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(form.email)) {
        setError('Please enter a valid email address')
        setLoading(false)
        return
      }

      if (form.password.length < 6) {
        setError('Password must be at least 6 characters')
        setLoading(false)
        return
      }

      const result = await register(form.email, form.password, form.name, form.role)
      
      if (result.success) {
        const from = location.state?.from?.pathname || '/'
        navigate(from, { replace: true })
      } else {
        setError(result.error || 'Registration failed. Please try again.')
        setLoading(false)
      }
    } else if (mode === 'select') {
      // Quick login with selected user
      if (!selectedUserId) {
        setError('Please select a user')
        setLoading(false)
        return
      }

      const selectedUser = users.find(u => u.id === Number(selectedUserId))
      if (!selectedUser) {
        setError('Selected user not found')
        setLoading(false)
        return
      }

      // For demo: use stored password (in production, this would require password input)
      const result = await login(selectedUser.email, selectedUser.password)
      
      if (result.success) {
        const from = location.state?.from?.pathname || '/'
        navigate(from, { replace: true })
      } else {
        setError(result.error || 'Login failed. Please try again.')
        setLoading(false)
      }
    } else {
      // Regular login
      if (!form.email || !form.password) {
        setError('Please enter both email and password')
        setLoading(false)
        return
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(form.email)) {
        setError('Please enter a valid email address')
        setLoading(false)
        return
      }

      const result = await login(form.email, form.password)
      
      if (result.success) {
        const from = location.state?.from?.pathname || '/'
        navigate(from, { replace: true })
      } else {
        setError(result.error || 'Login failed. Please try again.')
        setLoading(false)
      }
    }
  }

  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      minHeight: '60vh',
      padding: '20px'
    }}>
      <div className="card" style={{ maxWidth: '450px', width: '100%' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '24px' }}>
          Campus Event Management
        </h2>

        {/* Mode Toggle */}
        <div className="row" style={{ marginBottom: '24px', gap: '8px', justifyContent: 'center' }}>
          <button
            type="button"
            className={mode === 'login' ? 'primary' : 'ghost'}
            onClick={() => { setMode('login'); setError(''); setForm({ email: '', password: '', name: '', role: 'student' }) }}
            style={{ padding: '8px 16px' }}
          >
            Login
          </button>
          <button
            type="button"
            className={mode === 'register' ? 'primary' : 'ghost'}
            onClick={() => { setMode('register'); setError(''); setForm({ email: '', password: '', name: '', role: 'student' }) }}
            style={{ padding: '8px 16px' }}
          >
            Register
          </button>
          <button
            type="button"
            className={mode === 'select' ? 'primary' : 'ghost'}
            onClick={() => { setMode('select'); setError(''); setSelectedUserId('') }}
            style={{ padding: '8px 16px' }}
          >
            Select User
          </button>
        </div>

        <form className="form" onSubmit={handleSubmit} aria-label={mode === 'register' ? 'register-form' : 'login-form'}>
          {mode === 'select' ? (
            <div>
              <label htmlFor="user-select">Choose Existing User</label>
              <select
                id="user-select"
                value={selectedUserId}
                onChange={(e) => setSelectedUserId(e.target.value)}
                disabled={loading}
                required
                style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid var(--border)' }}
              >
                <option value="">-- Select a user --</option>
                {users.map(user => (
                  <option key={user.id} value={user.id}>
                    {user.name} ({user.email}) - {user.role}
                  </option>
                ))}
              </select>
              <p style={{ fontSize: '0.85em', opacity: 0.7, marginTop: '8px' }}>
                Quick login: Select a user to login instantly (demo mode)
              </p>
            </div>
          ) : (
            <>
              {mode === 'register' && (
                <div>
                  <label htmlFor="name">Full Name</label>
                  <input
                    id="name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm(v => ({ ...v, name: e.target.value }))}
                    placeholder="Your full name"
                    autoComplete="name"
                    disabled={loading}
                    required
                  />
                </div>
              )}

              <div>
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm(v => ({ ...v, email: e.target.value }))}
                  placeholder="you@college.edu"
                  autoComplete="email"
                  aria-label="email-input"
                  disabled={loading}
                  required
                />
              </div>

              <div>
                <label htmlFor="password">Password</label>
                <input
                  id="password"
                  type="password"
                  value={form.password}
                  onChange={(e) => setForm(v => ({ ...v, password: e.target.value }))}
                  placeholder={mode === 'register' ? 'At least 6 characters' : 'Enter your password'}
                  autoComplete={mode === 'register' ? 'new-password' : 'current-password'}
                  aria-label="password-input"
                  disabled={loading}
                  required
                />
              </div>

              {mode === 'register' && (
                <div>
                  <label htmlFor="role">Role</label>
                  <select
                    id="role"
                    value={form.role}
                    onChange={(e) => setForm(v => ({ ...v, role: e.target.value }))}
                    disabled={loading}
                    style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid var(--border)' }}
                  >
                    <option value="student">Student</option>
                    <option value="organizer">Organizer</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>
              )}
            </>
          )}

          {error && (
            <div 
              style={{ color: 'var(--danger)', marginTop: '8px' }} 
              role="alert"
              aria-live="polite"
            >
              {error}
            </div>
          )}

          <button 
            className="primary" 
            type="submit" 
            disabled={loading}
            style={{ width: '100%', marginTop: '16px' }}
          >
            {loading 
              ? (mode === 'register' ? 'Registering...' : 'Signing in...') 
              : (mode === 'register' ? 'Register' : mode === 'select' ? 'Login as Selected User' : 'Sign In')
            }
          </button>
        </form>

        {mode === 'login' && users.length > 0 && (
          <div style={{ 
            marginTop: '24px', 
            padding: '16px', 
            background: 'var(--bg-2)', 
            borderRadius: '8px',
            fontSize: '0.9em',
            opacity: 0.8
          }}>
            <strong>Quick Access:</strong>
            <p style={{ marginTop: '8px', marginBottom: '8px' }}>
              Use "Select User" tab above to quickly login with existing accounts
            </p>
            <strong>Or use these credentials:</strong>
            <ul style={{ marginTop: '8px', paddingLeft: '20px' }}>
              {users.slice(0, 3).map(user => (
                <li key={user.id}>{user.email} / {user.password}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  )
}

