import { Link } from "react-router-dom";

const Header = () => {
  return (
    <div>
      <ul>
        <Link to="/">
          <li>Home</li>
        </Link>
        <li>About</li>
        <Link to="/wishlist">
          <li>Wishlist</li>
        </Link>
      </ul>
    </div>
  );
}

export default Header
