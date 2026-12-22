import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, ArrowRight } from 'lucide-react';
import CartItem from '../components/CartItem';

export default function Cart({ cart, onUpdateQty, onRemove }) {
  const navigate = useNavigate();

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal === 0 ? 0 : subtotal >= 499 ? 0 : 49;
  const total = subtotal + shipping;

  return (
    <>
      <div className="page-header">
        <div className="container">
          <div className="section-eyebrow">Your Seed Basket</div>
          <h1>Shopping Cart</h1>
        </div>
      </div>

      <section className="section">
        <div className="container">
          {cart.length === 0 ? (
            <div
              className="form-card"
              style={{ textAlign: 'center', padding: '64px 24px', maxWidth: 560, margin: '0 auto' }}
            >
              <div
                style={{
                  width: 72,
                  height: 72,
                  borderRadius: 999,
                  background: 'var(--leaf-100)',
                  color: 'var(--leaf-600)',
                  display: 'grid',
                  placeItems: 'center',
                  margin: '0 auto 18px',
                }}
              >
                <ShoppingBag size={32} />
              </div>
              <h2 style={{ fontSize: '1.8rem', marginBottom: 8 }}>Your cart is empty</h2>
              <p style={{ color: 'var(--text-muted)', marginBottom: 24 }}>
                Looks like you haven&apos;t added any seeds yet. Explore our fresh collection to
                start your garden!
              </p>
              <Link to="/products" className="btn btn-forest">
                Browse Seeds <ArrowRight size={17} />
              </Link>
            </div>
          ) : (
            <div className="cart-layout">
              <div className="cart-list">
                {cart.map((item) => (
                  <CartItem
                    key={item.key}
                    item={item}
                    onUpdateQty={onUpdateQty}
                    onRemove={onRemove}
                  />
                ))}
              </div>

              <aside className="summary-card">
                <h2 style={{ fontSize: '1.5rem', marginBottom: 18 }}>Order Summary</h2>
                <div className="summary-row">
                  <span>Subtotal</span>
                  <strong>₹{subtotal}</strong>
                </div>
                <div className="summary-row">
                  <span>Shipping</span>
                  <strong>{shipping === 0 ? 'FREE' : `₹${shipping}`}</strong>
                </div>
                {subtotal > 0 && subtotal < 499 && (
                  <p style={{ fontSize: '0.8rem', color: 'var(--leaf-600)', marginBottom: 10 }}>
                    Add ₹{499 - subtotal} more for free shipping!
                  </p>
                )}

                <div className="summary-total">
                  <span>Total</span>
                  <span>₹{total}</span>
                </div>

                <button
                  type="button"
                  className="btn btn-forest"
                  style={{ width: '100%', marginTop: 20 }}
                  onClick={() => navigate('/checkout')}
                >
                  Proceed to Checkout <ArrowRight size={17} />
                </button>
              </aside>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
