# MyReads

MyReads is a React application for organizing books into a personal reading
library. It talks to the Udacity Books API to load your shelves, search a
book catalog, and move books between shelves — all without a page reload.

## Features

- **Home page (`/`)** — displays your library across three shelves:
  Currently Reading, Want to Read, and Read. Each book shows its cover,
  title, author(s), and a shelf selector.
- **Search page (`/search`)** — search the book catalog as you type. Results
  show the same shelf selector, automatically reflecting the correct shelf
  for books already in your library, or "None" for new ones.
- **Instant shelf updates** — changing a book's shelf (on either page)
  updates the backend and the UI immediately, and persists across a
  browser refresh.
- **Synchronized state** — Home and Search always agree on a book's shelf,
  with no manual refresh required.

## Installation

```bash
npm install
```

## Running the application

```bash
npm start
```

This starts the Vite dev server and prints a local URL (typically
`http://localhost:5173`) to open in your browser.

Other available scripts:

```bash
npm run build    # production build
npm run preview  # preview the production build locally
npm run lint      # run ESLint
```

## Technologies used

- React 19
- React Router
- Vite
- JavaScript (ES6+)
- CSS
- [Udacity Books API](https://reactnd-books-api.udacity.com)

## Project structure

```text
src/
  components/
    BookCard.js         book cover, title, author(s), shelf selector
    BookShelf.js         a single shelf and its books
    FloatingButton.js     link from Home to Search
    SearchBar.js           controlled search input
    ShelfSelector.js       shelf dropdown (Currently Reading / Want to Read / Read / None)
  pages/
    HomePage.js            "/" — the three shelves
    SearchPage.js           "/search" — search and add books
  services/
    BooksAPI.js             all communication with the Books API
  styles/                  one stylesheet per component/page
  App.js                    routes, shared book state
  main.js                   app entry point
```

## Backend

The app uses a fixed token stored in `localStorage` to identify your
library with the Books API — no login is required. All requests go through
`src/services/BooksAPI.js`; no other file calls `fetch` directly.
