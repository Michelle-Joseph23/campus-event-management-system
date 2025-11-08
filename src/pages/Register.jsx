import React, { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getEventById, updateEvent, addParticipant } from '../utils/storage.js'

export default function Register() {
  const { id } = useParams()
  const ev = getEventById(id)
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '' })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  if (!ev) return <div className="card">Event not found.</div>

  function handleSubmit(e) {
    e.preventDefault()
    setError(''); setSuccess('')
    if (!form.name || !form.email) { setError('All fields are required.'); return }
    addParticipant(id, { name: form.name, email: form.email })
    const updated = getEventById(id)
    if (updated && updated.capacity) {
      updateEvent({ ...updated, registered: Math.min(updated.capacity, updated.registered) })
    }
    setSuccess('Registration successful! Confirmation has been "emailed".')
    setTimeout(() => navigate(`/events/${id}`), 800)
  }

  return (
    <div className="card">
      <h2>Register for {ev.title}</h2>
      <form className="form" onSubmit={handleSubmit} aria-label="registration-form">
        <div>
          <label>Name</label>
          <input
            value={form.name}
            onChange={e => setForm(v => ({...v, name: e.target.value}))}
            placeholder="Your name"
            aria-label="name-input"
          />
        </div>
        <div>
          <label>Email</label>
          <input
            type="email"
            value={form.email}
            onChange={e => setForm(v => ({...v, email: e.target.value}))}
            placeholder="you@college.edu"
            aria-label="email-input"
          />
        </div>
        {error && <div style={{color: 'var(--danger)'}} role="alert">{error}</div>}
        {success && <div style={{color: 'var(--accent-2)'}} role="status">{success}</div>}
        <button className="primary" type="submit">Submit</button>
      </form>
    </div>
  )
}
