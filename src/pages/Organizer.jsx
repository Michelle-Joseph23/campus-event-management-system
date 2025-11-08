// Organizer Dashboard - shows events organized by the logged-in organizer
// Follows SRP (Single Responsibility) - focused on organizer's events

import React, { useMemo, useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext.jsx'
import { getEvents, getParticipants, getFeedback } from '../utils/storage.js'

export default function Organizer() {
  const { user } = useAuth()
  const allEvents = getEvents()
  const [selectedClub, setSelectedClub] = useState('')

  // Get all unique clubs from events
  const allClubs = useMemo(() => {
    const clubs = new Set()
    allEvents.forEach(ev => {
      if (ev.organizer) clubs.add(ev.organizer)
    })
    return Array.from(clubs).sort()
  }, [allEvents])

  // Load selected club from localStorage or use first club
  useEffect(() => {
    if (selectedClub) return
    const savedClub = localStorage.getItem('organizer_selected_club')
    if (savedClub && allClubs.includes(savedClub)) {
      setSelectedClub(savedClub)
    } else if (allClubs.length > 0) {
      setSelectedClub(allClubs[0])
    }
  }, [allClubs, selectedClub])

  // Save selected club to localStorage
  useEffect(() => {
    if (selectedClub) {
      localStorage.setItem('organizer_selected_club', selectedClub)
    }
  }, [selectedClub])

  // Filter events by selected club
  const myClubEvents = useMemo(() => {
    if (!selectedClub) return []
    return allEvents.filter(ev => ev.organizer === selectedClub)
      .sort((a, b) => a.date.localeCompare(b.date))
  }, [allEvents, selectedClub])

  // Filter events by other clubs
  const otherClubsEvents = useMemo(() => {
    if (!selectedClub) return []
    return allEvents.filter(ev => ev.organizer !== selectedClub)
      .sort((a, b) => a.date.localeCompare(b.date))
  }, [allEvents, selectedClub])

  // Calculate totals for selected club
  const totals = useMemo(() => {
    const totalEvents = myClubEvents.length
    const totalRegistered = myClubEvents.reduce((s, e) => s + (e.registered || 0), 0)
    const totalCapacity = myClubEvents.reduce((s, e) => s + (e.capacity || 0), 0)
    const totalCheckIns = myClubEvents.reduce((s, e) => s + (e.checkIns || 0), 0)
    const allFeedback = myClubEvents.flatMap(e => e.feedback || [])
    const avgRating = allFeedback.length 
      ? (allFeedback.reduce((s, f) => s + (Number(f.rating) || 0), 0) / allFeedback.length).toFixed(2) 
      : '—'
    return { totalEvents, totalRegistered, totalCapacity, totalCheckIns, feedbackCount: allFeedback.length, avgRating }
  }, [myClubEvents])

  const EventCard = ({ ev }) => {
    const participants = getParticipants(ev.id)
    const feedback = getFeedback(ev.id)
    const avg = feedback.length 
      ? (feedback.reduce((s, f) => s + (Number(f.rating) || 0), 0) / feedback.length).toFixed(1) 
      : '—'
    
    return (
      <div className="card">
        <div className="row" style={{ justifyContent: 'space-between', alignItems: 'start' }}>
          <div style={{ flex: 1 }}>
            <h3 style={{ margin: 0, marginBottom: '8px' }}>
              <Link to={`/events/${ev.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                {ev.title}
              </Link>
            </h3>
            <div className="row" style={{ gap: 8, marginTop: 8, flexWrap: 'wrap' }}>
              <span className="badge">📅 {ev.date} • {ev.time}</span>
              <span className="badge">📍 {ev.location}</span>
            </div>
          </div>
        </div>
        
        <div className="row" style={{ marginTop: 12, gap: 8, flexWrap: 'wrap' }}>
          <span className="badge">Reg: {ev.registered}/{ev.capacity}</span>
          <span className="badge">Check-ins: {ev.checkIns || 0}</span>
          <span className="badge">Feedback: {feedback.length} • Avg ⭐ {avg}</span>
        </div>

        <div style={{ marginTop: 12 }}>
          <Link to={`/events/${ev.id}`}>
            <button className="primary" style={{ marginRight: 8 }}>View Event</button>
          </Link>
          <Link to={`/events/${ev.id}/checkin`}>
            <button className="ghost">Check-in QR</button>
          </Link>
        </div>

        <details style={{ marginTop: 12 }}>
          <summary>Participants ({participants.length})</summary>
          <ul style={{ marginTop: 8 }}>
            {participants.map((p, i) => (
              <li key={i}>{p.name} – {p.email}</li>
            ))}
            {participants.length === 0 && <li>No participants yet.</li>}
          </ul>
        </details>

        <details style={{ marginTop: 8 }}>
          <summary>Feedback ({feedback.length})</summary>
          <ul style={{ marginTop: 8 }}>
            {feedback.map((f, i) => (
              <li key={i}>⭐ {f.rating} – {f.comments || '—'}</li>
            ))}
            {feedback.length === 0 && <li>No feedback yet.</li>}
          </ul>
        </details>
      </div>
    )
  }

  return (
    <div>
      <h2>Organizer Dashboard</h2>
      
      {/* Club Selection */}
      <div className="card" style={{ marginBottom: '20px', padding: '16px' }}>
        <label htmlFor="club-select" style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
          Select Your Club:
        </label>
        <select
          id="club-select"
          value={selectedClub}
          onChange={(e) => setSelectedClub(e.target.value)}
          style={{
            width: '100%',
            maxWidth: '400px',
            padding: '10px',
            borderRadius: '4px',
            border: '1px solid var(--border)',
            fontSize: '1em',
            backgroundColor: 'var(--bg)',
            color: 'var(--text)'
          }}
        >
          {allClubs.map(club => (
            <option key={club} value={club}>{club}</option>
          ))}
        </select>
        {selectedClub && (
          <p style={{ marginTop: '8px', opacity: 0.8, fontSize: '0.9em' }}>
            Viewing events for: <strong>{selectedClub}</strong>
          </p>
        )}
      </div>

      {selectedClub && (
        <>
          {/* Summary Cards for Selected Club */}
          <div className="grid" style={{ marginBottom: 20 }}>
            <div className="card">
              <strong>{selectedClub} Events</strong>
              <div style={{ fontSize: '1.5em', marginTop: '8px' }}>{totals.totalEvents}</div>
            </div>
            <div className="card">
              <strong>Total Registrations</strong>
              <div style={{ fontSize: '1.5em', marginTop: '8px' }}>
                {totals.totalRegistered} / {totals.totalCapacity}
              </div>
            </div>
            <div className="card">
              <strong>Check-ins</strong>
              <div style={{ fontSize: '1.5em', marginTop: '8px' }}>{totals.totalCheckIns}</div>
            </div>
            <div className="card">
              <strong>Feedback</strong>
              <div style={{ fontSize: '1.5em', marginTop: '8px' }}>
                {totals.feedbackCount} • Avg ⭐ {totals.avgRating}
              </div>
            </div>
          </div>

          {/* My Club Events Section */}
          <div style={{ marginBottom: '32px' }}>
            <h3 style={{ marginBottom: '16px', paddingBottom: '8px', borderBottom: '2px solid var(--accent-2)' }}>
              {selectedClub} Events ({myClubEvents.length})
            </h3>
            {myClubEvents.length === 0 ? (
              <div className="card">
                <p>No events found for {selectedClub}.</p>
              </div>
            ) : (
              <div className="grid">
                {myClubEvents.map(ev => (
                  <EventCard key={ev.id} ev={ev} />
                ))}
              </div>
            )}
          </div>

          {/* Other Clubs Events Section */}
          <div>
            <h3 style={{ marginBottom: '16px', paddingBottom: '8px', borderBottom: '2px solid var(--border)' }}>
              Other Clubs Events ({otherClubsEvents.length})
            </h3>
            {otherClubsEvents.length === 0 ? (
              <div className="card">
                <p>No events from other clubs.</p>
              </div>
            ) : (
              <div className="grid">
                {otherClubsEvents.map(ev => (
                  <div key={ev.id} className="card" style={{ opacity: 0.85 }}>
                    <div className="row" style={{ justifyContent: 'space-between', alignItems: 'start' }}>
                      <div style={{ flex: 1 }}>
                        <h3 style={{ margin: 0, marginBottom: '8px' }}>
                          <Link to={`/events/${ev.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                            {ev.title}
                          </Link>
                        </h3>
                        <div className="row" style={{ gap: 8, marginTop: 8, flexWrap: 'wrap' }}>
                          <span className="badge">📅 {ev.date} • {ev.time}</span>
                          <span className="badge">📍 {ev.location}</span>
                          <span className="badge">🏢 {ev.organizer}</span>
                        </div>
                        <p style={{ opacity: 0.85, marginTop: 8, marginBottom: 8 }}>{ev.description}</p>
                      </div>
                    </div>
                    <div className="row" style={{ marginTop: 12, gap: 8, flexWrap: 'wrap' }}>
                      <span className="badge">Reg: {ev.registered}/{ev.capacity}</span>
                    </div>
                    <div style={{ marginTop: 12 }}>
                      <Link to={`/events/${ev.id}`}>
                        <button className="ghost">View Details</button>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  )
}

