import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard,
  ShoppingBag,
  MessageSquare,
  FileEdit,
  Trash2,
  Plus,
  CheckCircle2,
} from 'lucide-react';
import { apiRequest } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { CATEGORIES } from '../data/products';

const ORDER_STATUSES = ['Pending', 'Confirmed', 'Packed', 'Shipped', 'Delivered', 'Cancelled'];
const ENQUIRY_STATUSES = ['New', 'In Progress', 'Resolved'];

export default function AdminPanel({ products, content, onRefreshProducts, onRefreshContent }) {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [orders, setOrders] = useState([]);
  const [enquiries, setEnquiries] = useState([]);
  const [contentForm, setContentForm] = useState(content || {});
  const [newProduct, setNewProduct] = useState({
    name: '',
    category: 'Vegetable Seeds',
    basePrice: 89,
    germinationRate: '92%',
    season: 'All Season',
    sowingDepth: '0.5 cm',
    description: '',
    image: '',
    featured: false,
  });
  const [statusMsg, setStatusMsg] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (content) setContentForm(content);
  }, [content]);

  const loadAdminData = async () => {
    try {
      const [ordRes, enqRes] = await Promise.all([
        apiRequest('/orders'),
        apiRequest('/enquiries'),
      ]);
      setOrders(ordRes.orders || []);
      setEnquiries(enqRes.enquiries || []);
    } catch (err) {
      setError(err.message || 'Failed to load admin data');
    }
  };

  useEffect(() => {
    if (user?.role === 'staff') {
      loadAdminData();
    }
  }, [user]);

  const flashMsg = (msg) => {
    setStatusMsg(msg);
    setTimeout(() => setStatusMsg(''), 3000);
  };

  if (!user || user.role !== 'staff') {
    return (
      <section className="section">
        <div className="container" style={{ maxWidth: 540, textAlign: 'center' }}>
          <div className="form-card">
            <h2 style={{ fontSize: '1.8rem', marginBottom: 10 }}>Staff Access Required</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: 20 }}>
              Please sign in with the Staff Admin account (<code>staff@seedora.in</code>) to
              manage orders, enquiries, and storefront content.
            </p>
            <Link to="/login" className="btn btn-forest">
              Go to Staff Login
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const handleOrderStatus = async (orderId, status) => {
    try {
      const res = await apiRequest(`/orders/${orderId}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      });
      setOrders((prev) => prev.map((o) => (o.orderId === orderId ? res.order : o)));
      flashMsg(`Order ${orderId} updated to ${status}`);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleEnquiryUpdate = async (id, status, staffNote) => {
    try {
      const res = await apiRequest(`/enquiries/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ status, staffNote }),
      });
      setEnquiries((prev) => prev.map((e) => (e.id === id ? res.enquiry : e)));
      flashMsg(`Enquiry ${id} saved`);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleSaveContent = async (e) => {
    e.preventDefault();
    try {
      await apiRequest('/content', {
        method: 'PUT',
        body: JSON.stringify(contentForm),
      });
      await onRefreshContent();
      flashMsg('Storefront content updated!');
    } catch (err) {
      setError(err.message);
    }
  };

  const handleCreateProduct = async (e) => {
    e.preventDefault();
    try {
      await apiRequest('/products', {
        method: 'POST',
        body: JSON.stringify(newProduct),
      });
      setNewProduct({
        name: '',
        category: 'Vegetable Seeds',
        basePrice: 89,
        germinationRate: '92%',
        season: 'All Season',
        sowingDepth: '0.5 cm',
        description: '',
        image: '',
        featured: false,
      });
      await onRefreshProducts();
      flashMsg('New seed product added to catalog!');
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDeleteProduct = async (id) => {
    try {
      await apiRequest(`/products/${id}`, { method: 'DELETE' });
      await onRefreshProducts();
      flashMsg('Product removed from catalog');
    } catch (err) {
      setError(err.message);
    }
  };

  const totalRevenue = orders
    .filter((o) => o.status !== 'Cancelled')
    .reduce((sum, o) => sum + o.total, 0);
  const openEnquiries = enquiries.filter((e) => e.status !== 'Resolved').length;

  return (
    <>
      <div className="page-header">
        <div className="container">
          <div className="section-eyebrow">Staff Control Center</div>
          <h1>Seedora Admin Panel</h1>
          <p style={{ color: 'var(--text-muted)', marginTop: 4 }}>
            Manage orders, customer enquiries, storefront content, and seed catalog
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="admin-tabs">
            <button
              type="button"
              className={`filter-pill ${activeTab === 'overview' ? 'active' : ''}`}
              onClick={() => setActiveTab('overview')}
            >
              <LayoutDashboard size={15} /> Overview
            </button>
            <button
              type="button"
              className={`filter-pill ${activeTab === 'orders' ? 'active' : ''}`}
              onClick={() => setActiveTab('orders')}
            >
              <ShoppingBag size={15} /> Orders ({orders.length})
            </button>
            <button
              type="button"
              className={`filter-pill ${activeTab === 'enquiries' ? 'active' : ''}`}
              onClick={() => setActiveTab('enquiries')}
            >
              <MessageSquare size={15} /> Enquiries ({enquiries.length})
            </button>
            <button
              type="button"
              className={`filter-pill ${activeTab === 'content' ? 'active' : ''}`}
              onClick={() => setActiveTab('content')}
            >
              <FileEdit size={15} /> Content &amp; Products
            </button>
          </div>

          {statusMsg && (
            <div className="alert-success" style={{ marginBottom: 20 }}>
              <CheckCircle2 size={18} />
              <span>{statusMsg}</span>
            </div>
          )}
          {error && (
            <div className="alert-error" style={{ marginBottom: 20 }}>
              {error}
            </div>
          )}

          {activeTab === 'overview' && (
            <div className="kpi-grid">
              <div className="kpi-card">
                <span>Total Orders</span>
                <strong>{orders.length}</strong>
              </div>
              <div className="kpi-card">
                <span>Total Revenue</span>
                <strong>₹{totalRevenue}</strong>
              </div>
              <div className="kpi-card">
                <span>Open Enquiries</span>
                <strong>{openEnquiries}</strong>
              </div>
              <div className="kpi-card">
                <span>Catalog Products</span>
                <strong>{products.length}</strong>
              </div>
            </div>
          )}

          {activeTab === 'orders' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {orders.length === 0 ? (
                <div className="form-card">No orders placed yet.</div>
              ) : (
                orders.map((order) => (
                  <div key={order.orderId} className="form-card">
                    <div className="admin-row-header">
                      <div>
                        <strong>Order #{order.orderId}</strong> •{' '}
                        <span>{order.customer.fullName}</span> ({order.customer.mobile})
                        <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                          {order.customer.address}, {order.customer.city}, {order.customer.district},{' '}
                          {order.customer.state} - {order.customer.pinCode}
                        </div>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <strong>₹{order.total}</strong>
                        <select
                          className="admin-select"
                          value={order.status}
                          onChange={(e) => handleOrderStatus(order.orderId, e.target.value)}
                        >
                          {ORDER_STATUSES.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginTop: 10 }}>
                      {order.items
                        .map((i) => `${i.name} (${i.size}) × ${i.quantity}`)
                        .join(' • ')}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'enquiries' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {enquiries.length === 0 ? (
                <div className="form-card">No customer enquiries yet.</div>
              ) : (
                enquiries.map((enq) => (
                  <EnquiryAdminCard
                    key={enq.id}
                    enquiry={enq}
                    onSave={handleEnquiryUpdate}
                  />
                ))
              )}
            </div>
          )}

          {activeTab === 'content' && (
            <div className="cart-layout">
              <form onSubmit={handleSaveContent} className="form-card">
                <h2 style={{ fontSize: '1.5rem', marginBottom: 16 }}>
                  Storefront Content CMS
                </h2>
                <div className="form-grid" style={{ gridTemplateColumns: '1fr' }}>
                  <div className="form-group">
                    <label>Announcement Banner</label>
                    <input
                      type="text"
                      value={contentForm.announcement || ''}
                      onChange={(e) =>
                        setContentForm({ ...contentForm, announcement: e.target.value })
                      }
                    />
                  </div>
                  <div className="form-group">
                    <label>Hero Badge</label>
                    <input
                      type="text"
                      value={contentForm.heroBadge || ''}
                      onChange={(e) =>
                        setContentForm({ ...contentForm, heroBadge: e.target.value })
                      }
                    />
                  </div>
                  <div className="form-group">
                    <label>Hero Title</label>
                    <input
                      type="text"
                      value={contentForm.heroTitle || ''}
                      onChange={(e) =>
                        setContentForm({ ...contentForm, heroTitle: e.target.value })
                      }
                    />
                  </div>
                  <div className="form-group">
                    <label>Hero Description</label>
                    <textarea
                      rows={3}
                      value={contentForm.heroDescription || ''}
                      onChange={(e) =>
                        setContentForm({ ...contentForm, heroDescription: e.target.value })
                      }
                    />
                  </div>
                  <div className="form-group">
                    <label>Store Address</label>
                    <input
                      type="text"
                      value={contentForm.storeAddress || ''}
                      onChange={(e) =>
                        setContentForm({ ...contentForm, storeAddress: e.target.value })
                      }
                    />
                  </div>
                  <div className="form-group">
                    <label>Store Phone</label>
                    <input
                      type="text"
                      value={contentForm.storePhone || ''}
                      onChange={(e) =>
                        setContentForm({ ...contentForm, storePhone: e.target.value })
                      }
                    />
                  </div>
                  <div className="form-group">
                    <label>Store Email</label>
                    <input
                      type="email"
                      value={contentForm.storeEmail || ''}
                      onChange={(e) =>
                        setContentForm({ ...contentForm, storeEmail: e.target.value })
                      }
                    />
                  </div>
                  <div className="form-group">
                    <label>Store Hours</label>
                    <input
                      type="text"
                      value={contentForm.storeHours || ''}
                      onChange={(e) =>
                        setContentForm({ ...contentForm, storeHours: e.target.value })
                      }
                    />
                  </div>
                  <button type="submit" className="btn btn-forest">
                    Save Storefront Content
                  </button>
                </div>
              </form>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                <form onSubmit={handleCreateProduct} className="form-card">
                  <h2 style={{ fontSize: '1.4rem', marginBottom: 14 }}>Add New Seed Product</h2>
                  <div className="form-grid">
                    <div className="form-group full">
                      <label>Product Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Organic Fenugreek (Methi) Seeds"
                        value={newProduct.name}
                        onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label>Category *</label>
                      <select
                        className="admin-select"
                        value={newProduct.category}
                        onChange={(e) =>
                          setNewProduct({ ...newProduct, category: e.target.value })
                        }
                      >
                        {CATEGORIES.filter((c) => c !== 'All').map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="form-group">
                      <label>10g Base Price (₹) *</label>
                      <input
                        type="number"
                        min={1}
                        required
                        value={newProduct.basePrice}
                        onChange={(e) =>
                          setNewProduct({ ...newProduct, basePrice: Number(e.target.value) })
                        }
                      />
                    </div>
                    <div className="form-group full">
                      <label>Image URL</label>
                      <input
                        type="url"
                        placeholder="https://images.unsplash.com/..."
                        value={newProduct.image}
                        onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
                      />
                    </div>
                    <div className="form-group full">
                      <label>Description</label>
                      <textarea
                        rows={2}
                        value={newProduct.description}
                        onChange={(e) =>
                          setNewProduct({ ...newProduct, description: e.target.value })
                        }
                      />
                    </div>
                    <div className="form-group full">
                      <button type="submit" className="btn btn-forest">
                        <Plus size={16} /> Add Seed Product
                      </button>
                    </div>
                  </div>
                </form>

                <div className="form-card">
                  <h3 style={{ fontSize: '1.2rem', marginBottom: 12 }}>
                    Catalog Items ({products.length})
                  </h3>
                  <div style={{ maxHeight: 340, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {products.map((p) => (
                      <div
                        key={p.id}
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          padding: '8px 10px',
                          border: '1px solid var(--border)',
                          borderRadius: 10,
                          fontSize: '0.88rem',
                        }}
                      >
                        <div>
                          <strong>{p.name}</strong>
                          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                            {p.category} • ₹{p.basePrice} (10g)
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeleteProduct(p.id)}
                          title="Delete product"
                          style={{
                            border: 'none',
                            background: 'transparent',
                            color: 'var(--danger)',
                            cursor: 'pointer',
                          }}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

function EnquiryAdminCard({ enquiry, onSave }) {
  const [status, setStatus] = useState(enquiry.status);
  const [note, setNote] = useState(enquiry.staffNote || '');

  return (
    <div className="form-card">
      <div className="admin-row-header">
        <div>
          <strong>{enquiry.id}</strong> • {enquiry.name} ({enquiry.phone}
          {enquiry.email ? `, ${enquiry.email}` : ''})
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            {new Date(enquiry.createdAt).toLocaleString()}
          </div>
        </div>

        <select
          className="admin-select"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          {ENQUIRY_STATUSES.map((st) => (
            <option key={st} value={st}>
              {st}
            </option>
          ))}
        </select>
      </div>

      <p style={{ margin: '12px 0', fontSize: '0.94rem' }}>{enquiry.message}</p>

      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <input
          type="text"
          placeholder="Add staff note or reply..."
          value={note}
          onChange={(e) => setNote(e.target.value)}
          style={{
            flex: 1,
            minWidth: 220,
            padding: '9px 12px',
            borderRadius: 8,
            border: '1px solid var(--border)',
          }}
        />
        <button
          type="button"
          className="btn btn-forest btn-sm"
          onClick={() => onSave(enquiry.id, status, note)}
        >
          Save Update
        </button>
      </div>
    </div>
  );
}
