import '../styles/shelf-selector.css';

const SHELF_OPTIONS = [
  { value: 'currentlyReading', label: 'Currently Reading' },
  { value: 'wantToRead', label: 'Want to Read' },
  { value: 'read', label: 'Read' },
  { value: 'none', label: 'None' },
];

function ShelfSelector({ shelf, onChange }) {
  return (
    <select
      className="shelf-selector"
      aria-label="Move book to shelf"
      value={shelf ?? 'none'}
      onChange={(event) => onChange(event.target.value)}
    >
      {SHELF_OPTIONS.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}

export default ShelfSelector;
