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

  function handleShelfChange(book, shelf) {
    BooksAPI.update(book, shelf).then(() => {
      setBooks((prevBooks) => {
        const rest = prevBooks.filter((b) => b.id !== book.id);
        return shelf === 'none' ? rest : [...rest, { ...book, shelf }];
      });
    });
  }

  return (
    <Routes>
      <Route
        path="/"
        element={<HomePage books={books} onShelfChange={handleShelfChange} />}
      />
      <Route
        path="/search"
        element={<SearchPage books={books} onShelfChange={handleShelfChange} />}
      />
    </Routes>
  );
}

export default App;
