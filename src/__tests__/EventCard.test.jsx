import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import EventCard from '../components/EventCard.jsx'

describe('EventCard Component', () => {
  // Create a future date for the test
  const futureDate = new Date()
  futureDate.setDate(futureDate.getDate() + 7) // 7 days from now
  const futureDateStr = futureDate.toISOString().split('T')[0] // Format as YYYY-MM-DD

  const mock = {
    id: 1, title: 'Test Event', date: futureDateStr, time: '10:00',
    location: 'Hall A', organizer: 'Org', description: 'Desc', capacity: 10, registered: 2, tags: ['workshop']
  }

  it('renders event card with basics', () => {
    render(<MemoryRouter><EventCard event={mock} /></MemoryRouter>)
    expect(screen.getByText('Test Event')).toBeInTheDocument()
    expect(screen.getByText(/Hall A/)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /view/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /register/i })).toBeInTheDocument()
  })
})
