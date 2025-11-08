import { parseISO, formatISO } from 'date-fns'

// Simple initial seed — will be written to localStorage on first load.
// All dates are in November and December 2025
export const initialEvents = [
  {
    id: 1,
    title: 'AI & Cloud Workshop',
    date: '2025-11-15',
    time: '14:00',
    location: 'CSE Seminar Hall',
    organizer: 'Student Council – Tech',
    organizerEmail: 'organizer@college.edu', // Link to organizer user
    description: 'Hands-on session covering serverless, MLOps, and prompt engineering. Bring your laptop.',
    capacity: 100,
    registered: 23,
    tags: ['workshop', 'tech']
  },
  {
    id: 2,
    title: 'Cultural Fest – Rhythm 2025',
    date: '2025-11-28',
    time: '18:30',
    location: 'Open Air Theatre',
    organizer: 'Cultural Club',
    organizerEmail: 'organizer@college.edu',
    description: 'Music, dance, and food stalls. Open to all departments.',
    capacity: 500,
    registered: 217,
    tags: ['fest', 'cultural']
  },
  {
    id: 3,
    title: 'Entrepreneurship Talk with Alumni',
    date: '2025-12-05',
    time: '11:00',
    location: 'MBA Auditorium',
    organizer: 'E-Cell',
    organizerEmail: 'organizer@college.edu',
    description: 'Founders share their journey and Q&A for student startups.',
    capacity: 200,
    registered: 87,
    tags: ['talk', 'business']
  },
  {
    id: 4,
    title: 'Hackathon 2025 – Code for Change',
    date: '2025-12-10',
    time: '09:00',
    location: 'Computer Lab Block A',
    organizer: 'Tech Club',
    organizerEmail: 'organizer@college.edu',
    description: '48-hour coding competition. Teams of 2-4 members. Prizes for top 3 teams. Registration closes Dec 5.',
    capacity: 150,
    registered: 45,
    tags: ['competition', 'tech', 'hackathon']
  },
  {
    id: 5,
    title: 'Career Fair & Networking Event',
    date: '2025-12-15',
    time: '10:00',
    location: 'Main Auditorium & Lobby',
    organizer: 'Placement Cell',
    organizerEmail: 'organizer@college.edu',
    description: 'Meet recruiters from top companies. Bring your resume. Dress code: Business casual.',
    capacity: 300,
    registered: 189,
    tags: ['career', 'networking', 'placement']
  }
]
