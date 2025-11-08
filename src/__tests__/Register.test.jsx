import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import Register from '../pages/Register.jsx'
import * as storage from '../utils/storage.js'

describe('Register Component', () => {
  const eventMock = { id: 1, title: 'AI Workshop', capacity: 5, registered: 0 }
  
  beforeEach(() => {
    vi.spyOn(storage, 'getEventById').mockReturnValue(eventMock)
    vi.spyOn(storage, 'updateEvent').mockImplementation(() => {})
  })

  function renderWithRoute() {
    window.history.pushState({}, '', '/events/1/register')
    return render(
      <MemoryRouter initialEntries={['/events/1/register']}>
        <Routes>
          <Route path="/events/:id/register" element={<Register />} />
        </Routes>
      </MemoryRouter>
    )
  }

  it('validates required fields and shows success', () => {
    renderWithRoute()
    fireEvent.click(screen.getByRole('button', { name: /submit/i }))
    expect(screen.getByRole('alert')).toHaveTextContent(/required/i)

    fireEvent.change(screen.getByLabelText('name-input'), { target: { value: 'Alice' } })
    fireEvent.change(screen.getByLabelText('email-input'), { target: { value: 'a@a.com' } })
    fireEvent.click(screen.getByRole('button', { name: /submit/i }))
    expect(screen.getByRole('status')).toHaveTextContent(/successful/i)
  })
})
