function BookCard({ book }) {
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
    </div>
  );
}

export default BookCard;
