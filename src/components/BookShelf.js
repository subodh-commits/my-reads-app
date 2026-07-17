import BookCard from './BookCard.js';

function BookShelf({ title, books }) {
  return (
    <section className="book-shelf">
      <h2 className="shelf-title">{title}</h2>
      <ul className="shelf-books">
        {books.map((book) => (
          <li key={book.id}>
            <BookCard book={book} />
          </li>
        ))}
      </ul>
    </section>
  );
}

export default BookShelf;
