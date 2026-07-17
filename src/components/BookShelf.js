import BookCard from './BookCard.js';
import '../styles/book-shelf.css';

function BookShelf({ title, books, onShelfChange }) {
  return (
    <section className="book-shelf">
      <h2 className="shelf-title">{title}</h2>
      <ul className="shelf-books">
        {books.map((book) => (
          <li key={book.id}>
            <BookCard book={book} onShelfChange={onShelfChange} />
          </li>
        ))}
      </ul>
    </section>
  );
}

export default BookShelf;
