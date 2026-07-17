import { Link } from 'react-router-dom';

function SearchPage() {
  return (
    <main>
      <Link className="back-button" to="/">
        Close
      </Link>
      <h1>Search</h1>
    </main>
  );
}

export default SearchPage;
