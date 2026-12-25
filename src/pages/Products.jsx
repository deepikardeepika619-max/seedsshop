import { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { CATEGORIES } from '../data/products';
import ProductCard from '../components/ProductCard';

export default function Products({ products, onAddToCart, onViewDetails }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';

  const [selectedCategory, setSelectedCategory] = useState(
    CATEGORIES.includes(initialCategory) ? initialCategory : 'All'
  );
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const paramCat = searchParams.get('category') || 'All';
    if (CATEGORIES.includes(paramCat)) {
      setSelectedCategory(paramCat);
    }
  }, [searchParams]);

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    if (cat === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  };

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCat =
        selectedCategory === 'All' || product.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q) ||
        product.description.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [products, selectedCategory, searchQuery]);

  return (
    <>
      <div className="page-header">
        <div className="container">
          <div className="section-eyebrow">Seedora Catalog</div>
          <h1>Explore All Seeds</h1>
          <p style={{ color: 'var(--text-muted)', marginTop: 6 }}>
            Showing {filteredProducts.length} of {products.length} premium seed varieties
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="filter-bar">
            <div className="search-box">
              <Search size={18} />
              <input
                type="text"
                placeholder="Search tomato, basil, sunflower, organic..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search seeds"
              />
            </div>

            <div className="filter-pills" role="tablist" aria-label="Seed categories">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={`filter-pill ${selectedCategory === category ? 'active' : ''}`}
                  onClick={() => handleCategoryChange(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div
              className="form-card"
              style={{ textAlign: 'center', padding: '56px 24px' }}
            >
              <h3 style={{ fontSize: '1.4rem', marginBottom: 8 }}>No seeds matched your search</h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: 18 }}>
                Try clearing your search term or selecting &ldquo;All&rdquo; categories.
              </p>
              <button
                type="button"
                className="btn btn-forest"
                onClick={() => {
                  setSearchQuery('');
                  handleCategoryChange('All');
                }}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="product-grid">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={onAddToCart}
                  onViewDetails={onViewDetails}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
