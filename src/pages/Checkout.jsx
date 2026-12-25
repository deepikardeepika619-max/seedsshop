import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import { apiRequest } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Checkout({ cart, onPlaceOrder }) {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [customer, setCustomer] = useState({
    fullName: '',
    mobile: '',
    email: '',
    address: '',
    city: '',
    district: '',
    state: '',
    pinCode: '',
  });

  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (user) {
      setCustomer((prev) => ({
        ...prev,
        fullName: prev.fullName || user.name || '',
        mobile: prev.mobile || user.phone || '',
        email: prev.email || user.email || '',
      }));
    }
  }, [user]);

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal === 0 ? 0 : subtotal >= 499 ? 0 : 49;
  const total = subtotal + shipping;

  if (cart.length === 0) {
    return (
      <section className="section">
        <div className="container" style={{ textAlign: 'center', maxWidth: 520 }}>
          <div className="form-card">
            <h2 style={{ fontSize: '1.7rem', marginBottom: 10 }}>No items to checkout</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: 20 }}>
              Please add some seeds to your cart before proceeding to checkout.
            </p>
            <Link to="/products" className="btn btn-forest">
              Shop Seeds
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const validate = () => {
    const newErrors = {};
    if (!customer.fullName.trim()) newErrors.fullName = 'Full name is required';

    const cleanMobile = customer.mobile.replace(/\s+/g, '');
    if (!/^[6-9]\d{9}$/.test(cleanMobile)) {
      newErrors.mobile = 'Enter a valid 10-digit Indian mobile number';
    }

    if (customer.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email.trim())) {
      newErrors.email = 'Enter a valid email address';
    }

    if (!customer.address.trim()) newErrors.address = 'House / Street address is required';
    if (!customer.city.trim()) newErrors.city = 'Village / City is required';
    if (!customer.district.trim()) newErrors.district = 'District is required';
    if (!customer.state.trim()) newErrors.state = 'State is required';

    if (!/^\d{6}$/.test(customer.pinCode.trim())) {
      newErrors.pinCode = 'Enter a valid 6-digit PIN code';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    setSubmitError('');
    try {
      const res = await apiRequest('/orders', {
        method: 'POST',
        body: JSON.stringify({ customer, items: cart }),
      });
      onPlaceOrder(res.order);
      navigate('/order-success');
    } catch (err) {
      setSubmitError(err.message || 'Failed to place order. Please ensure backend is running.');
    } finally {
      setSubmitting(false);
    }
  };

  const updateField = (field, value) => {
    setCustomer((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  return (
    <>
      <div className="page-header">
        <div className="container">
          <div className="section-eyebrow">Almost There</div>
          <h1>Checkout &amp; Delivery Details</h1>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <form onSubmit={handleSubmit} className="cart-layout" noValidate>
            <div className="form-card">
              <h2 style={{ fontSize: '1.6rem', marginBottom: 18 }}>Customer Information</h2>
              {submitError && <div className="alert-error">{submitError}</div>}

              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="fullName">Customer Full Name *</label>
                  <input
                    id="fullName"
                    type="text"
                    placeholder="e.g. Priya Nair"
                    value={customer.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                  />
                  {errors.fullName && <span className="error-text">{errors.fullName}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="mobile">Mobile Number *</label>
                  <input
                    id="mobile"
                    type="tel"
                    maxLength={10}
                    placeholder="10-digit Indian mobile"
                    value={customer.mobile}
                    onChange={(e) => updateField('mobile', e.target.value)}
                  />
                  {errors.mobile && <span className="error-text">{errors.mobile}</span>}
                </div>

                <div className="form-group full">
                  <label htmlFor="email">Email Address (Optional)</label>
                  <input
                    id="email"
                    type="email"
                    placeholder="priya@example.com"
                    value={customer.email}
                    onChange={(e) => updateField('email', e.target.value)}
                  />
                  {errors.email && <span className="error-text">{errors.email}</span>}
                </div>

                <div className="form-group full">
                  <label htmlFor="address">House Number / Street Address *</label>
                  <input
                    id="address"
                    type="text"
                    placeholder="House No, Building, Street"
                    value={customer.address}
                    onChange={(e) => updateField('address', e.target.value)}
                  />
                  {errors.address && <span className="error-text">{errors.address}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="city">Village / City *</label>
                  <input
                    id="city"
                    type="text"
                    placeholder="e.g. Mysuru"
                    value={customer.city}
                    onChange={(e) => updateField('city', e.target.value)}
                  />
                  {errors.city && <span className="error-text">{errors.city}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="district">District *</label>
                  <input
                    id="district"
                    type="text"
                    placeholder="e.g. Mysuru"
                    value={customer.district}
                    onChange={(e) => updateField('district', e.target.value)}
                  />
                  {errors.district && <span className="error-text">{errors.district}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="state">State *</label>
                  <input
                    id="state"
                    type="text"
                    placeholder="e.g. Karnataka"
                    value={customer.state}
                    onChange={(e) => updateField('state', e.target.value)}
                  />
                  {errors.state && <span className="error-text">{errors.state}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="pinCode">PIN Code *</label>
                  <input
                    id="pinCode"
                    type="text"
                    maxLength={6}
                    placeholder="6-digit PIN"
                    value={customer.pinCode}
                    onChange={(e) => updateField('pinCode', e.target.value)}
                  />
                  {errors.pinCode && <span className="error-text">{errors.pinCode}</span>}
                </div>
              </div>
            </div>

            <aside className="summary-card">
              <h2 style={{ fontSize: '1.5rem', marginBottom: 16 }}>Complete Order Summary</h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 16 }}>
                {cart.map((item) => (
                  <div
                    key={item.key}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: '0.88rem',
                      borderBottom: '1px dashed var(--border)',
                      paddingBottom: 8,
                    }}
                  >
                    <div>
                      <strong>{item.name}</strong>
                      <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                        {item.size} × {item.quantity} (₹{item.price} each)
                      </div>
                    </div>
                    <strong>₹{item.price * item.quantity}</strong>
                  </div>
                ))}
              </div>

              <div className="summary-row">
                <span>Subtotal</span>
                <strong>₹{subtotal}</strong>
              </div>
              <div className="summary-row">
                <span>Shipping</span>
                <strong>{shipping === 0 ? 'FREE' : `₹${shipping}`}</strong>
              </div>
              <div className="summary-total">
                <span>Total Amount</span>
                <span>₹{total}</span>
              </div>

              <button
                type="submit"
                className="btn btn-forest"
                style={{ width: '100%', marginTop: 20 }}
                disabled={submitting}
              >
                {submitting ? 'Placing Order...' : 'PLACE ORDER'}
              </button>

              <p
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 6,
                  fontSize: '0.78rem',
                  color: 'var(--text-muted)',
                  marginTop: 12,
                }}
              >
                <ShieldCheck size={15} color="var(--leaf-600)" />
                Order saved to Seedora backend server
              </p>
            </aside>
          </form>
        </div>
      </section>
    </>
  );
}
