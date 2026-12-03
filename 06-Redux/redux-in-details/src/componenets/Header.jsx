
import { useSelector } from "react-redux";
import { Link } from "react-router-dom"

const Header = () => {
  const productItems = useSelector((state) => state.product.productItems)
  
  return (
    <div>
      <ul className="header-nav">
        <Link to="/">
          <li>Home</li>
        </Link>
        <li>About</li>
        <Link to="/cart">
          <li>Cart-{productItems.length }</li>
        </Link>
      </ul>
    </div>
  );
}

export default Header
