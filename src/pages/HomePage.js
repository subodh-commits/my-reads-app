import BookShelf from '../components/BookShelf.js';
import FloatingButton from '../components/FloatingButton.js';
import '../styles/home-page.css';

const SHELVES = [
  { key: 'currentlyReading', title: 'Currently Reading' },
  { key: 'wantToRead', title: 'Want to Read' },
  { key: 'read', title: 'Read' },
];

function HomePage({ books, onShelfChange }) {
  return (
    <main className="home-page">
      <h1>MyReads</h1>
      {SHELVES.map((shelf) => (
        <BookShelf
          key={shelf.key}
          title={shelf.title}
          books={books.filter((book) => book.shelf === shelf.key)}
          onShelfChange={onShelfChange}
        />
      ))}
      <FloatingButton />
    </main>
  );
}

export default HomePage;
