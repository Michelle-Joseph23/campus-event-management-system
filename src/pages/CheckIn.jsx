import React from 'react'
import { useParams } from 'react-router-dom'
import { getEventById } from '../utils/storage.js'
import { QRCodeCanvas } from 'qrcode.react'

export default function CheckIn() {
  const { id } = useParams()
  const ev = getEventById(id)

  if (!ev) return <div className="card">Event not found.</div>

  const payload = JSON.stringify({ eventId: ev.id, title: ev.title })

  return (
    <div className="card" style={{display: 'grid', gap: 12}}>
      <h2>QR Check-in – {ev.title}</h2>
      <div className="row">
        <span className="badge">Show this QR at venue to simulate check-in</span>
      </div>
      <div style={{background:'#fff', padding: 12, width: 220, borderRadius: 12}} aria-label="qr-code">
        <QRCodeCanvas value={payload} size={196} includeMargin />
      </div>
      <code style={{opacity:.8}}>{payload}</code>
    </div>
  )
}
