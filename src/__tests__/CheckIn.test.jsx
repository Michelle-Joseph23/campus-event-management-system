import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import CheckIn from '../pages/CheckIn.jsx'
import * as storage from '../utils/storage.js'

describe('CheckIn Component', () => {
  const eventMock = { id: 42, title: 'Test Event' }
  
  beforeEach(() => {
    vi.spyOn(storage, 'getEventById').mockReturnValue(eventMock)
  })

  it('renders QR payload', () => {
    render(
      <MemoryRouter initialEntries={['/events/42/checkin']}>
        <Routes>
          <Route path="/events/:id/checkin" element={<CheckIn />} />
        </Routes>
      </MemoryRouter>
    )
    expect(screen.getByText(JSON.stringify({ eventId: 42, title: 'Test Event' }))).toBeInTheDocument()
    expect(screen.getByLabelText('qr-code')).toBeInTheDocument()
  })
})
