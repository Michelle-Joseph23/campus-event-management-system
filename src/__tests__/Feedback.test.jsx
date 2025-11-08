import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import Feedback from '../pages/Feedback.jsx'
import * as storage from '../utils/storage.js'

describe('Feedback Component', () => {
  const eventMock = { id: 1, title: 'AI Workshop' }
  
  beforeEach(() => {
    vi.spyOn(storage, 'getEventById').mockReturnValue(eventMock)
  })

  function renderWithRoute() {
    window.history.pushState({}, '', '/events/1/feedback')
    return render(
      <MemoryRouter initialEntries={['/events/1/feedback']}>
        <Routes>
          <Route path="/events/:id/feedback" element={<Feedback />} />
        </Routes>
      </MemoryRouter>
    )
  }

  it('submits feedback and shows thanks', () => {
    renderWithRoute()
    fireEvent.change(screen.getByLabelText('rating-select'), { target: { value: '4' } })
    fireEvent.change(screen.getByLabelText('comments-input'), { target: { value: 'Nice event' } })
    fireEvent.submit(screen.getByRole('form', { name: /feedback-form/i }))
    expect(screen.getByRole('status')).toHaveTextContent(/thanks/i)
  })
})
