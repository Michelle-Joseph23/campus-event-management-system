// User storage utility - follows SRP (Single Responsibility)
// Manages user data persistence (can be swapped for API calls later)

const USERS_KEY = 'cem_users_v1'

// Default users to seed on first load
const defaultUsers = [
  { 
    id: 1,
    email: 'student@college.edu', 
    password: 'student123', 
    role: 'student', 
    name: 'Student User',
    createdAt: Date.now()
  },
  { 
    id: 2,
    email: 'admin@college.edu', 
    password: 'admin123', 
    role: 'admin', 
    name: 'Admin User',
    createdAt: Date.now()
  },
  { 
    id: 3,
    email: 'organizer@college.edu', 
    password: 'organizer123', 
    role: 'organizer', 
    name: 'Event Organizer',
    createdAt: Date.now()
  }
]

export function seedUsersIfEmpty() {
  const current = window.localStorage.getItem(USERS_KEY)
  if (!current) {
    window.localStorage.setItem(USERS_KEY, JSON.stringify(defaultUsers))
  }
}

export function getUsers() {
  const raw = window.localStorage.getItem(USERS_KEY)
  try {
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function saveUsers(users) {
  window.localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

export function getUserByEmail(email) {
  return getUsers().find(u => u.email.toLowerCase() === email.toLowerCase())
}

export function getUserById(id) {
  return getUsers().find(u => u.id === id)
}

export function addUser(userData) {
  const users = getUsers()
  // Check if email already exists
  if (getUserByEmail(userData.email)) {
    return { success: false, error: 'Email already registered' }
  }

  // Generate new ID
  const maxId = users.length > 0 ? Math.max(...users.map(u => u.id || 0)) : 0
  const newUser = {
    ...userData,
    id: maxId + 1,
    role: userData.role || 'student', // Default role
    createdAt: Date.now()
  }

  const updated = [...users, newUser]
  saveUsers(updated)
  return { success: true, user: newUser }
}

export function updateUser(userId, updates) {
  const users = getUsers().map(u => 
    u.id === userId ? { ...u, ...updates } : u
  )
  saveUsers(users)
}

export function deleteUser(userId) {
  const users = getUsers().filter(u => u.id !== userId)
  saveUsers(users)
}

