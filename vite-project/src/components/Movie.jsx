import React, { useState } from 'react'

const OMDB_KEY = 'ea1bf7a6'

const Movie = () => {
  const [query, setQuery] = useState('')
  const [movie, setMovie] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  const searchMovie = () => {
    if (!query.trim()) return
    setLoading(true)
    setError(null)
    setMovie(null)
    fetch(`https://www.omdbapi.com/?t=${encodeURIComponent(query)}&apikey=${OMDB_KEY}`)
      .then(res => res.json())
      .then(d => {
        setLoading(false)
        if (d.Response === 'False') { setError(d.Error || 'Movie not found'); setMovie(null) }
        else { setMovie(d); setError(null) }
      })
      .catch(() => { setLoading(false); setError('Failed to fetch movie data') })
  }

  const handleKey = e => { if (e.key === 'Enter') searchMovie() }

  const ratingColor = r => {
    const n = parseFloat(r)
    if (n >= 8) return '#4ade80'
    if (n >= 6) return '#facc15'
    return '#f87171'
  }

  return (
    <div style={{ background: 'var(--bg-primary)', minHeight: '100vh' }}>
      <div className="container py-5">

        {/* Header */}
        <div className="text-center mb-5">
          <div style={{ fontSize: '3.5rem' }}>🎬</div>
          <h2 className="section-title mt-2">Movie Explorer</h2>
          <p className="section-subtitle">Search any movie and get full details instantly</p>
        </div>

        {/* Search */}
        <div className="row justify-content-center mb-5">
          <div className="col-12 col-md-8 col-lg-6">
            <div className="dark-card p-4">
              <label className="mb-2" style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: 500 }}>
                <i className="bi bi-search me-1"></i>Movie Title
              </label>
              <div className="input-group">
                <input
                  type="text"
                  className="form-control py-3"
                  placeholder="e.g. Inception, Interstellar, Avengers..."
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  onKeyDown={handleKey}
                />
                <button
                  className="btn btn-accent px-4"
                  onClick={searchMovie}
                  disabled={loading}
                >
                  {loading
                    ? <span className="spinner-border spinner-border-sm"></span>
                    : <><i className="bi bi-film me-1"></i>Search</>
                  }
                </button>
              </div>
              <p className="mt-2 mb-0" style={{ color: 'var(--text-secondary)', fontSize: '0.78rem' }}>
                Press Enter or click Search
              </p>
            </div>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="row justify-content-center">
            <div className="col-12 col-md-8 col-lg-6">
              <div
                className="p-3 rounded-3 text-center"
                style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', color: '#f87171' }}
              >
                <i className="bi bi-exclamation-triangle me-2"></i>{error}
              </div>
            </div>
          </div>
        )}

        {/* Movie Result */}
        {movie && (
          <div className="row justify-content-center">
            <div className="col-12 col-lg-10">
              <div className="dark-card overflow-hidden">
                <div className="row g-0">

                  {/* Poster */}
                  <div className="col-md-4" style={{ maxHeight: '500px', overflow: 'hidden' }}>
                    <img
                      src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450/1c1c1c/555?text=No+Poster'}
                      alt={movie.Title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    />
                  </div>

                  {/* Details */}
                  <div className="col-md-8 p-4 p-md-5 d-flex flex-column justify-content-between">
                    <div>
                      {/* Title + year */}
                      <div className="d-flex flex-wrap align-items-start gap-2 mb-3">
                        <h3 className="fw-bold mb-0" style={{ color: '#fff', fontSize: '1.6rem', letterSpacing: '-0.5px' }}>
                          {movie.Title}
                        </h3>
                        <span className="badge-grey align-self-center">{movie.Year}</span>
                      </div>

                      {/* Genre + Rating */}
                      <div className="d-flex flex-wrap gap-2 mb-4">
                        {movie.Genre?.split(',').map(g => (
                          <span key={g} className="badge-grey">{g.trim()}</span>
                        ))}
                        {movie.Rated && movie.Rated !== 'N/A' && (
                          <span className="badge-grey">{movie.Rated}</span>
                        )}
                      </div>

                      {/* Plot */}
                      <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.8, marginBottom: '1.5rem' }}>
                        {movie.Plot}
                      </p>

                      {/* Info grid */}
                      <div className="row g-3 mb-4">
                        {[
                          { icon: 'bi-person-video2', label: 'Director', val: movie.Director },
                          { icon: 'bi-people', label: 'Actors', val: movie.Actors },
                          { icon: 'bi-clock', label: 'Runtime', val: movie.Runtime },
                          { icon: 'bi-translate', label: 'Language', val: movie.Language },
                        ].filter(i => i.val && i.val !== 'N/A').map(item => (
                          <div key={item.label} className="col-12 col-sm-6">
                            <div className="p-3 rounded-3" style={{ background: 'var(--grey-100)', border: '1px solid var(--border-color)' }}>
                              <small style={{ color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>
                                <i className={`bi ${item.icon} me-1`} style={{ color: 'var(--accent)' }}></i>{item.label}
                              </small>
                              <span style={{ color: 'var(--text-primary)', fontSize: '0.88rem', fontWeight: 500 }}>{item.val}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* IMDB Rating */}
                    {movie.imdbRating && movie.imdbRating !== 'N/A' && (
                      <div className="d-flex align-items-center gap-3 p-3 rounded-3" style={{ background: 'var(--grey-100)', border: '1px solid var(--border-color)' }}>
                        <span style={{ fontSize: '1.5rem' }}>⭐</span>
                        <div>
                          <small style={{ color: 'var(--text-secondary)', display: 'block' }}>IMDB Rating</small>
                          <span style={{ fontSize: '1.6rem', fontWeight: 800, color: ratingColor(movie.imdbRating) }}>
                            {movie.imdbRating}
                          </span>
                          <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}> / 10</span>
                          {movie.imdbVotes && movie.imdbVotes !== 'N/A' && (
                            <span style={{ color: 'var(--text-secondary)', fontSize: '0.78rem', marginLeft: '8px' }}>
                              ({movie.imdbVotes} votes)
                            </span>
                          )}
                        </div>
                      </div>
                    )}

                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Default prompt */}
        {!movie && !error && !loading && (
          <div className="text-center py-5">
            <div style={{ fontSize: '4rem', opacity: 0.3 }}>🎬</div>
            <p className="mt-3" style={{ color: 'var(--text-secondary)' }}>Search for a movie to see its details here</p>
          </div>
        )}

      </div>
    </div>
  )
}

export default Movie