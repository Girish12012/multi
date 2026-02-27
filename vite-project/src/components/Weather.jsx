import React, { useState } from 'react'

const apiKey = '78b3ac62e850ebe079446f9279f54f57'

const weatherIcon = (desc = '') => {
  const d = desc.toLowerCase()
  if (d.includes('clear')) return '☀️'
  if (d.includes('cloud')) return '☁️'
  if (d.includes('rain') || d.includes('drizzle')) return '🌧️'
  if (d.includes('thunder') || d.includes('storm')) return '⛈️'
  if (d.includes('snow')) return '❄️'
  if (d.includes('mist') || d.includes('fog') || d.includes('haze')) return '🌫️'
  return '🌤️'
}

const Weather = () => {
  const [city, setCity] = useState('')
  const [data, setData] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  const getWeather = () => {
    if (!city.trim()) return
    setLoading(true)
    setError(null)
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
      .then(res => res.json())
      .then(d => {
        setLoading(false)
        if (d.cod !== 200) { setError(d.message); setData(null) }
        else { setData(d); setError(null) }
      })
      .catch(() => { setLoading(false); setError('Failed to fetch weather data') })
  }

  const handleKey = e => { if (e.key === 'Enter') getWeather() }

  return (
    <div style={{ background: 'var(--bg-primary)', minHeight: '100vh' }}>
      <div className="container py-5">

        {/* Header */}
        <div className="text-center mb-5">
          <div style={{ fontSize: '3.5rem' }}>🌤</div>
          <h2 className="section-title mt-2">Weather App</h2>
          <p className="section-subtitle">Real-time weather data for any city worldwide</p>
        </div>

        {/* Search Card */}
        <div className="row justify-content-center">
          <div className="col-12 col-md-8 col-lg-6">

            <div className="dark-card p-4 mb-4">
              <label className="mb-2" style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: 500 }}>
                <i className="bi bi-geo-alt me-1"></i>Enter City Name
              </label>
              <div className="input-group">
                <input
                  type="text"
                  className="form-control py-3"
                  placeholder="e.g. Mumbai, London, New York..."
                  value={city}
                  onChange={e => setCity(e.target.value)}
                  onKeyDown={handleKey}
                />
                <button
                  className="btn btn-accent px-4"
                  onClick={getWeather}
                  disabled={loading}
                >
                  {loading
                    ? <span className="spinner-border spinner-border-sm"></span>
                    : <><i className="bi bi-search me-1"></i>Search</>
                  }
                </button>
              </div>
              <p className="mt-2 mb-0" style={{ color: 'var(--text-secondary)', fontSize: '0.78rem' }}>
                Press Enter or click Search
              </p>
            </div>

            {/* Error */}
            {error && (
              <div
                className="p-3 rounded-3 mb-4 text-center"
                style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', color: '#f87171' }}
              >
                <i className="bi bi-exclamation-triangle me-2"></i>{error}
              </div>
            )}

            {/* Weather Result */}
            {data && (
              <div className="dark-card p-4">
                {/* City + emoji */}
                <div className="text-center mb-4">
                  <div style={{ fontSize: '4rem' }}>{weatherIcon(data.weather[0].description)}</div>
                  <h3 className="fw-bold mt-2 mb-0" style={{ color: '#fff', fontSize: '1.8rem' }}>
                    {data.name}
                    <span className="ms-2" style={{ color: 'var(--text-secondary)', fontSize: '1rem', fontWeight: 400 }}>
                      {data.sys.country}
                    </span>
                  </h3>
                  <p className="text-capitalize mt-1 mb-0" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                    {data.weather[0].description}
                  </p>
                </div>

                {/* Temp */}
                <div className="text-center mb-4">
                  <span style={{ fontSize: '4rem', fontWeight: 800, color: '#fff', letterSpacing: '-2px' }}>
                    {Math.round(data.main.temp)}°
                  </span>
                  <span style={{ fontSize: '1.5rem', color: 'var(--accent)', fontWeight: 600 }}>C</span>
                </div>

                {/* Stats Grid */}
                <div className="row g-3">
                  {[
                    { icon: 'bi-droplet', label: 'Humidity', val: `${data.main.humidity}%` },
                    { icon: 'bi-thermometer-half', label: 'Feels Like', val: `${Math.round(data.main.feels_like)}°C` },
                    { icon: 'bi-wind', label: 'Wind Speed', val: `${data.wind.speed} m/s` },
                    { icon: 'bi-eye', label: 'Visibility', val: `${(data.visibility / 1000).toFixed(1)} km` },
                  ].map(s => (
                    <div key={s.label} className="col-6">
                      <div className="weather-stat-box text-center">
                        <i className={`bi ${s.icon} mb-1`} style={{ color: 'var(--accent)', fontSize: '1.2rem' }}></i>
                        <small>{s.label}</small>
                        <h6>{s.val}</h6>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  )
}

export default Weather
