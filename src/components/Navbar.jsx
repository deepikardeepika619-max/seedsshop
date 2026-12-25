import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Sprout, ShoppingBag, Menu, X, User, Shield, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Navbar({ cartCount, announcement }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate('/');
  };

  return (
    <>
      {announcement && (
        <div className="announcement-bar">
          <span>{announcement}</span>
        </div>
      )}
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
            {user?.role === 'user' && (
              <NavLink to="/my-orders" className="nav-link" onClick={() => setMenuOpen(false)}>
                My Orders
              </NavLink>
            )}
            {user?.role === 'staff' && (
              <NavLink to="/admin" className="nav-link" onClick={() => setMenuOpen(false)}>
                Admin Panel
              </NavLink>
            )}
            {!user && (
              <NavLink to="/login" className="nav-link" onClick={() => setMenuOpen(false)}>
                Login
              </NavLink>
            )}
          </nav>

          <div className="nav-actions">
            {user ? (
              <div className="user-pill">
                {user.role === 'staff' ? <Shield size={14} /> : <User size={14} />}
                <span>{user.name.split(' ')[0]}</span>
                <button
                  type="button"
                  onClick={handleLogout}
                  title="Logout"
                  aria-label="Logout"
                  className="logout-icon-btn"
                >
                  <LogOut size={14} />
                </button>
              </div>
            ) : (
              <Link to="/login" className="btn-login-pill">
                <User size={15} />
                <span>Sign In</span>
              </Link>
            )}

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
    </>
  );
}
