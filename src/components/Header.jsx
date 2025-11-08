import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext.jsx'

export default function Header() {
  const { user, logout, isAuthenticated, isAdmin } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }

  if (!isAuthenticated) {
    return null // Don't show header on login page
  }

  return (
    <div className="header">
      <div className="logo">
        <span className="logo-badge">CEM</span>
        <Link to="/"><span>Campus Event Management</span></Link>
      </div>
      <div className="row" style={{ gap: '16px', alignItems: 'center' }}>
        <Link to="/calendar">Calendar</Link>
        {user?.role === 'organizer' && <Link to="/organizer">My Events</Link>}
        {isAdmin && <Link to="/admin">Admin</Link>}
        <div className="row" style={{ gap: '8px', alignItems: 'center' }}>
          <span style={{ opacity: 0.8, fontSize: '0.9em' }}>
            {user?.name || user?.email} ({user?.role})
          </span>
          <button 
            className="ghost" 
            onClick={handleLogout}
            style={{ padding: '4px 12px', fontSize: '0.9em' }}
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  )
}
