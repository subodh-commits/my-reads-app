import { Link } from 'react-router-dom';
import '../styles/floating-button.css';

function FloatingButton() {
  return (
    <Link className="floating-button" to="/search" aria-label="Add a book">
      +
    </Link>
  );
}

export default FloatingButton;
