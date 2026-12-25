import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sprout } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const user =
        mode === 'login'
          ? await login(form.email, form.password)
          : await register(form);

      if (user.role === 'staff') {
        navigate('/admin');
      } else {
        navigate('/my-orders');
      }
    } catch (err) {
      setError(err.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="page-header">
        <div className="container" style={{ textAlign: 'center' }}>
          <div className="section-eyebrow">Seedora Accounts</div>
          <h1>{mode === 'login' ? 'Sign In to Seedora' : 'Create Customer Account'}</h1>
        </div>
      </div>

      <section className="section" style={{ paddingTop: 44, paddingBottom: 64 }}>
        <div className="container" style={{ maxWidth: 460 }}>
          <div className="form-card" style={{ padding: '32px 28px' }}>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 8,
                padding: 5,
                background: 'var(--bg-cream)',
                border: '1px solid var(--border)',
                borderRadius: 999,
                marginBottom: 24,
              }}
            >
              <button
                type="button"
                className={`filter-pill ${mode === 'login' ? 'active' : ''}`}
                style={{ width: '100%', border: 'none', textAlign: 'center' }}
                onClick={() => {
                  setMode('login');
                  setError('');
                }}
              >
                Sign In
              </button>
              <button
                type="button"
                className={`filter-pill ${mode === 'register' ? 'active' : ''}`}
                style={{ width: '100%', border: 'none', textAlign: 'center' }}
                onClick={() => {
                  setMode('register');
                  setError('');
                }}
              >
                New User Register
              </button>
            </div>

            {error && <div className="alert-error">{error}</div>}

            <form
              onSubmit={handleSubmit}
              className="form-grid"
              style={{ gridTemplateColumns: '1fr', gap: 18 }}
            >
              {mode === 'register' && (
                <>
                  <div className="form-group">
                    <label htmlFor="auth-name">Full Name *</label>
                    <input
                      id="auth-name"
                      type="text"
                      required
                      placeholder="Enter your full name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="auth-phone">Mobile Number</label>
                    <input
                      id="auth-phone"
                      type="tel"
                      placeholder="10-digit mobile number"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    />
                  </div>
                </>
              )}

              <div className="form-group">
                <label htmlFor="auth-email">Email Address *</label>
                <input
                  id="auth-email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label htmlFor="auth-password">Password *</label>
                <input
                  id="auth-password"
                  type="password"
                  required
                  minLength={6}
                  placeholder="Minimum 6 characters"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                />
              </div>

              <button
                type="submit"
                className="btn btn-forest"
                disabled={loading}
                style={{ width: '100%', marginTop: 4 }}
              >
                <Sprout size={17} />
                {loading
                  ? 'Please wait...'
                  : mode === 'login'
                  ? 'Sign In'
                  : 'Create Account'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
