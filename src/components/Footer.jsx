import { Link } from 'react-router-dom';
import { Sprout, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer({ content }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand-logo" style={{ marginBottom: 14 }}>
              <div className="brand-icon">
                <Sprout size={20} />
              </div>
              <div className="brand-text">
                <span className="brand-name" style={{ color: '#fff' }}>
                  SEEDORA
                </span>
                <span className="brand-tagline" style={{ color: '#52b788' }}>
                  The Green Seed Store
                </span>
              </div>
            </div>
            <p style={{ fontSize: '0.9rem', color: '#b7c7bd', maxWidth: 320 }}>
              Curated, high-germination heirloom, organic, and hybrid seeds for Indian home
              gardens, balconies, and urban farms.
            </p>
          </div>

          <div>
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/products">All Seeds</Link></li>
              <li><Link to="/cart">Shopping Cart</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
              <li><Link to="/login">Customer / Staff Login</Link></li>
            </ul>
          </div>

          <div>
            <h4>Categories</h4>
            <ul className="footer-links">
              <li><Link to="/products?category=Vegetable+Seeds">Vegetable Seeds</Link></li>
              <li><Link to="/products?category=Fruit+Seeds">Fruit Seeds</Link></li>
              <li><Link to="/products?category=Flower+Seeds">Flower Seeds</Link></li>
              <li><Link to="/products?category=Herb+Seeds">Herb Seeds</Link></li>
              <li><Link to="/products?category=Organic+Seeds">Organic Seeds</Link></li>
            </ul>
          </div>

          <div>
            <h4>Store Contact</h4>
            <ul className="footer-links">
              <li style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <MapPin size={15} color="#52b788" />
                <span>{content?.storeAddress || '42 Botanical Lane, Bengaluru 560004'}</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Phone size={15} color="#52b788" />
                <span>{content?.storePhone || '+91 98765 43210'}</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Mail size={15} color="#52b788" />
                <span>{content?.storeEmail || 'care@seedora.in'}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} SEEDORA – The Green Seed Store. All rights reserved.</span>
          <span>Freshly packed in India • Non-GMO &amp; Lab-Tested Germination</span>
        </div>
      </div>
    </footer>
  );
}
