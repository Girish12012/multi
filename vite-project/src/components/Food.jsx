import React, { useState, useEffect } from 'react'

const Meal = () => {
  const [data, setData] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedMeal, setSelectedMeal] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    fetch('https://www.themealdb.com/api/json/v1/1/search.php?f=a')
      .then(res => res.json())
      .then(res => { setData(res.meals || []); setLoading(false) })
      .catch(err => { console.log(err); setLoading(false) })
  }, [])

  const categories = ['All', ...new Set(data.map(item => item.strCategory))]

  const filteredData = data.filter(item => {
    const matchesSearch = item.strMeal.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'All' || item.strCategory === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div style={{ background: 'var(--bg-primary)', minHeight: '100vh' }}>
      <div className="container py-5">

        {/* Header */}
        <div className="mb-5 text-center">
          <div className="mb-2" style={{ fontSize: '3rem' }}>🍲</div>
          <h2 className="section-title">Recipe Finder</h2>
          <p className="section-subtitle">Discover delicious meals from around the world</p>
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
                placeholder="Search meal..."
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
              {categories.map(cat => <option key={cat}>{cat}</option>)}
            </select>
          </div>
        </div>

        {/* Count */}
        <p className="mb-4" style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
          Showing <strong style={{ color: '#fff' }}>{filteredData.length}</strong> results
        </p>

        {/* Loading */}
        {loading && (
          <div className="text-center py-5">
            <div className="spinner-border" style={{ color: 'var(--accent)' }} role="status"></div>
            <p className="mt-3" style={{ color: 'var(--text-secondary)' }}>Loading recipes...</p>
          </div>
        )}

        {/* Cards */}
        {!loading && (
          <div className="row g-4">
            {filteredData.map(item => (
              <div key={item.idMeal} className="col-12 col-sm-6 col-md-4 col-lg-3">
                <div className="dark-card h-100 overflow-hidden">
                  <div style={{ position: 'relative', overflow: 'hidden' }}>
                    <img
                      src={item.strMealThumb}
                      alt={item.strMeal}
                      style={{ width: '100%', height: '190px', objectFit: 'cover', display: 'block', transition: 'transform 0.3s' }}
                      onMouseOver={e => e.target.style.transform = 'scale(1.05)'}
                      onMouseOut={e => e.target.style.transform = 'scale(1)'}
                    />
                    <span
                      className="badge-grey"
                      style={{ position: 'absolute', top: '10px', left: '10px' }}
                    >
                      {item.strCategory}
                    </span>
                  </div>
                  <div className="p-3 d-flex flex-column" style={{ gap: '0.5rem' }}>
                    <h6 className="fw-semibold mb-0" style={{ color: 'var(--text-primary)', fontSize: '0.9rem' }}>
                      {item.strMeal}
                    </h6>
                    <p className="mb-0" style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>
                      <i className="bi bi-geo-alt me-1"></i>{item.strArea || 'World'}
                    </p>
                    <button
                      className="btn btn-accent w-100 mt-2 py-2"
                      data-bs-toggle="modal"
                      data-bs-target="#mealModal"
                      onClick={() => setSelectedMeal(item)}
                      style={{ fontSize: '0.85rem' }}
                    >
                      <i className="bi bi-book-open me-2"></i>View Recipe
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {filteredData.length === 0 && !loading && (
              <div className="col-12 text-center py-5">
                <div style={{ fontSize: '3rem' }}>🔍</div>
                <p className="mt-3" style={{ color: 'var(--text-secondary)' }}>No meals found. Try a different search.</p>
              </div>
            )}
          </div>
        )}

        {/* Modal */}
        <div className="modal fade" id="mealModal" tabIndex="-1">
          <div className="modal-dialog modal-lg modal-dialog-scrollable">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title fw-bold">{selectedMeal?.strMeal}</h5>
                <button className="btn-close" data-bs-dismiss="modal"></button>
              </div>
              <div className="modal-body">
                {selectedMeal && (
                  <>
                    <img
                      src={selectedMeal.strMealThumb}
                      alt=""
                      className="img-fluid rounded-3 mb-4"
                      style={{ width: '100%', maxHeight: '300px', objectFit: 'cover' }}
                    />
                    <div className="d-flex flex-wrap gap-2 mb-4">
                      <span className="badge-grey"><i className="bi bi-tag me-1"></i>{selectedMeal.strCategory}</span>
                      <span className="badge-grey"><i className="bi bi-geo-alt me-1"></i>{selectedMeal.strArea}</span>
                    </div>
                    <h6 className="fw-bold mb-3" style={{ color: 'var(--text-primary)' }}>
                      <i className="bi bi-journal-text me-2" style={{ color: 'var(--accent)' }}></i>Instructions
                    </h6>
                    <pre style={{ whiteSpace: 'pre-wrap', color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.8, background: 'var(--grey-100)', padding: '1rem', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                      {selectedMeal.strInstructions}
                    </pre>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Meal
