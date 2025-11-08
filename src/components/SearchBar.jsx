import React from 'react'

export default function SearchBar({ query, setQuery, tag, setTag }) {
  return (
    <div className="searchbar card">
      <input
        placeholder="Search by title, organizer or location..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        aria-label="search-input"
      />
      <select value={tag} onChange={(e) => setTag(e.target.value)} aria-label="tag-filter">
        <option value="">All types</option>
        <option value="workshop">Workshop</option>
        <option value="fest">Fest</option>
        <option value="talk">Talk</option>
        <option value="business">Business</option>
        <option value="cultural">Cultural</option>
        <option value="tech">Tech</option>
      </select>
    </div>
  )
}
