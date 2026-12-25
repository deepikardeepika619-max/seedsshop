import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Package, ArrowRight } from 'lucide-react';
import { apiRequest } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function MyOrders() {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }
    apiRequest('/orders/my')
      .then((res) => setOrders(res.orders || []))
      .catch((err) => setError(err.message || 'Could not load orders'))
      .finally(() => setLoading(false));
  }, [user]);

  if (!user) {
    return (
      <section className="section">
        <div className="container" style={{ maxWidth: 520, textAlign: 'center' }}>
          <div className="form-card">
            <h2 style={{ fontSize: '1.7rem', marginBottom: 10 }}>Sign in to view your orders</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: 20 }}>
              Track order statuses and view your past seed purchases.
            </p>
            <Link to="/login" className="btn btn-forest">
              Sign In
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <div className="page-header">
        <div className="container">
          <div className="section-eyebrow">Customer Account</div>
          <h1>My Orders</h1>
          <p style={{ color: 'var(--text-muted)', marginTop: 6 }}>
            Signed in as {user.name} ({user.email})
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          {loading ? (
            <p>Loading your orders...</p>
          ) : error ? (
            <div className="alert-error">{error}</div>
          ) : orders.length === 0 ? (
            <div className="form-card" style={{ textAlign: 'center', maxWidth: 540, margin: '0 auto' }}>
              <Package size={36} color="var(--leaf-600)" style={{ margin: '0 auto 12px' }} />
              <h2 style={{ fontSize: '1.6rem', marginBottom: 8 }}>No orders yet</h2>
              <p style={{ color: 'var(--text-muted)', marginBottom: 20 }}>
                Once you place an order, you can track its status here.
              </p>
              <Link to="/products" className="btn btn-forest">
                Browse Seeds <ArrowRight size={16} />
              </Link>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              {orders.map((order) => (
                <div key={order.orderId} className="form-card">
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      flexWrap: 'wrap',
                      gap: 12,
                      paddingBottom: 12,
                      borderBottom: '1px solid var(--border)',
                      marginBottom: 12,
                    }}
                  >
                    <div>
                      <strong style={{ fontSize: '1.05rem', color: 'var(--forest-900)' }}>
                        Order #{order.orderId}
                      </strong>
                      <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                        Placed on {new Date(order.createdAt).toLocaleString()}
                      </div>
                    </div>
                    <span className={`status-badge status-${order.status.toLowerCase().replace(/\s+/g, '-')}`}>
                      {order.status}
                    </span>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 12 }}>
                    {order.items.map((item) => (
                      <div
                        key={item.key}
                        style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.92rem' }}
                      >
                        <span>
                          {item.name} ({item.size}) × {item.quantity}
                        </span>
                        <strong>₹{item.price * item.quantity}</strong>
                      </div>
                    ))}
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      paddingTop: 10,
                      borderTop: '1px dashed var(--border)',
                      fontSize: '0.92rem',
                    }}
                  >
                    <span style={{ color: 'var(--text-muted)' }}>
                      Deliver to: {order.customer.address}, {order.customer.city} - {order.customer.pinCode}
                    </span>
                    <strong style={{ fontSize: '1.08rem', color: 'var(--forest-900)' }}>
                      Total: ₹{order.total}
                    </strong>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
