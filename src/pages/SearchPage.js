import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import * as BooksAPI from '../services/BooksAPI.js';
import SearchBar from '../components/SearchBar.js';
import BookCard from '../components/BookCard.js';
import '../styles/search-page.css';

function SearchPage({ books, onShelfChange }) {
  const [results, setResults] = useState([]);
  const latestQuery = useRef('');

  function handleSearch(query) {
    latestQuery.current = query;

    const trimmedQuery = query.trim();
    if (!trimmedQuery) {
      setResults([]);
      return;
    }

    BooksAPI.search(trimmedQuery, 20).then((found) => {
      if (latestQuery.current !== query) return;
      setResults(found);
    });
  }

  // Derive each result's shelf from the live shared library on every render,
  // so a shelf change made anywhere is reflected here immediately, without
  // waiting on a re-search.
  const resultsWithShelf = results.map((book) => {
    const inLibrary = books.find((b) => b.id === book.id);
    return { ...book, shelf: inLibrary ? inLibrary.shelf : 'none' };
  });

  return (
    <main className="search-page">
      <Link className="back-button" to="/">
        Close
      </Link>
      <h1>Search</h1>
      <SearchBar onSearch={handleSearch} />
      <ul className="search-results">
        {resultsWithShelf.map((book) => (
          <li key={book.id}>
            <BookCard book={book} onShelfChange={onShelfChange} />
          </li>
        ))}
      </ul>
    </main>
  );
}

export default SearchPage;
