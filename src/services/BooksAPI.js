const BASE_URL = 'https://reactnd-books-api.udacity.com';

/**
 * @description Returns the app's auth token, generating and storing one in
 * localStorage on first use so all future requests reuse the same identity.
 * @returns {string}
 */
function getToken() {
  if (!localStorage.token) {
    localStorage.token = Math.random().toString(36).slice(2);
  }
  return localStorage.token;
}

/**
 * @description Builds the headers required by every Books API request.
 * @param {boolean} [isJson] whether the request sends a JSON body
 * @returns {Object}
 */
function getHeaders(isJson) {
  const base = {
    Accept: 'application/json',
    Authorization: getToken(),
  };
  return isJson ? { ...base, 'Content-Type': 'application/json' } : base;
}

/**
 * @description Retrieve a single book by its ID.
 * @param {string} bookId
 * @returns {Promise<Object>}
 */
export async function get(bookId) {
  const response = await fetch(`${BASE_URL}/books/${bookId}`, {
    headers: getHeaders(),
  });
  const data = await response.json();
  return data.book;
}

/**
 * @description Retrieve all books currently assigned to a shelf.
 * @returns {Promise<Object[]>}
 */
export async function getAll() {
  const response = await fetch(`${BASE_URL}/books`, {
    headers: getHeaders(),
  });
  const data = await response.json();
  return data.books;
}

/**
 * @description Move a book to a different shelf.
 * @param {Object} book
 * @param {string} shelf currentlyReading | wantToRead | read | none
 * @returns {Promise<Object>}
 */
export async function update(book, shelf) {
  const response = await fetch(`${BASE_URL}/books/${book.id}`, {
    method: 'PUT',
    headers: getHeaders(true),
    body: JSON.stringify({ shelf }),
  });
  return response.json();
}

/**
 * @description Search for books by keyword. Returns an empty array instead
 * of throwing when the API responds with an error object (e.g. empty query).
 * @param {string} query
 * @param {number} [maxResults]
 * @returns {Promise<Object[]>}
 */
export async function search(query, maxResults = 20) {
  const response = await fetch(`${BASE_URL}/search`, {
    method: 'POST',
    headers: getHeaders(true),
    body: JSON.stringify({ query, maxResults }),
  });
  const data = await response.json();
  return Array.isArray(data.books) ? data.books : [];
}
