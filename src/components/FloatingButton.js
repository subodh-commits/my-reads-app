import { Link } from 'react-router-dom';

function FloatingButton() {
  return (
    <Link className="floating-button" to="/search" aria-label="Add a book">
      +
    </Link>
  );
}

export default FloatingButton;
