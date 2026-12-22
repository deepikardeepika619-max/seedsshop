import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { X, ShoppingBag, CheckCircle2 } from 'lucide-react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Products from './pages/Products';
import Contact from './pages/Contact';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderSuccess from './pages/OrderSuccess';
import { PACKET_SIZES, getPriceForSize } from './data/products';

const CART_STORAGE_KEY = 'seedora_cart_v1';
const ORDER_STORAGE_KEY = 'seedora_last_order_v1';

export default function App() {
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [lastOrder, setLastOrder] = useState(() => {
    try {
      const saved = localStorage.getItem(ORDER_STORAGE_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [detailProduct, setDetailProduct] = useState(null);
  const [modalSize, setModalSize] = useState('10g');
  const [toast, setToast] = useState('');

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  }, [cart]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => {
      setToast('');
    }, 2600);
  };

  const handleAddToCart = (product, size, quantity, price) => {
    const key = `${product.id}__${size}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [
        ...prev,
        {
          key,
          id: product.id,
          name: product.name,
          image: product.image,
          size,
          price,
          quantity,
        },
      ];
    });
    showToast(`Added ${product.name} (${size}) to cart`);
  };

  const handleUpdateQty = (key, newQty) => {
    if (newQty <= 0) {
      handleRemove(key);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.key === key ? { ...item, quantity: newQty } : item))
    );
  };

  const handleRemove = (key) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const handlePlaceOrder = (orderData) => {
    setLastOrder(orderData);
    localStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(orderData));
    setCart([]);
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar cartCount={cartCount} />

      <main style={{ flex: 1 }}>
        <Routes>
          <Route
            path="/"
            element={
              <Home
                onAddToCart={handleAddToCart}
                onViewDetails={(p) => {
                  setModalSize('10g');
                  setDetailProduct(p);
                }}
              />
            }
          />
          <Route
            path="/products"
            element={
              <Products
                onAddToCart={handleAddToCart}
                onViewDetails={(p) => {
                  setModalSize('10g');
                  setDetailProduct(p);
                }}
              />
            }
          />
          <Route path="/contact" element={<Contact />} />
          <Route
            path="/cart"
            element={
              <Cart
                cart={cart}
                onUpdateQty={handleUpdateQty}
                onRemove={handleRemove}
              />
            }
          />
          <Route
            path="/checkout"
            element={<Checkout cart={cart} onPlaceOrder={handlePlaceOrder} />}
          />
          <Route
            path="/order-success"
            element={<OrderSuccess lastOrder={lastOrder} />}
          />
        </Routes>
      </main>

      <Footer />

      {detailProduct && (
        <div
          className="modal-backdrop"
          onClick={() => setDetailProduct(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              onClick={() => setDetailProduct(null)}
              aria-label="Close product details"
            >
              <X size={18} />
            </button>
            <img
              src={detailProduct.image}
              alt={detailProduct.name}
              className="modal-img"
            />
            <div className="modal-body">
              <span className="section-eyebrow">{detailProduct.category}</span>
              <h2 style={{ fontSize: '1.8rem', color: 'var(--forest-900)' }}>
                {detailProduct.name}
              </h2>
              <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)' }}>
                {detailProduct.description}
              </p>

              <div className="spec-grid">
                <div className="spec-item">
                  <span>Germination</span>
                  <strong>{detailProduct.germinationRate}</strong>
                </div>
                <div className="spec-item">
                  <span>Season</span>
                  <strong>{detailProduct.season}</strong>
                </div>
                <div className="spec-item">
                  <span>Sowing Depth</span>
                  <strong>{detailProduct.sowingDepth}</strong>
                </div>
              </div>

              <div className="size-selector">
                {PACKET_SIZES.map((size) => (
                  <button
                    key={size}
                    type="button"
                    className={`size-pill ${modalSize === size ? 'active' : ''}`}
                    onClick={() => setModalSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginTop: 'auto',
                  paddingTop: 10,
                }}
              >
                <span style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--forest-900)' }}>
                  ₹{getPriceForSize(detailProduct.basePrice, modalSize)}
                </span>
                <button
                  type="button"
                  className="btn btn-forest"
                  onClick={() => {
                    handleAddToCart(
                      detailProduct,
                      modalSize,
                      1,
                      getPriceForSize(detailProduct.basePrice, modalSize)
                    );
                    setDetailProduct(null);
                  }}
                >
                  <ShoppingBag size={17} /> Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div className="toast" role="status">
          <CheckCircle2 size={18} color="#52b788" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
