import React from 'react'
import { Link, useLocation } from 'react-router-dom'

const Navbar = () => {
  const location = useLocation()

  const apis = [
    { path: '/Weather', label: 'Weather', icon: 'bi-cloud-sun' },
    { path: '/Food', label: 'Food / Recipes', icon: 'bi-egg-fried' },
    { path: '/Movie', label: 'Movies', icon: 'bi-film' },
    { path: '/Product', label: 'Products', icon: 'bi-bag' },
  ]

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top">
      <div className="container">

        {/* Brand */}
        <Link className="navbar-brand" to="/">
          <i className="bi bi-grid-3x3-gap-fill me-2" style={{ color: 'var(--accent)' }}></i>
          Multi<span>API</span> Hub
        </Link>

        {/* Toggler */}
        <button
          className="navbar-toggler border-0"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNav"
          aria-controls="mainNav"
          aria-expanded="false"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Nav links */}
        <div className="collapse navbar-collapse" id="mainNav">
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-1">

            <li className="nav-item">
              <Link
                className={`nav-link px-3 ${location.pathname === '/' ? 'active' : ''}`}
                to="/"
              >
                <i className="bi bi-house me-1"></i> Home
              </Link>
            </li>

            {/* Explore APIs Dropdown */}
            <li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle px-3"
                href="#"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                <i className="bi bi-layers me-1"></i> Explore APIs
              </a>
              <ul className="dropdown-menu dropdown-menu-end">
                {apis.map(({ path, label, icon }) => (
                  <li key={path}>
                    <Link
                      className={`dropdown-item py-2 ${location.pathname === path ? 'text-white fw-semibold' : ''}`}
                      to={path}
                    >
                      <i className={`bi ${icon} me-2`} style={{ color: 'var(--accent)' }}></i>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>

          </ul>
        </div>

      </div>
    </nav>
  )
}

export default Navbar
