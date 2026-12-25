import { useState, useEffect, useCallback } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import { X, ShoppingBag, CheckCircle2 } from 'lucide-react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Products from './pages/Products';
import Contact from './pages/Contact';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderSuccess from './pages/OrderSuccess';
import Login from './pages/Login';
import MyOrders from './pages/MyOrders';
import AdminPanel from './pages/AdminPanel';
import {
  products as fallbackProducts,
  PACKET_SIZES,
  getPriceForSize,
} from './data/products';
import { apiRequest } from './services/api';

const CART_STORAGE_KEY = 'seedora_cart_v1';
const ORDER_STORAGE_KEY = 'seedora_last_order_v1';

export default function App() {
  const [products, setProducts] = useState(fallbackProducts);
  const [content, setContent] = useState(null);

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

  const loadProducts = useCallback(async () => {
    try {
      const res = await apiRequest('/products');
      if (Array.isArray(res.products) && res.products.length > 0) {
        setProducts(res.products);
      }
    } catch {
      // Fallback to static products if backend is not started yet
    }
  }, []);

  const loadContent = useCallback(async () => {
    try {
      const res = await apiRequest('/content');
      if (res.content) {
        setContent(res.content);
      }
    } catch {
      // Fallback to default content in components
    }
  }, []);

  useEffect(() => {
    loadProducts();
    loadContent();
  }, [loadProducts, loadContent]);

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
      <Navbar cartCount={cartCount} announcement={content?.announcement} />

      <main style={{ flex: 1 }}>
        <Routes>
          <Route
            path="/"
            element={
              <Home
                products={products}
                content={content}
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
                products={products}
                onAddToCart={handleAddToCart}
                onViewDetails={(p) => {
                  setModalSize('10g');
                  setDetailProduct(p);
                }}
              />
            }
          />
          <Route path="/contact" element={<Contact content={content} />} />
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
          <Route path="/login" element={<Login />} />
          <Route path="/my-orders" element={<MyOrders />} />
          <Route
            path="/admin"
            element={
              <AdminPanel
                products={products}
                content={content}
                onRefreshProducts={loadProducts}
                onRefreshContent={loadContent}
              />
            }
          />
          <Route
            path="*"
            element={
              <section className="section">
                <div className="container" style={{ maxWidth: 520, textAlign: 'center' }}>
                  <div className="form-card">
                    <div className="section-eyebrow">Error 404</div>
                    <h1 style={{ fontSize: '2rem', color: 'var(--forest-900)', marginBottom: 10 }}>
                      Page Not Found
                    </h1>
                    <p style={{ color: 'var(--text-muted)', marginBottom: 20 }}>
                      The page you are looking for does not exist or has been moved.
                    </p>
                    <Link to="/" className="btn btn-forest">
                      Back to Home
                    </Link>
                  </div>
                </div>
              </section>
            }
          />
        </Routes>
      </main>

      <Footer content={content} />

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
