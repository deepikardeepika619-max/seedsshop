import { Link } from 'react-router-dom';
import { ArrowRight, Leaf } from 'lucide-react';

export default function Hero() {
  return (
    <section className="hero">
      <img
        src="https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=1600&q=80"
        alt="Fresh green seedlings and rich garden soil"
        className="hero-bg"
      />
      <div className="hero-overlay" />
      <div className="container">
        <div className="hero-content">
          <div className="hero-pill">
            <Leaf size={15} />
            <span>100% Lab-Tested High Germination Seeds</span>
          </div>
          <h1>Grow Your Own Green Paradise</h1>
          <p>
            Discover premium quality seeds for your garden. From heirloom vegetables and juicy
            fruits to vibrant flowers and aromatic kitchen herbs.
          </p>
          <div className="hero-cta-group">
            <Link to="/products" className="btn btn-primary">
              Shop Now <ArrowRight size={18} />
            </Link>
            <Link to="/products?category=Organic+Seeds" className="btn btn-outline">
              Explore Organic Seeds
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
