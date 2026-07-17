import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import * as BooksAPI from './services/BooksAPI.js';
import HomePage from './pages/HomePage.js';
import SearchPage from './pages/SearchPage.js';
import './App.css';

function App() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    BooksAPI.getAll().then(setBooks);
  }, []);

  return (
    <Routes>
      <Route path="/" element={<HomePage books={books} />} />
      <Route path="/search" element={<SearchPage />} />
    </Routes>
  );
}

export default App;
