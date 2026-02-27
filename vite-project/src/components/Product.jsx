import React, { useState, useEffect } from 'react'

const Product = () => {
  const [data, setData] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    fetch('https://fakestoreapi.com/products')
      .then(res => res.json())
      .then(res => { setData(res); setLoading(false) })
      .catch(err => { console.log(err); setLoading(false) })
  }, [])

  const categories = ['All', ...new Set(data.map(item => item.category))]

  const filteredData = data.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div style={{ background: 'var(--bg-primary)', minHeight: '100vh' }}>
      <div className="container py-5">

        {/* Header */}
        <div className="text-center mb-5">
          <div style={{ fontSize: '3rem' }}>🛍</div>
          <h2 className="section-title mt-2">Product Store</h2>
          <p className="section-subtitle">Browse our curated product catalogue</p>
        </div>

        {/* Search + Filter */}
        <div className="row mb-4 g-3">
          <div className="col-md-8">
            <div className="input-group">
              <span className="input-group-text" style={{ background: 'var(--grey-100)', border: '1px solid var(--border-color)', color: 'var(--text-secondary)' }}>
                <i className="bi bi-search"></i>
              </span>
              <input
                type="text"
                className="form-control"
                placeholder="Search products..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <div className="col-md-4">
            <select
              className="form-select"
              value={selectedCategory}
              onChange={e => setSelectedCategory(e.target.value)}
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Count */}
        <p className="mb-4" style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
          Showing <strong style={{ color: '#fff' }}>{filteredData.length}</strong> products
        </p>

        {/* Loading */}
        {loading && (
          <div className="text-center py-5">
            <div className="spinner-border" style={{ color: 'var(--accent)' }} role="status"></div>
            <p className="mt-3" style={{ color: 'var(--text-secondary)' }}>Loading products...</p>
          </div>
        )}

        {/* Products Grid */}
        {!loading && (
          <div className="row g-4">
            {filteredData.length > 0 ? (
              filteredData.map(item => (
                <div key={item.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
                  <div className="dark-card h-100 p-3 d-flex flex-column">

                    {/* Image */}
                    <div
                      className="d-flex justify-content-center align-items-center mb-3 rounded-3 p-3"
                      style={{ height: '160px', background: 'var(--grey-100)', border: '1px solid var(--border-color)' }}
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }}
                      />
                    </div>

                    {/* Category badge */}
                    <span className="badge-grey mb-2" style={{ display: 'inline-block', width: 'fit-content' }}>
                      {item.category}
                    </span>

                    {/* Title */}
                    <p
                      className="fw-semibold mb-2"
                      title={item.title}
                      style={{
                        color: 'var(--text-primary)',
                        fontSize: '0.88rem',
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                        lineHeight: 1.5,
                        minHeight: '2.7rem',
                      }}
                    >
                      {item.title}
                    </p>

                    {/* Rating */}
                    {item.rating && (
                      <p className="mb-3" style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                        ⭐ {item.rating.rate} <span style={{ color: 'var(--grey-400)' }}>({item.rating.count} reviews)</span>
                      </p>
                    )}

                    {/* Price button */}
                    <div className="mt-auto">
                      <button className="btn btn-accent w-100 py-2" style={{ fontSize: '0.9rem' }}>
                        <i className="bi bi-bag-plus me-2"></i>${item.price}
                      </button>
                    </div>

                  </div>
                </div>
              ))
            ) : (
              <div className="col-12 text-center py-5">
                <div style={{ fontSize: '3rem' }}>🔍</div>
                <p className="mt-3" style={{ color: 'var(--text-secondary)' }}>No products found. Try a different search.</p>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  )
}

export default Product