import { Link } from "react-router-dom";
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <div className="logo">
        <h2>🍔 Foodie</h2>
      </div>

      <nav className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/search">Search</Link>
        <Link to="/help">Help</Link>
        <Link to="/cart">Cart</Link>
      </nav>
    </header>
  );
}

export default Header;