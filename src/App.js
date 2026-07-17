import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage.js'
import SearchPage from './pages/SearchPage.js'
import './App.css'

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/search" element={<SearchPage />} />
    </Routes>
  )
}

export default App
