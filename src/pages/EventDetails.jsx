import React, { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext.jsx'
import { getEventById, getParticipants, getFeedback } from '../utils/storage.js'
import { parseISO, isBefore, differenceInDays } from 'date-fns'

export default function EventDetails() {
  const { id } = useParams()
  const { user } = useAuth()
  const ev = getEventById(id)

  if (!ev) return <div className="card">Event not found.</div>

  const isOrganizer = user && (ev.organizerEmail === user.email || ev.organizer === user.name)
  const isAdmin = user?.role === 'admin'
  const canManage = isOrganizer || isAdmin

  const participants = getParticipants(ev.id)
  const feedback = getFeedback(ev.id)
  const [copied, setCopied] = useState(false)

  const eventDate = parseISO(ev.date)
  const today = new Date()
  const isFull = ev.registered >= ev.capacity
  const isPast = isBefore(eventDate, today)
  const daysUntil = differenceInDays(eventDate, today)
  const capacityPercent = Math.min(100, (ev.registered / ev.capacity) * 100)

  const copyEventLink = () => {
    const url = `${window.location.origin}/events/${ev.id}`
    navigator.clipboard.writeText(url)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div>
      <div className="card">
        <div className="row" style={{ justifyContent: 'space-between', alignItems: 'start', marginBottom: '8px' }}>
          <h2 style={{ margin: 0 }}>{ev.title}</h2>
          <button 
            className="ghost" 
            onClick={copyEventLink}
            style={{ fontSize: '0.85em', padding: '4px 8px' }}
            title="Copy event link"
          >
            {copied ? '✓ Copied!' : '🔗 Share'}
          </button>
        </div>
        
        {/* Event Status & Countdown */}
        {!isPast && (
          <div style={{ marginBottom: '12px' }}>
            {daysUntil === 0 && (
              <span className="badge" style={{ backgroundColor: '#28a745', color: 'white', marginRight: '8px' }}>
                🎉 Happening Today!
              </span>
            )}
            {daysUntil === 1 && (
              <span className="badge" style={{ backgroundColor: '#ffc107', color: 'white', marginRight: '8px' }}>
                ⏰ Tomorrow
              </span>
            )}
            {daysUntil > 1 && daysUntil <= 7 && (
              <span className="badge" style={{ backgroundColor: '#17a2b8', color: 'white', marginRight: '8px' }}>
                📅 {daysUntil} days until event
              </span>
            )}
            {isFull && (
              <span className="badge" style={{ backgroundColor: '#dc3545', color: 'white' }}>
                ⚠️ Event Full
              </span>
            )}
          </div>
        )}

        {isPast && (
          <span className="badge" style={{ backgroundColor: '#666', color: 'white', marginBottom: '12px', display: 'inline-block' }}>
            Past Event
          </span>
        )}
        <div className="row" style={{marginBottom: 8}}>
          <span className="badge">📅 {ev.date} • {ev.time}</span>
          <span className="badge">📍 {ev.location}</span>
        </div>
        <p style={{opacity: .9}}>{ev.description}</p>
        <div className="row" style={{marginTop: 8}}>
          <span className="badge">Organizer: {ev.organizer}</span>
          <span className="badge">Reg: {ev.registered}/{ev.capacity}</span>
        </div>

        {/* Capacity Progress Bar */}
        <div style={{ marginTop: '12px', marginBottom: '8px' }}>
          <div className="row" style={{ justifyContent: 'space-between', marginBottom: 4 }}>
            <span style={{ fontSize: '0.9em', opacity: 0.8 }}>Registration Progress</span>
            <span style={{ fontSize: '0.9em', fontWeight: 'bold' }}>
              {Math.round(capacityPercent)}% filled
            </span>
          </div>
          <div style={{
            width: '100%',
            height: '12px',
            backgroundColor: 'var(--bg-2)',
            borderRadius: '6px',
            overflow: 'hidden'
          }}>
            <div style={{
              width: `${capacityPercent}%`,
              height: '100%',
              backgroundColor: isFull ? '#dc3545' : capacityPercent > 80 ? '#ffc107' : '#28a745',
              transition: 'width 0.3s ease'
            }} />
          </div>
        </div>
        
        {/* Role-based actions */}
        <div className="row" style={{marginTop: 12, gap: 8, flexWrap: 'wrap'}}>
          {user?.role === 'student' && (
            <React.Fragment>
              <Link to={`/events/${ev.id}/register`}>
                <button className="primary">Register</button>
              </Link>
              <Link to={`/events/${ev.id}/feedback`}>
                <button className="ghost">Leave Feedback</button>
              </Link>
            </React.Fragment>
          )}
          
          {canManage && (
            <React.Fragment>
              <Link to={`/events/${ev.id}/checkin`}>
                <button className="primary">QR Check-in</button>
              </Link>
              {isOrganizer && (
                <Link to="/organizer">
                  <button className="ghost">My Events Dashboard</button>
                </Link>
              )}
            </React.Fragment>
          )}

          {(user?.role === 'admin' || user?.role === 'organizer') && (
            <Link to={`/events/${ev.id}/feedback`}>
              <button className="ghost">View Feedback</button>
            </Link>
          )}
        </div>
      </div>

      {/* Organizer/Admin View - Show participants and feedback */}
      {canManage && (
        <div className="grid" style={{ marginTop: '20px' }}>
          <div className="card">
            <h3>Participants ({participants.length})</h3>
            {participants.length > 0 ? (
              <ul>
                {participants.map((p, i) => (
                  <li key={i}>{p.name} – {p.email}</li>
                ))}
              </ul>
            ) : (
              <p style={{ opacity: 0.7 }}>No participants yet.</p>
            )}
          </div>

          <div className="card">
            <h3>Feedback ({feedback.length})</h3>
            {feedback.length > 0 ? (
              <ul>
                {feedback.map((f, i) => (
                  <li key={i}>
                    <strong>⭐ {f.rating}/5</strong> – {f.comments || 'No comments'}
                  </li>
                ))}
              </ul>
            ) : (
              <p style={{ opacity: 0.7 }}>No feedback yet.</p>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
