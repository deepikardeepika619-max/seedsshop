import { Link } from 'react-router-dom';
import { Award, Leaf, ShoppingBag, Headphones, ArrowRight } from 'lucide-react';
import Hero from '../components/Hero';
import CategorySection from '../components/CategorySection';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

const BENEFITS = [
  {
    icon: Award,
    title: 'Quality Seeds',
    text: 'Every batch is lab-tested for high germination rates, purity, and disease resistance.',
  },
  {
    icon: Leaf,
    title: 'Fresh Stock',
    text: 'Moisture-sealed packets packed weekly so your seeds arrive viable and ready to sprout.',
  },
  {
    icon: ShoppingBag,
    title: 'Easy Shopping',
    text: 'Choose exact packet sizes from 10g to 100g with transparent pricing in Indian Rupees.',
  },
  {
    icon: Headphones,
    title: 'Customer Support',
    text: 'Dedicated gardening guidance for sowing depth, soil mix, and seasonal care.',
  },
];

export default function Home({ onAddToCart, onViewDetails }) {
  const featuredProducts = products.filter((p) => p.featured).slice(0, 6);

  return (
    <>
      <Hero />

      <CategorySection />

      <section className="section" style={{ paddingTop: 12 }}>
        <div className="container">
          <div className="section-header">
            <div>
              <div className="section-eyebrow">Gardeners&apos; Favorites</div>
              <h2 className="section-title">Featured Seed Varieties</h2>
            </div>
            <Link to="/products" className="btn btn-outline-dark btn-sm">
              View All Seeds <ArrowRight size={16} />
            </Link>
          </div>

          <div className="product-grid">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
                onViewDetails={onViewDetails}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section benefits-section">
        <div className="container">
          <div className="section-header">
            <div>
              <div className="section-eyebrow">The Seedora Promise</div>
              <h2 className="section-title">Why Choose Seedora</h2>
            </div>
          </div>

          <div className="benefits-grid">
            {BENEFITS.map(({ icon: Icon, title, text }) => (
              <div key={title} className="benefit-card">
                <div className="benefit-icon">
                  <Icon size={24} />
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
