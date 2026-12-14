import "./Navbar.css";

import { Search, ShoppingCart, UserRound, Heart } from "lucide-react";
import { Menu } from "lucide-react";

function Navbar() {
  return (
    <nav className="navbar">
      {/* Website Logo */}
      <h2 className="logo">ShopSphere</h2>

      {/* Navigation Links */}
      <ul className="nav-links">
        <li>Home</li>
        <li>Products</li>
        <li>About</li>
        <li>Contact</li>
      </ul>

      {/* Search Bar */}
      <div className="search-box">
        <input type="text" placeholder="Search products..." />
        <Search size={24} color="orange" />
      </div>

      {/* Action Icons */}
      <div className="nav-icons">
        <Heart size={22} color="red" />

        <UserRound size={22} />

        <div className="cart-icon">
          <ShoppingCart size={28} />
          <span>0</span>
        </div>
        <Menu size={24} />
      </div>
    </nav>
  );
}

export default Navbar;
