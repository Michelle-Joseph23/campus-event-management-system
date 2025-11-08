import React, { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getEventById, addFeedback } from '../utils/storage.js'

export default function Feedback() {
  const { id } = useParams()
  const ev = getEventById(id)
  const [rating, setRating] = useState(5)
  const [comments, setComments] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const navigate = useNavigate()

  if (!ev) return <div className="card">Event not found.</div>

  function handleSubmit(e) {
    e.preventDefault()
    addFeedback(id, { rating, comments })
    setSubmitted(true)
    setTimeout(() => navigate(`/events/${id}`), 800)
  }

  return (
    <div className="card">
      <h2>Feedback – {ev.title}</h2>
      <form className="form" onSubmit={handleSubmit} aria-label="feedback-form">
        <div>
          <label>Rating (1–5)</label>
          <select value={rating} onChange={e => setRating(Number(e.target.value))} aria-label="rating-select">
            {[1,2,3,4,5].map(n => <option key={n} value={n}>{n}</option>)}
          </select>
        </div>
        <div>
          <label>Comments</label>
          <textarea
            rows="4"
            value={comments}
            onChange={e => setComments(e.target.value)}
            placeholder="What went well? What can we improve?"
            aria-label="comments-input"
          />
        </div>
        {submitted && <div role="status">Thanks for your feedback!</div>}
        <button className="primary" type="submit">Submit Feedback</button>
      </form>
    </div>
  )
}
