import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { render, screen, waitFor, cleanup } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import App from '../App.jsx'
import { seedIfEmpty, getEvents, saveEvents } from '../utils/storage.js'
import { seedUsersIfEmpty, getUsers, saveUsers } from '../utils/userStorage.js'
import { initialEvents } from '../data/events.js'
import { AuthService } from '../utils/auth.js'
import { addParticipant, addFeedback, addCheckIn } from '../utils/storage.js'

/**
 * REGRESSION TEST SUITE
 * 
 * These tests ensure that existing functionality continues to work
 * after code changes. They test critical paths and edge cases that
 * have been known to break in the past.
 * 
 * Location: src/__tests__/regression.test.jsx
 * Run with: npm test -- regression.test.jsx
 */

describe('Regression Tests - Ensuring Existing Functionality Works', () => {
  beforeEach(() => {
    // Clear and reset state before each test
    localStorage.clear()
    seedUsersIfEmpty()
    seedIfEmpty(initialEvents)
  })

  afterEach(() => {
    // Clean up DOM after each test
    cleanup()
  })

  describe('Authentication Regression Tests', () => {
    it('should maintain login functionality after code changes', async () => {
      const user = userEvent.setup()
      const { container } = render(
        <MemoryRouter initialEntries={['/login']}>
          <App />
        </MemoryRouter>
      )

      const emailInput = screen.getByRole('textbox', { name: /email/i })
      const passwordInput = screen.getByLabelText(/password/i)
      const submitButton = screen.getByRole('button', { name: /sign in/i })

      await user.type(emailInput, 'student@college.edu')
      await user.type(passwordInput, 'student123')
      await user.click(submitButton)

      await waitFor(() => {
        expect(screen.getByRole('heading', { name: /upcoming events/i })).toBeInTheDocument()
      })
    })

    it('should maintain registration validation rules', async () => {
      const user = userEvent.setup()
      render(
        <MemoryRouter initialEntries={['/login']}>
          <App />
        </MemoryRouter>
      )

      // Switch to register
      const registerButton = screen.getAllByRole('button', { name: /register/i })[0]
      await user.click(registerButton)

      const nameInput = screen.getByLabelText(/full name/i)
      const emailInput = screen.getByRole('textbox', { name: /email/i })
      const passwordInput = screen.getByLabelText(/password/i)
      const submitButton = screen.getAllByRole('button', { name: /register/i }).find(btn => btn.type === 'submit')

      // Test short password
      await user.type(nameInput, 'Test User')
      await user.type(emailInput, 'test@college.edu')
      await user.type(passwordInput, '12345') // Too short
      await user.click(submitButton)

      await waitFor(() => {
        expect(screen.getByText(/password must be at least 6 characters/i)).toBeInTheDocument()
      })
    })

    it('should maintain session persistence', () => {
      // Login programmatically
      const result = AuthService.login('student@college.edu', 'student123')
      expect(result.success).toBe(true)

      // Check session exists
      const session = AuthService.getSession()
      expect(session).not.toBeNull()
      expect(session.user.email).toBe('student@college.edu')
    })
  })

  describe('Event Management Regression Tests', () => {
    it('should maintain event listing functionality', () => {
      const events = getEvents()
      expect(events.length).toBeGreaterThan(0)
      expect(events[0]).toHaveProperty('id')
      expect(events[0]).toHaveProperty('title')
      expect(events[0]).toHaveProperty('date')
    })

    it('should maintain event registration functionality', () => {
      const events = getEvents()
      const eventId = events[0].id
      const initialParticipants = events[0].participants?.length || 0

      addParticipant(eventId, {
        userId: 999,
        email: 'test@college.edu',
        name: 'Test User'
      })

      const updatedEvents = getEvents()
      const updatedEvent = updatedEvents.find(e => e.id === eventId)
      // addParticipant sets registered to participants.length
      expect(updatedEvent.registered).toBe(initialParticipants + 1)
    })

    it('should maintain event feedback functionality', () => {
      const events = getEvents()
      const eventId = events[0].id
      const initialFeedbackCount = events[0].feedback?.length || 0

      addFeedback(eventId, {
        userId: 999,
        rating: 5,
        comment: 'Great event!'
      })

      const updatedEvents = getEvents()
      const updatedEvent = updatedEvents.find(e => e.id === eventId)
      expect(updatedEvent.feedback.length).toBe(initialFeedbackCount + 1)
    })

    it('should maintain check-in functionality', () => {
      const events = getEvents()
      const eventId = events[0].id
      const initialCheckIns = events[0].checkIns || 0

      addCheckIn(eventId, { userId: 999 })

      const updatedEvents = getEvents()
      const updatedEvent = updatedEvents.find(e => e.id === eventId)
      expect(updatedEvent.checkIns).toBe(initialCheckIns + 1)
    })
  })

  describe('UI Component Regression Tests', () => {
    it('should maintain event card display', async () => {
      const user = userEvent.setup()
      render(
        <MemoryRouter initialEntries={['/login']}>
          <App />
        </MemoryRouter>
      )

      // Login
      const emailInput = screen.getByRole('textbox', { name: /email/i })
      const passwordInput = screen.getByLabelText(/password/i)
      await user.type(emailInput, 'student@college.edu')
      await user.type(passwordInput, 'student123')
      await user.click(screen.getByRole('button', { name: /sign in/i }))

      await waitFor(() => {
        // Check event card elements exist
        expect(screen.getByText(/AI & Cloud Workshop/i)).toBeInTheDocument()
        expect(screen.getByText(/CSE Seminar Hall/i)).toBeInTheDocument()
      })
    })

    it('should maintain search functionality', async () => {
      const user = userEvent.setup()
      render(
        <MemoryRouter initialEntries={['/login']}>
          <App />
        </MemoryRouter>
      )

      // Login
      const emailInput = screen.getByRole('textbox', { name: /email/i })
      const passwordInput = screen.getByLabelText(/password/i)
      await user.type(emailInput, 'student@college.edu')
      await user.type(passwordInput, 'student123')
      await user.click(screen.getByRole('button', { name: /sign in/i }))

      await waitFor(() => {
        expect(screen.getByRole('heading', { name: /upcoming events/i })).toBeInTheDocument()
      })

      // Search
      const searchInput = screen.getByPlaceholderText(/search by title/i)
      await user.type(searchInput, 'Cultural')

      await waitFor(() => {
        expect(screen.getByText(/Cultural Fest/i)).toBeInTheDocument()
      })
    })
  })

  describe('Data Integrity Regression Tests', () => {
    it('should maintain data structure integrity', () => {
      const events = getEvents()
      events.forEach(event => {
        expect(event).toHaveProperty('id')
        expect(event).toHaveProperty('title')
        expect(event).toHaveProperty('date')
        expect(event).toHaveProperty('capacity')
        expect(Array.isArray(event.participants)).toBe(true)
        expect(Array.isArray(event.feedback)).toBe(true)
        expect(typeof event.checkIns).toBe('number')
        expect(typeof event.registered).toBe('number')
      })
    })

    it('should maintain user data structure integrity', () => {
      const users = getUsers()
      users.forEach(user => {
        expect(user).toHaveProperty('id')
        expect(user).toHaveProperty('email')
        expect(user).toHaveProperty('password')
        expect(user).toHaveProperty('role')
        expect(user).toHaveProperty('name')
      })
    })

    it('should handle missing data gracefully', () => {
      // Clear events
      saveEvents([])
      const events = getEvents()
      expect(Array.isArray(events)).toBe(true)
      expect(events.length).toBe(0)
    })
  })

  describe('Role-Based Access Regression Tests', () => {
    it('should maintain admin role access', async () => {
      const user = userEvent.setup()
      render(
        <MemoryRouter initialEntries={['/login']}>
          <App />
        </MemoryRouter>
      )

      // Login as admin
      const emailInput = screen.getByRole('textbox', { name: /email/i })
      const passwordInput = screen.getByLabelText(/password/i)
      await user.type(emailInput, 'admin@college.edu')
      await user.type(passwordInput, 'admin123')
      await user.click(screen.getByRole('button', { name: /sign in/i }))

      await waitFor(() => {
        expect(screen.getByText(/admin access/i)).toBeInTheDocument()
      })
    })

    it('should maintain organizer role access', async () => {
      const user = userEvent.setup()
      render(
        <MemoryRouter initialEntries={['/login']}>
          <App />
        </MemoryRouter>
      )

      // Login as organizer
      const emailInput = screen.getByRole('textbox', { name: /email/i })
      const passwordInput = screen.getByLabelText(/password/i)
      await user.type(emailInput, 'organizer@college.edu')
      await user.type(passwordInput, 'organizer123')
      await user.click(screen.getByRole('button', { name: /sign in/i }))

      await waitFor(() => {
        expect(screen.getByText(/organizer dashboard/i)).toBeInTheDocument()
      })
    })
  })

  describe('Edge Cases Regression Tests', () => {
    it('should handle empty event list', () => {
      saveEvents([])
      const events = getEvents()
      expect(events.length).toBe(0)
    })

    it('should handle invalid event ID gracefully', () => {
      const result = addParticipant(99999, { userId: 1, email: 'test@test.com', name: 'Test' })
      // Should not throw error
      expect(result).toBeUndefined()
    })

    it('should handle special characters in search', async () => {
      const user = userEvent.setup()
      render(
        <MemoryRouter initialEntries={['/login']}>
          <App />
        </MemoryRouter>
      )

      // Login
      const emailInput = screen.getByRole('textbox', { name: /email/i })
      const passwordInput = screen.getByLabelText(/password/i)
      await user.type(emailInput, 'student@college.edu')
      await user.type(passwordInput, 'student123')
      await user.click(screen.getByRole('button', { name: /sign in/i }))

      await waitFor(() => {
        expect(screen.getByRole('heading', { name: /upcoming events/i })).toBeInTheDocument()
      })

      // Search with special characters
      const searchInput = screen.getByPlaceholderText(/search by title/i)
      await user.type(searchInput, '@#$%')

      // Should not crash
      expect(screen.getByRole('heading', { name: /upcoming events/i })).toBeInTheDocument()
    })
  })
})

