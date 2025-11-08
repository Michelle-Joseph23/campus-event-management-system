const KEY = 'cem_events_v1'

function withDefaults(event) {
  return {
    participants: [],
    feedback: [],
    checkIns: 0,
    registered: 0,
    ...event,
    // Ensure arrays exist even if previously undefined
    participants: Array.isArray(event?.participants) ? event.participants : [],
    feedback: Array.isArray(event?.feedback) ? event.feedback : [],
    checkIns: Number.isFinite(event?.checkIns) ? event.checkIns : 0,
    registered: Number.isFinite(event?.registered) ? event.registered : (Array.isArray(event?.participants) ? event.participants.length : (event?.registered || 0))
  }
}

export function seedIfEmpty(initialEvents) {
  const current = window.localStorage.getItem(KEY)
  if (!current) {
    // seed with defaults
    const seeded = (initialEvents || []).map(withDefaults)
    window.localStorage.setItem(KEY, JSON.stringify(seeded))
  }
}

export function getEvents() {
  const raw = window.localStorage.getItem(KEY)
  try {
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed.map(withDefaults) : []
  } catch {
    return []
  }
}

export function saveEvents(events) {
  window.localStorage.setItem(KEY, JSON.stringify(events))
}

export function getEventById(id) {
  const ev = getEvents().find(e => String(e.id) === String(id))
  return ev ? withDefaults(ev) : undefined
}

export function updateEvent(updated) {
  const events = getEvents().map(e => e.id === updated.id ? updated : e)
  saveEvents(events)
}

// Participants
export function addParticipant(eventId, participant) {
  const event = getEventById(eventId)
  if (!event) return
  const participants = [...event.participants, { ...participant, createdAt: Date.now() }]
  const updated = { ...event, participants, registered: participants.length }
  updateEvent(updated)
}

export function getParticipants(eventId) {
  const event = getEventById(eventId)
  return event ? event.participants : []
}

// Feedback entries
export function addFeedback(eventId, entry) {
  const event = getEventById(eventId)
  if (!event) return
  const feedback = [...event.feedback, { ...entry, createdAt: Date.now() }]
  const updated = { ...event, feedback }
  updateEvent(updated)
}

export function getFeedback(eventId) {
  const event = getEventById(eventId)
  return event ? event.feedback : []
}

// Check-ins
export function addCheckIn(eventId, payload) {
  const event = getEventById(eventId)
  if (!event) return
  const updated = { ...event, checkIns: (event.checkIns || 0) + 1 }
  updateEvent(updated)
}
