import { useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

const FAQS = [
  { q: 'What is your return policy?', a: 'We accept returns within 30 days of delivery for unworn items with original tags attached. Refunds are processed within 5-7 business days of receiving the return.' },
  { q: 'Do you ship internationally?', a: 'Yes — we ship to over 40 countries. International orders over $500 qualify for complimentary shipping; delivery typically takes 5-10 business days.' },
  { q: 'How do I find my size?', a: 'Each product page includes a detailed size guide. If you\'re between sizes, we recommend sizing up for a more relaxed fit, consistent with our tailoring philosophy.' },
  { q: 'Can I track my order?', a: 'Absolutely — once your order ships, you\'ll receive a tracking link by email. You can also view order status anytime from My Account → My Orders.' },
];

function FaqItem({ item, isOpen, onClick }) {
  return (
    <div className="accordion-item">
      <button className="accordion-trigger" onClick={onClick}>
        {item.q}
        <i className={`bi ${isOpen ? 'bi-dash' : 'bi-plus'}`} />
      </button>
      <div className={`accordion-content ${isOpen ? 'open' : ''}`}>
        <p className="accordion-body">{item.a}</p>
      </div>
    </div>
  );
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [openFaq, setOpenFaq] = useState(0);
  const [sending, setSending] = useState(false);

  const onChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      toast.success('Message sent! Our concierge team will respond within 24 hours.');
      setForm({ name: '', email: '', subject: '', message: '' });
      setSending(false);
    }, 700);
  };

  return (
    <>
      <div className="page-banner">
        <h1>Contact Us</h1>
        <div className="breadcrumb"><Link to="/">Home</Link> <span>/</span> <span>Contact</span></div>
      </div>

      <section className="section-pad">
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '3rem', alignItems: 'start' }}>
          {/* Info */}
          <div>
            <span className="section-tag">Get In Touch</span>
            <h2 style={{ textTransform: 'uppercase', fontSize: '1.8rem', marginBottom: '1.2rem' }}>Client Services</h2>
            <p style={{ color: 'var(--muted)', fontSize: '0.9rem', lineHeight: 1.9, marginBottom: '2rem' }}>
              Whether you have a question about an order, need styling advice, or simply want to share
              feedback, our concierge team is here to help.
            </p>

            <div style={{ display: 'grid', gap: '1.5rem' }}>
              {[
                ['bi-telephone', 'Phone', '+1 (800) 555-LUXE', 'Mon–Fri, 9am–6pm EST'],
                ['bi-envelope', 'Email', 'concierge@auraluxe.com', 'We reply within 24 hours'],
                ['bi-geo-alt', 'Flagship Atelier', 'Fifth Avenue, New York, NY 10019', 'By appointment only'],
              ].map(([icon, label, value, sub]) => (
                <div key={label} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <div style={{
                    width: 46, height: 46, borderRadius: '50%', background: 'var(--primary)', color: 'var(--accent)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem', flexShrink: 0,
                  }}>
                    <i className={`bi ${icon}`} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.68rem', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--muted)', fontWeight: 700 }}>{label}</div>
                    <div style={{ fontSize: '0.95rem', fontWeight: 600 }}>{value}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>{sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} style={{ background: 'white', padding: '2.5rem', boxShadow: 'var(--shadow)' }}>
            <h5 style={{ textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.85rem', marginBottom: '1.5rem' }}>Send a Message</h5>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label">Name *</label>
                <input className="form-input" name="name" value={form.name} onChange={onChange} required />
              </div>
              <div className="form-group">
                <label className="form-label">Email *</label>
                <input className="form-input" type="email" name="email" value={form.email} onChange={onChange} required />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Subject *</label>
              <input className="form-input" name="subject" value={form.subject} onChange={onChange} required />
            </div>
            <div className="form-group">
              <label className="form-label">Message *</label>
              <textarea className="form-input" rows={5} name="message" value={form.message} onChange={onChange}
                required style={{ resize: 'vertical' }} />
            </div>
            <button className="btn btn-dark" style={{ width: '100%', justifyContent: 'center' }} disabled={sending}>
              {sending ? 'Sending…' : 'Send Message'}
            </button>
          </form>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-pad" style={{ background: 'white' }} id="faq">
        <div className="container" style={{ maxWidth: 800 }}>
          <div className="section-header">
            <span className="section-tag">Have Questions?</span>
            <h2>Frequently Asked</h2>
          </div>
          <div>
            {FAQS.map((f, i) => (
              <FaqItem key={f.q} item={f} isOpen={openFaq === i} onClick={() => setOpenFaq(p => p === i ? -1 : i)} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
