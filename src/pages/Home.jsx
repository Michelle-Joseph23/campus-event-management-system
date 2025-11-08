import React, { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import SearchBar from '../components/SearchBar.jsx'
import EventCard from '../components/EventCard.jsx'
import { useAuth } from '../contexts/AuthContext.jsx'
import { initialEvents } from '../data/events.js'
import { seedIfEmpty, getEvents } from '../utils/storage.js'

export default function Home() {
  const [query, setQuery] = useState('')
  const [tag, setTag] = useState('')
  const [events, setEvents] = useState([])
  const { user } = useAuth()

  useEffect(() => {
    seedIfEmpty(initialEvents)
    setEvents(getEvents())
  }, [])

  const filtered = useMemo(() => {
    const q = query.toLowerCase()
    return events.filter(ev => {
      const matchQ = [ev.title, ev.organizer, ev.location].some(v => v.toLowerCase().includes(q))
      const matchTag = !tag || ev.tags.includes(tag)
      return matchQ && matchTag
    })
  }, [events, query, tag])

  // Role-based welcome message
  const getWelcomeMessage = () => {
    if (!user) return 'Upcoming Events'
    switch (user.role) {
      case 'admin':
        return `Welcome, ${user.name}! Manage all events and view analytics.`
      case 'organizer':
        return `Welcome, ${user.name}! Browse events and manage your organized events.`
      case 'student':
      default:
        return `Welcome, ${user.name}! Discover and register for upcoming events.`
    }
  }

  // Get my events count for organizers
  const myEventsCount = useMemo(() => {
    if (user?.role !== 'organizer') return 0
    return events.filter(ev => 
      ev.organizerEmail === user.email || ev.organizer === user.name
    ).length
  }, [events, user])

  // Quick stats
  const stats = useMemo(() => {
    const totalEvents = events.length
    const totalRegistered = events.reduce((s, e) => s + (e.registered || 0), 0)
    const totalCapacity = events.reduce((s, e) => s + (e.capacity || 0), 0)
    const upcomingEvents = events.filter(ev => {
      const eventDate = new Date(ev.date)
      return eventDate >= new Date()
    }).length
    
    return { totalEvents, totalRegistered, totalCapacity, upcomingEvents }
  }, [events])

  return (
    <div>
      <div className="row" style={{ justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <h2 style={{ margin: 0 }}>Upcoming Events</h2>
        <div className="row" style={{ gap: '8px' }}>
          {user?.role === 'student' && (
            <Link to="/my-events">
              <button className="ghost">My Events</button>
            </Link>
          )}
          {user?.role === 'organizer' && myEventsCount > 0 && (
            <Link to="/organizer">
              <button className="primary">
                My Events ({myEventsCount})
              </button>
            </Link>
          )}
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid" style={{ marginBottom: '20px' }}>
        <div className="card" style={{ textAlign: 'center', padding: '12px' }}>
          <div style={{ fontSize: '1.5em', fontWeight: 'bold', color: 'var(--accent-2)' }}>
            {stats.totalEvents}
          </div>
          <div style={{ fontSize: '0.85em', opacity: 0.8, marginTop: '4px' }}>Total Events</div>
        </div>
        <div className="card" style={{ textAlign: 'center', padding: '12px' }}>
          <div style={{ fontSize: '1.5em', fontWeight: 'bold', color: 'var(--accent-1)' }}>
            {stats.upcomingEvents}
          </div>
          <div style={{ fontSize: '0.85em', opacity: 0.8, marginTop: '4px' }}>Upcoming</div>
        </div>
        <div className="card" style={{ textAlign: 'center', padding: '12px' }}>
          <div style={{ fontSize: '1.5em', fontWeight: 'bold', color: '#28a745' }}>
            {stats.totalRegistered}
          </div>
          <div style={{ fontSize: '0.85em', opacity: 0.8, marginTop: '4px' }}>Registrations</div>
        </div>
      {user?.role !== 'student' && (
        <div className="card" style={{ textAlign: 'center', padding: '12px' }}>
          <div style={{ fontSize: '1.5em', fontWeight: 'bold', color: '#17a2b8' }}>
            {stats.totalCapacity > 0 ? Math.round((stats.totalRegistered / stats.totalCapacity) * 100) : 0}%
          </div>
          <div style={{ fontSize: '0.85em', opacity: 0.8, marginTop: '4px' }}>Capacity Filled</div>
        </div>
      )}
      </div>

      <div className="card" style={{ marginBottom: '20px', padding: '12px', background: 'var(--bg-2)' }}>
        <p style={{ margin: 0, opacity: 0.9 }}>{getWelcomeMessage()}</p>
      </div>

      {user?.role === 'admin' && (
        <div className="card" style={{ marginBottom: '20px', padding: '12px', border: '2px solid var(--accent-2)' }}>
          <div className="row" style={{ justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <strong>Admin Access</strong>
              <p style={{ margin: '4px 0 0 0', fontSize: '0.9em', opacity: 0.8 }}>
                View all events, participants, feedback, and analytics
              </p>
            </div>
            <Link to="/admin">
              <button className="primary">Admin Dashboard</button>
            </Link>
          </div>
        </div>
      )}

      {user?.role === 'organizer' && (
        <div className="card" style={{ marginBottom: '20px', padding: '12px', border: '2px solid var(--accent-1)' }}>
          <div className="row" style={{ justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <strong>Organizer Dashboard</strong>
              <p style={{ margin: '4px 0 0 0', fontSize: '0.9em', opacity: 0.8 }}>
                Manage your events, view participants, and track feedback
              </p>
            </div>
            <Link to="/organizer">
              <button className="primary">My Events</button>
            </Link>
          </div>
        </div>
      )}

      <SearchBar query={query} setQuery={setQuery} tag={tag} setTag={setTag} />
      <div role="list" className="grid">
        {filtered.map(ev => <EventCard key={ev.id} event={ev} />)}
        {filtered.length === 0 && <div className="card">No events found.</div>}
      </div>
    </div>
  )
}
