import { useState } from 'react'
import { Routes, Route } from 'react-router-dom';
import './App.css'
import ProductSelection from './Components/ProductSelection'
import LandingPage from './Components/LandingPage'

function App() {
  return (
    <Routes>
      <Route path='/' element={<LandingPage />} />
      <Route path='/products' element={<ProductSelection />} />
    </Routes>
  )
} 

export default App
