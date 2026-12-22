import { useState } from 'react';
import { Star, ShoppingBag, Eye, Plus, Minus } from 'lucide-react';
import { PACKET_SIZES, getPriceForSize } from '../data/products';

export default function ProductCard({ product, onAddToCart, onViewDetails }) {
  const [selectedSize, setSelectedSize] = useState('10g');
  const [quantity, setQuantity] = useState(1);

  const currentPrice = getPriceForSize(product.basePrice, selectedSize);

  const handleAdd = () => {
    onAddToCart(product, selectedSize, quantity, currentPrice);
  };

  return (
    <article className="product-card">
      <div className="product-img-wrap">
        <img src={product.image} alt={product.name} loading="lazy" />
        <span className="product-cat-badge">{product.category}</span>
      </div>

      <div className="product-body">
        <div className="product-rating">
          <Star size={14} fill="#d49b35" color="#d49b35" />
          <strong>{product.rating}</strong>
          <span>({product.reviews})</span>
        </div>

        <h3 className="product-title">{product.name}</h3>
        <p className="product-desc">{product.description}</p>

        <div className="size-selector" role="group" aria-label="Packet size">
          {PACKET_SIZES.map((size) => (
            <button
              key={size}
              type="button"
              className={`size-pill ${selectedSize === size ? 'active' : ''}`}
              onClick={() => setSelectedSize(size)}
            >
              {size}
            </button>
          ))}
        </div>

        <div className="product-price-row">
          <div className="product-price">₹{currentPrice}</div>
          <div className="qty-control">
            <button
              type="button"
              aria-label="Decrease quantity"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            >
              <Minus size={14} />
            </button>
            <span>{quantity}</span>
            <button
              type="button"
              aria-label="Increase quantity"
              onClick={() => setQuantity((q) => q + 1)}
            >
              <Plus size={14} />
            </button>
          </div>
        </div>

        <div className="product-actions">
          <button type="button" className="btn btn-forest btn-sm" onClick={handleAdd}>
            <ShoppingBag size={15} /> Add to Cart
          </button>
          <button
            type="button"
            className="btn-icon-only"
            title="View Details"
            aria-label={`View details for ${product.name}`}
            onClick={() => onViewDetails(product)}
          >
            <Eye size={17} />
          </button>
        </div>
      </div>
    </article>
  );
}
