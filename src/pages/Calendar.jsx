import React, { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { getEvents } from '../utils/storage.js'
import { 
  startOfMonth, 
  endOfMonth, 
  startOfWeek, 
  endOfWeek, 
  eachDayOfInterval,
  format,
  isSameMonth,
  isToday,
  addMonths,
  subMonths
} from 'date-fns'

function groupByDate(events) {
  return events.reduce((acc, ev) => {
    const key = ev.date
    if (!acc[key]) acc[key] = []
    acc[key].push(ev)
    return acc
  }, {})
}

export default function Calendar() {
  const [view, setView] = useState('calendar') // 'calendar' | 'list'
  const [currentMonth, setCurrentMonth] = useState(new Date())
  const events = getEvents().sort((a,b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time))
  const byDate = useMemo(() => groupByDate(events), [events])
  const dates = Object.keys(byDate).sort()

  // Get calendar days for current month
  const monthStart = startOfMonth(currentMonth)
  const monthEnd = endOfMonth(currentMonth)
  const calendarStart = startOfWeek(monthStart, { weekStartsOn: 0 }) // Sunday
  const calendarEnd = endOfWeek(monthEnd, { weekStartsOn: 0 })
  const calendarDays = eachDayOfInterval({ start: calendarStart, end: calendarEnd })

  const monthName = format(currentMonth, 'MMMM yyyy')

  const goToPreviousMonth = () => {
    setCurrentMonth(subMonths(currentMonth, 1))
  }

  const goToNextMonth = () => {
    setCurrentMonth(addMonths(currentMonth, 1))
  }

  const goToToday = () => {
    setCurrentMonth(new Date())
  }

  const getEventsForDate = (date) => {
    const dateStr = format(date, 'yyyy-MM-dd')
    return byDate[dateStr] || []
  }

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

  return (
    <div>
      <div className="row" style={{justifyContent:'space-between', alignItems:'center', marginBottom: '20px'}}>
        <h2>Event Calendar</h2>
        <div className="row" style={{gap:8}}>
          <button 
            className={view==='calendar'?'primary':''} 
            onClick={() => setView('calendar')}
          >
            Calendar
          </button>
          <button 
            className={view==='list'?'primary':''} 
            onClick={() => setView('list')}
          >
            List
          </button>
        </div>
      </div>

      {view === 'calendar' && (
        <div className="card" style={{ padding: '20px' }}>
          {/* Month Navigation */}
          <div className="row" style={{justifyContent:'space-between', alignItems:'center', marginBottom: '20px'}}>
            <button className="ghost" onClick={goToPreviousMonth}>← Previous</button>
            <h3 style={{ margin: 0, textAlign: 'center' }}>{monthName}</h3>
            <div className="row" style={{ gap: '8px' }}>
              <button className="ghost" onClick={goToToday}>Today</button>
              <button className="ghost" onClick={goToNextMonth}>Next →</button>
            </div>
          </div>

          {/* Calendar Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(7, 1fr)',
            gap: '8px',
            width: '100%'
          }}>
            {/* Week Day Headers */}
            {weekDays.map(day => (
              <div 
                key={day} 
                style={{
                  padding: '12px',
                  textAlign: 'center',
                  fontWeight: 'bold',
                  fontSize: '0.9em',
                  color: 'var(--text-2)',
                  borderBottom: '2px solid var(--border)'
                }}
              >
                {day}
              </div>
            ))}

            {/* Calendar Days */}
            {calendarDays.map((day, idx) => {
              const dayEvents = getEventsForDate(day)
              const isCurrentMonth = isSameMonth(day, currentMonth)
              const isTodayDate = isToday(day)
              const dayNumber = format(day, 'd')
              const dateStr = format(day, 'yyyy-MM-dd')

              return (
                <div
                  key={idx}
                  style={{
                    minHeight: '100px',
                    padding: '8px',
                    border: '1px solid var(--border)',
                    borderRadius: '4px',
                    backgroundColor: isCurrentMonth 
                      ? (isTodayDate ? 'var(--accent-1)' : 'var(--bg)')
                      : 'var(--bg-2)',
                    opacity: isCurrentMonth ? 1 : 0.4,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '4px',
                    cursor: dayEvents.length > 0 ? 'pointer' : 'default'
                  }}
                  onClick={() => dayEvents.length > 0 && setView('list')}
                >
                  <div style={{
                    fontWeight: isTodayDate ? 'bold' : 'normal',
                    fontSize: '0.9em',
                    color: isTodayDate ? 'var(--accent-2)' : 'var(--text)',
                    marginBottom: '4px'
                  }}>
                    {dayNumber}
                  </div>
                  
                  {/* Events on this day */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', flex: 1 }}>
                    {dayEvents.slice(0, 3).map(ev => (
                      <Link
                        key={ev.id}
                        to={`/events/${ev.id}`}
                        onClick={(e) => e.stopPropagation()}
                        style={{
                          fontSize: '0.75em',
                          padding: '4px 6px',
                          backgroundColor: 'var(--accent-2)',
                          color: 'white',
                          borderRadius: '3px',
                          textDecoration: 'none',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                          display: 'block'
                        }}
                        title={ev.title}
                      >
                        {ev.time} {ev.title}
                      </Link>
                    ))}
                    {dayEvents.length > 3 && (
                      <div style={{
                        fontSize: '0.7em',
                        color: 'var(--text-2)',
                        padding: '2px 4px'
                      }}>
                        +{dayEvents.length - 3} more
                      </div>
                    )}
                    {dayEvents.length === 0 && isCurrentMonth && (
                      <div style={{
                        fontSize: '0.7em',
                        color: 'var(--text-2)',
                        fontStyle: 'italic',
                        opacity: 0.5
                      }}>
                        No events
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>

          {/* Legend */}
          <div style={{ marginTop: '20px', padding: '12px', background: 'var(--bg-2)', borderRadius: '8px', fontSize: '0.85em' }}>
            <strong>Legend:</strong>
            <div className="row" style={{ gap: '16px', marginTop: '8px', flexWrap: 'wrap' }}>
              <div className="row" style={{ gap: '8px', alignItems: 'center' }}>
                <div style={{ width: '20px', height: '20px', backgroundColor: 'var(--accent-1)', borderRadius: '4px' }}></div>
                <span>Today</span>
              </div>
              <div className="row" style={{ gap: '8px', alignItems: 'center' }}>
                <div style={{ width: '20px', height: '20px', backgroundColor: 'var(--accent-2)', borderRadius: '4px' }}></div>
                <span>Events</span>
              </div>
              <div className="row" style={{ gap: '8px', alignItems: 'center' }}>
                <div style={{ width: '20px', height: '20px', border: '1px solid var(--border)', borderRadius: '4px', opacity: 0.4 }}></div>
                <span>Other Month</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {view === 'list' && (
        <div className="grid">
          {dates.map(d => (
            <div key={d} className="card">
              <h3 style={{marginTop:0}}>{d}</h3>
              <ul>
                {byDate[d].map(ev => (
                  <li key={ev.id}>
                    <Link to={`/events/${ev.id}`}>{ev.time} – {ev.title}</Link>
                    <span className="badge" style={{marginLeft:8}}>{ev.location}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}





