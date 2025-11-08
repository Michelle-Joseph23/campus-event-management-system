// My Registered Events - for students to see events they've registered for
// Follows SRP (Single Responsibility)

import React, { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext.jsx'
import { getEvents, getParticipants } from '../utils/storage.js'
import { format, parseISO, isAfter, isBefore } from 'date-fns'

export default function MyEvents() {
  const { user } = useAuth()
  const allEvents = getEvents()

  // Get events where user is registered
  const myRegisteredEvents = useMemo(() => {
    if (!user) return []
    
    return allEvents.filter(ev => {
      const participants = getParticipants(ev.id)
      return participants.some(p => p.email === user.email)
    }).sort((a, b) => {
      const dateA = parseISO(a.date)
      const dateB = parseISO(b.date)
      return dateA - dateB
    })
  }, [allEvents, user])

  const getEventStatus = (eventDate) => {
    const today = new Date()
    const event = parseISO(eventDate)
    if (isBefore(event, today)) return 'past'
    if (isAfter(event, today)) return 'upcoming'
    return 'today'
  }

  const upcoming = myRegisteredEvents.filter(ev => getEventStatus(ev.date) !== 'past')
  const past = myRegisteredEvents.filter(ev => getEventStatus(ev.date) === 'past')

  return (
    <div>
      <h2>My Registered Events</h2>
      <p style={{ opacity: 0.8, marginBottom: '20px' }}>
        Events you've registered for
      </p>

      {myRegisteredEvents.length === 0 ? (
        <div className="card">
          <p>You haven't registered for any events yet.</p>
          <Link to="/">
            <button className="primary" style={{ marginTop: '12px' }}>
              Browse Events
            </button>
          </Link>
        </div>
      ) : (
        <>
          {upcoming.length > 0 && (
            <div style={{ marginBottom: '24px' }}>
              <h3 style={{ marginBottom: '12px' }}>Upcoming ({upcoming.length})</h3>
              <div className="grid">
                {upcoming.map(ev => {
                  const eventDate = parseISO(ev.date)
                  const daysUntil = Math.ceil((eventDate - new Date()) / (1000 * 60 * 60 * 24))
                  
                  return (
                    <div key={ev.id} className="card">
                      <div className="row" style={{ justifyContent: 'space-between', alignItems: 'start' }}>
                        <h3 style={{ margin: 0 }}>{ev.title}</h3>
                        <span className="badge" style={{ backgroundColor: 'var(--accent-2)', color: 'white' }}>
                          {daysUntil === 0 ? 'Today!' : daysUntil === 1 ? 'Tomorrow' : `${daysUntil} days`}
                        </span>
                      </div>
                      <div className="row" style={{ marginTop: 8, gap: 8, flexWrap: 'wrap' }}>
                        <span className="badge">📅 {ev.date} • {ev.time}</span>
                        <span className="badge">📍 {ev.location}</span>
                      </div>
                      <p style={{ opacity: 0.85, marginTop: 8, marginBottom: 8 }}>{ev.description}</p>
                      <div className="row" style={{ gap: 8 }}>
                        <Link to={`/events/${ev.id}`}>
                          <button className="primary">View Details</button>
                        </Link>
                        <Link to={`/events/${ev.id}/checkin`}>
                          <button className="ghost">Check-in QR</button>
                        </Link>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {past.length > 0 && (
            <div>
              <h3 style={{ marginBottom: '12px' }}>Past Events ({past.length})</h3>
              <div className="grid">
                {past.map(ev => (
                  <div key={ev.id} className="card" style={{ opacity: 0.7 }}>
                    <h3 style={{ margin: 0 }}>{ev.title}</h3>
                    <div className="row" style={{ marginTop: 8, gap: 8, flexWrap: 'wrap' }}>
                      <span className="badge">📅 {ev.date} • {ev.time}</span>
                      <span className="badge">📍 {ev.location}</span>
                    </div>
                    <div className="row" style={{ marginTop: 12, gap: 8 }}>
                      <Link to={`/events/${ev.id}`}>
                        <button className="ghost">View Details</button>
                      </Link>
                      <Link to={`/events/${ev.id}/feedback`}>
                        <button className="primary">Leave Feedback</button>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  )
}





