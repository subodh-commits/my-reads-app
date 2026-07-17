import BookShelf from '../components/BookShelf.js';

const SHELVES = [
  { key: 'currentlyReading', title: 'Currently Reading' },
  { key: 'wantToRead', title: 'Want to Read' },
  { key: 'read', title: 'Read' },
];

function HomePage({ books }) {
  return (
    <main>
      <h1>MyReads</h1>
      {SHELVES.map((shelf) => (
        <BookShelf
          key={shelf.key}
          title={shelf.title}
          books={books.filter((book) => book.shelf === shelf.key)}
        />
      ))}
    </main>
  );
}

export default HomePage;
