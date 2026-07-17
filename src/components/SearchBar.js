import { useState } from 'react';
import '../styles/search-bar.css';

function SearchBar({ onSearch }) {
  const [query, setQuery] = useState('');

  function handleChange(event) {
    const value = event.target.value;
    setQuery(value);
    onSearch(value);
  }

  return (
    <input
      className="search-input"
      type="text"
      aria-label="Search for a book"
      placeholder="Search by title or author"
      value={query}
      onChange={handleChange}
    />
  );
}

export default SearchBar;
