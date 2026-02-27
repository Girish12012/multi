import React from 'react'
import { Link } from 'react-router-dom'

const features = [
  {
    path: '/Weather',
    icon: '',
    iconBg: 'rgba(0, 212, 255, 0.15)',
    iconColor: '#00d4ff',
    title: 'Climate Lens',
    desc: 'Track real-time weather insights across the globe. Instant temperature updates, humidity levels, wind speed and atmospheric conditions — beautifully displayed.',
    badge: 'Live Weather Engine',
  },
  {
    path: '/Food',
    icon: '',
    iconBg: 'rgba(255, 99, 132, 0.15)',
    iconColor: '#ff6384',
    title: 'Culinary Vault',
    desc: 'Unlock thousands of curated recipes from around the world. Search, filter, and dive into step-by-step cooking instructions effortlessly.',
    badge: 'Global Recipe Data',
  },
  {
    path: '/Movie',
    icon: '',
    iconBg: 'rgba(153, 102, 255, 0.15)',
    iconColor: '#9966ff',
    title: 'Cinema Scope',
    desc: 'Explore movies with detailed insights — posters, ratings, genre, cast, storyline and more. Your personal movie intelligence dashboard.',
    badge: 'Entertainment API',
  },
  {
    path: '/Product',
    icon: '',
    iconBg: 'rgba(0, 200, 83, 0.15)',
    iconColor: '#00c853',
    title: 'Smart Market',
    desc: 'Browse digital product collections with smart filtering and seamless navigation. Built for speed, clarity, and simplicity.',
    badge: 'Product Data Stream',
  },
]

export default function Home() {
  return (
    <>
      {/* ── Hero Section ── */}
      <section className="hero-section">
        <div className="container">
          <div className="row align-items-center gy-5">

            <div className="col-lg-7">
              <span
                className="badge mb-4 px-3 py-2"
                style={{
                  background: 'rgba(0, 212, 255, 0.1)',
                  color: '#00d4ff',
                  fontSize: '0.8rem',
                  borderRadius: '50px',
                  border: '1px solid #00d4ff'
                }}
              >
                ⚡ Unified Data Experience
              </span>

              <h1 className="hero-title mb-4">
                Welcome to <span style={{ color: '#00d4ff' }}>DataSphere</span><br />
                Where APIs Come Alive
              </h1>

              <p className="hero-subtitle mb-5" style={{ maxWidth: '520px' }}>
                DataSphere transforms multiple APIs into one powerful digital ecosystem. 
                Weather analytics, smart recipes, cinematic exploration and product intelligence — 
                all inside a sleek developer-crafted interface.
              </p>

              <div className="d-flex flex-wrap gap-3">
                <Link to="/Weather" className="btn btn-accent px-4 py-2">
                   Launch Dashboard
                </Link>
                <a
                  href="#features"
                  className="btn btn-outline-accent px-4 py-2"
                >
                   Discover Modules
                </a>
              </div>
            </div>

            <div className="col-lg-5 d-none d-lg-flex justify-content-center">
              <div className="row g-3" style={{ width: '360px' }}>
                {features.map((f) => (
                  <div key={f.path} className="col-6">
                    <div
                      className="p-3 rounded-3"
                      style={{
                        background: 'var(--bg-card)',
                        border: '1px solid var(--border-color)',
                      }}
                    >
                      <div style={{ fontSize: '1.8rem' }}>{f.icon}</div>
                      <div className="fw-semibold mt-2" style={{ fontSize: '0.85rem' }}>
                        {f.title}
                      </div>
                      <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
                        {f.badge}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── Stats Section ── */}
      <section style={{ background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border-color)' }}>
        <div className="container py-4">
          <div className="row text-center gy-3">
            {[
              { val: '4+', label: 'Integrated Modules' },
              { val: '10K+', label: 'Data Records' },
              { val: 'Live Sync', label: 'Real-Time Updates' },
              { val: '100%', label: 'Responsive Design' },
            ].map((s) => (
              <div key={s.label} className="col-6 col-md-3">
                <div className="fw-800 fs-4" style={{ color: '#fff', fontWeight: 800 }}>
                  {s.val}
                </div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features Section ── */}
      <section id="features" style={{ paddingTop: '5rem', paddingBottom: '5rem' }}>
        <div className="container">

          <div className="text-center mb-5">
            <h2 className="section-title">Explore The Modules</h2>
            <p className="section-subtitle mt-2">
              Four intelligent systems. One seamless interface.
            </p>
          </div>

          <div className="row g-4">
            {features.map((f) => (
              <div key={f.path} className="col-12 col-sm-6 col-xl-3">
                <Link to={f.path} className="feature-card text-decoration-none" style={{ color: 'inherit' }}>

                  <div className="feature-icon" style={{ background: f.iconBg }}>
                    <span>{f.icon}</span>
                  </div>

                  <h5 className="fw-700 mb-2">{f.title}</h5>

                  <p style={{
                    color: 'var(--text-secondary)',
                    fontSize: '0.9rem',
                    lineHeight: 1.7,
                    marginBottom: '1.5rem'
                  }}>
                    {f.desc}
                  </p>

                  <div className="d-flex align-items-center justify-content-between mt-auto">
                    <span className="badge-grey">{f.badge}</span>
                    <span style={{ color: '#00d4ff', fontSize: '0.85rem', fontWeight: 600 }}>
                      Open Module →
                    </span>
                  </div>

                </Link>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ── Footer ── */}
      <footer style={{
        background: 'var(--bg-secondary)',
        borderTop: '1px solid var(--border-color)',
        padding: '1.5rem 0'
      }}>
        <div className="container text-center" style={{
          color: 'var(--text-secondary)',
          fontSize: '0.85rem'
        }}>
          Created by Girish Kumar
        </div>
      </footer>
    </>
  )
}