import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Sprout, ShoppingBag, Menu, X } from 'lucide-react';

export default function Navbar({ cartCount }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand-logo" onClick={() => setMenuOpen(false)}>
          <div className="brand-icon">
            <Sprout size={22} />
          </div>
          <div className="brand-text">
            <span className="brand-name">SEEDORA</span>
            <span className="brand-tagline">The Green Seed Store</span>
          </div>
        </Link>

        <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <NavLink to="/" end className="nav-link" onClick={() => setMenuOpen(false)}>
            Home
          </NavLink>
          <NavLink to="/products" className="nav-link" onClick={() => setMenuOpen(false)}>
            Products
          </NavLink>
          <NavLink to="/contact" className="nav-link" onClick={() => setMenuOpen(false)}>
            Contact
          </NavLink>
          <NavLink to="/cart" className="nav-link" onClick={() => setMenuOpen(false)}>
            Cart
          </NavLink>
        </nav>

        <div className="nav-actions">
          <Link to="/cart" className="cart-btn" aria-label="View shopping cart">
            <ShoppingBag size={18} />
            <span>Cart</span>
            <span className="cart-badge">{cartCount}</span>
          </Link>

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </header>
  );
}
