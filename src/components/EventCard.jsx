import React from 'react'
import { Link } from 'react-router-dom'
import { parseISO, isBefore, differenceInDays } from 'date-fns'

export default function EventCard({ event }) {
  const eventDate = parseISO(event.date)
  const today = new Date()
  const isFull = event.registered >= event.capacity
  const isPast = isBefore(eventDate, today)
  const daysUntil = differenceInDays(eventDate, today)
  const capacityPercent = Math.min(100, (event.registered / event.capacity) * 100)

  const getStatusBadge = () => {
    if (isPast) return { text: 'Past', color: '#666', bg: '#f0f0f0' }
    if (isFull) return { text: 'Full', color: '#fff', bg: '#dc3545' }
    if (daysUntil === 0) return { text: 'Today!', color: '#fff', bg: '#28a745' }
    if (daysUntil === 1) return { text: 'Tomorrow', color: '#fff', bg: '#ffc107' }
    if (daysUntil <= 7) return { text: `${daysUntil} days`, color: '#fff', bg: '#17a2b8' }
    return null
  }

  const status = getStatusBadge()

  return (
    <div className="card" role="listitem" style={{ position: 'relative' }}>
      {status && (
        <span 
          className="badge" 
          style={{
            position: 'absolute',
            top: '12px',
            right: '12px',
            backgroundColor: status.bg,
            color: status.color,
            fontSize: '0.75em',
            padding: '4px 8px'
          }}
        >
          {status.text}
        </span>
      )}
      
      <h3 style={{ marginRight: status ? '80px' : '0' }}>{event.title}</h3>
      <div className="row" style={{justifyContent: 'space-between', flexWrap: 'wrap', gap: '4px'}}>
        <span className="badge">📅 {event.date} • {event.time}</span>
        <span className="badge">📍 {event.location}</span>
      </div>
      <p style={{opacity: .85, marginTop: 8, marginBottom: 8}}>{event.description}</p>
      
      {/* Capacity Progress Bar */}
      <div style={{ marginBottom: 8 }}>
        <div className="row" style={{ justifyContent: 'space-between', marginBottom: 4 }}>
          <span style={{ fontSize: '0.85em', opacity: 0.8 }}>Capacity</span>
          <span style={{ fontSize: '0.85em', fontWeight: 'bold' }}>
            {event.registered}/{event.capacity} ({Math.round(capacityPercent)}%)
          </span>
        </div>
        <div style={{
          width: '100%',
          height: '8px',
          backgroundColor: 'var(--bg-2)',
          borderRadius: '4px',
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

      <div className="row" style={{marginTop: 8}}>
        <span className="badge">Organizer: {event.organizer}</span>
        {event.tags && event.tags.length > 0 && (
          <span className="badge">🏷️ {event.tags[0]}</span>
        )}
      </div>
      <div className="row" style={{marginTop: 12, gap: 8}}>
        <Link to={`/events/${event.id}`}>
          <button className="ghost">View</button>
        </Link>
        {!isFull && !isPast && (
          <Link to={`/events/${event.id}/register`}>
            <button className="primary">Register</button>
          </Link>
        )}
      </div>
    </div>
  )
}
