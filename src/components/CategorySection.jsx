import { useNavigate } from 'react-router-dom';
import {
  Carrot,
  Apple,
  Flower2,
  Sprout,
  ShieldCheck,
  Shovel,
} from 'lucide-react';

const CATEGORY_ITEMS = [
  { name: 'Vegetable Seeds', count: '6 Varieties', icon: Carrot },
  { name: 'Fruit Seeds', count: '3 Varieties', icon: Apple },
  { name: 'Flower Seeds', count: '4 Varieties', icon: Flower2 },
  { name: 'Herb Seeds', count: '3 Varieties', icon: Sprout },
  { name: 'Organic Seeds', count: '2 Varieties', icon: ShieldCheck },
  { name: 'Gardening Seeds', count: '2 Varieties', icon: Shovel },
];

export default function CategorySection() {
  const navigate = useNavigate();

  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-eyebrow">Browse By Collection</div>
            <h2 className="section-title">Popular Seed Categories</h2>
          </div>
        </div>

        <div className="category-grid">
          {CATEGORY_ITEMS.map(({ name, count, icon: Icon }) => (
            <button
              key={name}
              type="button"
              className="category-card"
              onClick={() => navigate(`/products?category=${encodeURIComponent(name)}`)}
            >
              <div className="category-icon">
                <Icon size={24} />
              </div>
              <h3>{name}</h3>
              <span>{count}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
