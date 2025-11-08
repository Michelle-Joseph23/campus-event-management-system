import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Home from '../pages/Home.jsx'
import { AuthProvider } from '../contexts/AuthContext.jsx'
import * as storage from '../utils/storage.js'

describe('Home Component', () => {
  const events = [
    { 
      id: 1, 
      title: 'AI Workshop', 
      organizer: 'Tech', 
      location: 'Lab', 
      tags: ['workshop'],
      date: '2025-11-15',
      time: '14:00',
      description: 'Test event',
      capacity: 100,
      registered: 0
    },
    { 
      id: 2, 
      title: 'Music Fest', 
      organizer: 'Cultural', 
      location: 'OAT', 
      tags: ['fest'],
      date: '2025-11-28',
      time: '18:30',
      description: 'Test event',
      capacity: 500,
      registered: 0
    }
  ]

  beforeEach(() => {
    vi.spyOn(storage, 'getEvents').mockReturnValue(events)
    vi.spyOn(storage, 'seedIfEmpty').mockImplementation(() => {})
  })

  it('filters events by text and tag', () => {
    render(
      <MemoryRouter>
        <AuthProvider>
          <Home />
        </AuthProvider>
      </MemoryRouter>
    )
    expect(screen.getAllByRole('listitem').length).toBe(2)

    const search = screen.getByLabelText('search-input')
    fireEvent.change(search, { target: { value: 'AI' } })
    expect(screen.getAllByRole('listitem').length).toBe(1)

    const tag = screen.getByLabelText('tag-filter')
    fireEvent.change(tag, { target: { value: 'fest' } })
    expect(screen.queryAllByRole('listitem').length).toBe(0)
  })
})
