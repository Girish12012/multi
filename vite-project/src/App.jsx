import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Food from './components/Food'
import Navbar from './components/Navbar'
import Product from './components/Product'
import Weather from './components/Weather'
import Movie from './components/Movie'
import Home from './components/Home'

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Food" element={<Food />} />
        <Route path="/Weather" element={<Weather />} />
        <Route path="/Movie" element={<Movie />} />
        <Route path="/Product" element={<Product />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
