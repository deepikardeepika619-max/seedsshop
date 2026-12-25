import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function OrderSuccess({ lastOrder }) {
  const { user } = useAuth();

  if (!lastOrder) {
    return (
      <section className="section">
        <div className="container" style={{ textAlign: 'center', maxWidth: 520 }}>
          <div className="form-card">
            <h2 style={{ fontSize: '1.7rem', marginBottom: 10 }}>No recent order found</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: 20 }}>
              Start shopping to place a seed order with Seedora.
            </p>
            <Link to="/products" className="btn btn-forest">
              Explore Seeds
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const { orderId, customer, items, total, status } = lastOrder;

  return (
    <section className="section">
      <div className="container">
        <div className="success-card">
          <div className="success-icon">
            <CheckCircle2 size={38} />
          </div>

          <div className="section-eyebrow">Order Confirmed</div>
          <h1 style={{ fontSize: '2.3rem', color: 'var(--forest-900)', marginBottom: 8 }}>
            Thank you for shopping with Seedora!
          </h1>
          <p style={{ color: 'var(--text-muted)', marginBottom: 18 }}>
            Hi <strong>{customer.fullName}</strong>, your order has been saved to our server with
            status <strong>{status || 'Pending'}</strong>.
          </p>

          <div
            style={{
              display: 'inline-block',
              background: 'var(--leaf-100)',
              color: 'var(--forest-800)',
              padding: '8px 18px',
              borderRadius: 999,
              fontWeight: 700,
              fontSize: '0.95rem',
              marginBottom: 16,
            }}
          >
            Order ID: {orderId}
          </div>

          <div style={{ textAlign: 'left', marginTop: 24 }}>
            <h3 style={{ fontSize: '1.15rem', marginBottom: 10, fontFamily: 'Plus Jakarta Sans' }}>
              Ordered Products
            </h3>
            <div
              style={{
                border: '1px solid var(--border)',
                borderRadius: 12,
                padding: 16,
                marginBottom: 20,
              }}
            >
              {items.map((item) => (
                <div
                  key={item.key}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    padding: '6px 0',
                    fontSize: '0.92rem',
                  }}
                >
                  <span>
                    {item.name} ({item.size}) × {item.quantity}
                  </span>
                  <strong>₹{item.price * item.quantity}</strong>
                </div>
              ))}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  borderTop: '1px solid var(--border)',
                  marginTop: 10,
                  paddingTop: 10,
                  fontWeight: 700,
                  fontSize: '1.05rem',
                }}
              >
                <span>Total Amount</span>
                <span>₹{total}</span>
              </div>
            </div>

            <h3 style={{ fontSize: '1.15rem', marginBottom: 8, fontFamily: 'Plus Jakarta Sans' }}>
              Delivery Address
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', marginBottom: 28 }}>
              {customer.fullName}, {customer.address}, {customer.city}, {customer.district},{' '}
              {customer.state} - {customer.pinCode} • Mobile: {customer.mobile}
            </p>
          </div>

          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            {user?.role === 'user' && (
              <Link to="/my-orders" className="btn btn-outline-dark">
                Track My Orders
              </Link>
            )}
            <Link to="/products" className="btn btn-forest">
              Continue Shopping <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
