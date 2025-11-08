import React, { useMemo } from 'react'
import { getEvents, getParticipants, getFeedback } from '../utils/storage.js'

export default function Admin() {
  const events = getEvents()

  const totals = useMemo(() => {
    const totalEvents = events.length
    const totalRegistered = events.reduce((s, e) => s + (e.registered || 0), 0)
    const totalCapacity = events.reduce((s, e) => s + (e.capacity || 0), 0)
    const totalCheckIns = events.reduce((s, e) => s + (e.checkIns || 0), 0)
    const allFeedback = events.flatMap(e => e.feedback || [])
    const avgRating = allFeedback.length ? (allFeedback.reduce((s, f) => s + (Number(f.rating) || 0), 0) / allFeedback.length).toFixed(2) : '—'
    return { totalEvents, totalRegistered, totalCapacity, totalCheckIns, feedbackCount: allFeedback.length, avgRating }
  }, [events])

  return (
    <div>
      <h2>Admin Dashboard</h2>
      <div className="grid" style={{marginBottom: 12}}>
        <div className="card">Events: <strong>{totals.totalEvents}</strong></div>
        <div className="card">Registered: <strong>{totals.totalRegistered}</strong> / {totals.totalCapacity}</div>
        <div className="card">Check-ins: <strong>{totals.totalCheckIns}</strong></div>
        <div className="card">Feedback: <strong>{totals.feedbackCount}</strong> • Avg ⭐ {totals.avgRating}</div>
      </div>

      <div className="grid">
        {events.map(ev => {
          const participants = getParticipants(ev.id)
          const feedback = getFeedback(ev.id)
          const avg = feedback.length ? (feedback.reduce((s, f) => s + (Number(f.rating)||0), 0) / feedback.length).toFixed(1) : '—'
          return (
            <div key={ev.id} className="card">
              <div className="row" style={{justifyContent:'space-between'}}>
                <h3 style={{margin:0}}>{ev.title}</h3>
                <span className="badge">{ev.date} • {ev.time}</span>
              </div>
              <div className="row" style={{marginTop:8, gap:8}}>
                <span className="badge">Reg: {ev.registered}/{ev.capacity}</span>
                <span className="badge">Check-ins: {ev.checkIns || 0}</span>
                <span className="badge">Feedback: {feedback.length} • Avg ⭐ {avg}</span>
              </div>
              <details style={{marginTop:8}}>
                <summary>Participants ({participants.length})</summary>
                <ul>
                  {participants.map((p, i) => (
                    <li key={i}>{p.name} – {p.email}</li>
                  ))}
                  {participants.length === 0 && <li>No participants yet.</li>}
                </ul>
              </details>
              <details>
                <summary>Feedback ({feedback.length})</summary>
                <ul>
                  {feedback.map((f, i) => (
                    <li key={i}>⭐ {f.rating} – {f.comments || '—'}</li>
                  ))}
                  {feedback.length === 0 && <li>No feedback yet.</li>}
                </ul>
              </details>
            </div>
          )
        })}
      </div>
    </div>
  )
}





