import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, CheckCircle2 } from 'lucide-react';

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.message.trim()) return;
    setSubmitted(true);
    setForm({ name: '', phone: '', email: '', message: '' });
  };

  return (
    <>
      <div className="page-header">
        <div className="container">
          <div className="section-eyebrow">We&apos;d Love To Hear From You</div>
          <h1>Contact Us</h1>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="cart-layout">
            <div className="form-card">
              <h2 style={{ fontSize: '1.7rem', marginBottom: 8 }}>Send Us a Message</h2>
              <p style={{ color: 'var(--text-muted)', marginBottom: 22, fontSize: '0.94rem' }}>
                Have a question about sowing seasons, bulk orders, or seed germination? Write to
                our agronomy team.
              </p>

              {submitted && (
                <div
                  style={{
                    background: 'var(--leaf-100)',
                    color: 'var(--forest-800)',
                    padding: '14px 16px',
                    borderRadius: 12,
                    marginBottom: 20,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    fontWeight: 600,
                  }}
                >
                  <CheckCircle2 size={20} />
                  <span>Thank you! Your message has been received. We will reply shortly.</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="form-grid">
                <div className="form-group">
                  <label htmlFor="contact-name">Full Name *</label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="e.g. Aarav Sharma"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="contact-phone">Phone Number *</label>
                  <input
                    id="contact-phone"
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  />
                </div>

                <div className="form-group full">
                  <label htmlFor="contact-email">Email Address</label>
                  <input
                    id="contact-email"
                    type="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </div>

                <div className="form-group full">
                  <label htmlFor="contact-msg">Message *</label>
                  <textarea
                    id="contact-msg"
                    rows={4}
                    required
                    placeholder="Tell us about your garden or query..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                  />
                </div>

                <div className="form-group full">
                  <button type="submit" className="btn btn-forest">
                    Submit Message
                  </button>
                </div>
              </form>
            </div>

            <div className="summary-card" style={{ background: 'var(--forest-900)', color: '#fff' }}>
              <h2 style={{ fontSize: '1.7rem', marginBottom: 14, color: '#fff' }}>
                Seedora Store Info
              </h2>
              <p style={{ color: '#cbd5cf', fontSize: '0.92rem', marginBottom: 24 }}>
                Visit our flagship botanical studio or reach out via phone and email.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                <div style={{ display: 'flex', gap: 12 }}>
                  <MapPin size={20} color="#52b788" style={{ flexShrink: 0 }} />
                  <div>
                    <strong>Address</strong>
                    <p style={{ color: '#cbd5cf', fontSize: '0.9rem' }}>
                      42 Botanical Lane, Lalbagh Road, Bengaluru, Karnataka 560004
                    </p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 12 }}>
                  <Phone size={20} color="#52b788" style={{ flexShrink: 0 }} />
                  <div>
                    <strong>Phone</strong>
                    <p style={{ color: '#cbd5cf', fontSize: '0.9rem' }}>+91 98765 43210</p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 12 }}>
                  <Mail size={20} color="#52b788" style={{ flexShrink: 0 }} />
                  <div>
                    <strong>Email</strong>
                    <p style={{ color: '#cbd5cf', fontSize: '0.9rem' }}>care@seedora.in</p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 12 }}>
                  <Clock size={20} color="#52b788" style={{ flexShrink: 0 }} />
                  <div>
                    <strong>Store Hours</strong>
                    <p style={{ color: '#cbd5cf', fontSize: '0.9rem' }}>
                      Mon – Sat: 9:00 AM – 7:00 PM IST
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
