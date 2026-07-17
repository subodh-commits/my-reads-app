import ShelfSelector from './ShelfSelector.js';
import '../styles/book-card.css';

function BookCard({ book, onShelfChange }) {
  const thumbnail = book.imageLinks?.thumbnail;
  const authors = book.authors?.length ? book.authors.join(', ') : 'Unknown Author';

  return (
    <div className="book-card">
      <div className="book-cover">
        {thumbnail ? (
          <img src={thumbnail} alt={`Cover of ${book.title}`} />
        ) : (
          <div
            className="book-cover-placeholder"
            role="img"
            aria-label={`No cover available for ${book.title}`}
          />
        )}
      </div>
      <p className="book-title">{book.title}</p>
      <p className="book-author">{authors}</p>
      <ShelfSelector
        shelf={book.shelf}
        onChange={(shelf) => onShelfChange(book, shelf)}
      />
    </div>
  );
}

export default BookCard;
