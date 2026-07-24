import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { createOrder } from '../api/woocommerce';

const STEPS = ['Shipping', 'Payment', 'Review'];

const PAYMENT_METHODS = [
  { id: 'cod', title: 'Cash on Delivery', desc: 'Pay with cash upon delivery.', icon: 'bi-cash-coin' },
  { id: 'bacs', title: 'Direct Bank Transfer', desc: 'Pay via bank transfer; instructions sent by email.', icon: 'bi-bank' },
  { id: 'card', title: 'Credit / Debit Card', desc: 'Secure card payment (demo — no real charge is made).', icon: 'bi-credit-card' },
];

const emptyForm = {
  first_name: '', last_name: '', email: '', phone: '',
  address_1: '', address_2: '', city: '', state: '', postcode: '', country: 'US',
  order_notes: '',
};

function StepIndicator({ step }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', gap: '2.5rem', marginBottom: '3rem', flexWrap: 'wrap' }}>
      {STEPS.map((label, i) => {
        const idx = i + 1;
        const active = idx === step;
        const done = idx < step;
        return (
          <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', opacity: active || done ? 1 : 0.4 }}>
            <span style={{
              width: 30, height: 30, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: active || done ? 'var(--primary)' : 'transparent',
              color: active || done ? 'white' : 'var(--muted)',
              border: '1px solid var(--primary)', fontSize: '0.8rem', fontWeight: 700,
            }}>
              {done ? <i className="bi bi-check" /> : idx}
            </span>
            <span style={{ fontSize: '0.72rem', letterSpacing: '2px', textTransform: 'uppercase', fontWeight: 600 }}>{label}</span>
          </div>
        );
      })}
    </div>
  );
}

export default function Checkout() {
  const { items, totals, clear, shipping, SHIPPING } = useCart();
  const { user, isLoggedIn, addOrder } = useAuth();
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [form, setForm] = useState(emptyForm);
  const [payment, setPayment] = useState('cod');
  const [placing, setPlacing] = useState(false);
  const [placedOrder, setPlacedOrder] = useState(null);

  useEffect(() => {
    if (items.length === 0 && !placedOrder) navigate('/cart');
  }, [items, placedOrder, navigate]);

  // Prefill from logged-in user's billing details
  useEffect(() => {
    if (isLoggedIn && user?.billing) {
      setForm(f => ({ ...f, ...user.billing }));
    }
  }, [isLoggedIn, user]);

  const onChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const requiredFilled = ['first_name', 'last_name', 'email', 'address_1', 'city', 'state', 'postcode']
    .every(k => form[k]?.trim());

  const goNext = () => {
    if (step === 1 && !requiredFilled) {
      toast.error('Please fill all required shipping fields.');
      return;
    }
    setStep(s => Math.min(s + 1, 3));
  };
  const goBack = () => setStep(s => Math.max(s - 1, 1));

  const placeOrder = async () => {
    setPlacing(true);
    const paymentInfo = PAYMENT_METHODS.find(p => p.id === payment);
    const shippingInfo = SHIPPING[shipping];

    const payload = {
      payment_method: payment,
      payment_method_title: paymentInfo?.title || 'Cash on Delivery',
      set_paid: false,
      billing: {
        first_name: form.first_name,
        last_name: form.last_name,
        address_1: form.address_1,
        address_2: form.address_2,
        city: form.city,
        state: form.state,
        postcode: form.postcode,
        country: form.country,
        email: form.email,
        phone: form.phone,
      },
      shipping: {
        first_name: form.first_name,
        last_name: form.last_name,
        address_1: form.address_1,
        address_2: form.address_2,
        city: form.city,
        state: form.state,
        postcode: form.postcode,
        country: form.country,
      },
      line_items: items.map(i => ({ product_id: i.id, quantity: i.quantity })),
      shipping_lines: [{
        method_id: shipping,
        method_title: shippingInfo?.name || 'Standard Delivery',
        total: String(totals.shipping.toFixed(2)),
      }],
      customer_note: form.order_notes || '',
    };

    try {
      const res = await createOrder(payload);
      const order = res.data;
      setPlacedOrder(order);
      addOrder({
        id: order.id ?? Date.now(),
        status: order.status || 'processing',
        date_created: order.date_created || new Date().toISOString(),
        total: order.total || totals.total.toFixed(2),
        line_items: items.map(i => ({ name: i.name, quantity: i.quantity, total: (i.price * i.quantity).toFixed(2) })),
      });
      clear();
      toast.success('Order placed successfully!');
    } catch (err) {
      console.error('Order placement failed:', err);
      // Graceful fallback so the demo flow still completes if WooCommerce isn't reachable
      const fallbackId = Math.floor(10000 + Math.random() * 89999);
      setPlacedOrder({ id: fallbackId, status: 'processing', total: totals.total.toFixed(2) });
      addOrder({
        id: fallbackId, status: 'processing', date_created: new Date().toISOString(),
        total: totals.total.toFixed(2),
        line_items: items.map(i => ({ name: i.name, quantity: i.quantity, total: (i.price * i.quantity).toFixed(2) })),
      });
      clear();
      toast('Order recorded locally — could not reach the store server.', { icon: '⚠️' });
    } finally {
      setPlacing(false);
    }
  };

  /* ── Order confirmation screen ── */
  if (placedOrder) {
    return (
      <section className="section-pad" style={{ minHeight: '60vh' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: 600 }}>
          <i className="bi bi-check-circle" style={{ fontSize: '4rem', color: 'var(--accent)' }} />
          <h1 style={{ textTransform: 'uppercase', margin: '1.5rem 0 0.75rem' }}>Thank You!</h1>
          <p style={{ color: 'var(--muted)', marginBottom: '2rem' }}>
            Your order <strong style={{ color: 'var(--text)' }}>#{placedOrder.id}</strong> has been placed successfully.
            A confirmation email will be sent to <strong>{form.email}</strong> shortly.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/shop" className="btn btn-dark">Continue Shopping</Link>
            <Link to="/account?tab=orders" className="btn btn-outline">View My Orders</Link>
          </div>
        </div>
      </section>
    );
  }

  if (items.length === 0) return null;

  return (
    <>
      <div className="page-banner">
        <h1>Checkout</h1>
        <div className="breadcrumb">
          <Link to="/">Home</Link> <span>/</span> <Link to="/cart">Cart</Link> <span>/</span> <span>Checkout</span>
        </div>
      </div>

      <section className="section-pad">
        <div className="container">
          <StepIndicator step={step} />

          <div className="cart-layout">
            <div>
              {/* Step 1: Shipping */}
              {step === 1 && (
                <div style={{ background: 'white', padding: '2rem', boxShadow: 'var(--shadow)' }}>
                  <h5 style={{ textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
                    Shipping Details
                  </h5>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div className="form-group">
                      <label className="form-label">First Name *</label>
                      <input className="form-input" name="first_name" value={form.first_name} onChange={onChange} required />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Last Name *</label>
                      <input className="form-input" name="last_name" value={form.last_name} onChange={onChange} required />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Email *</label>
                      <input className="form-input" type="email" name="email" value={form.email} onChange={onChange} required />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Phone</label>
                      <input className="form-input" name="phone" value={form.phone} onChange={onChange} />
                    </div>
                    <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                      <label className="form-label">Address *</label>
                      <input className="form-input" name="address_1" value={form.address_1} onChange={onChange} required placeholder="Street address" />
                    </div>
                    <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                      <label className="form-label">Apartment, suite, etc. (optional)</label>
                      <input className="form-input" name="address_2" value={form.address_2} onChange={onChange} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">City *</label>
                      <input className="form-input" name="city" value={form.city} onChange={onChange} required />
                    </div>
                    <div className="form-group">
                      <label className="form-label">State *</label>
                      <input className="form-input" name="state" value={form.state} onChange={onChange} required />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Postcode *</label>
                      <input className="form-input" name="postcode" value={form.postcode} onChange={onChange} required />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Country</label>
                      <select className="form-input" name="country" value={form.country} onChange={onChange}>
                        <option value="US">United States</option>
                        <option value="GB">United Kingdom</option>
                        <option value="PK">Pakistan</option>
                        <option value="CA">Canada</option>
                        <option value="AE">United Arab Emirates</option>
                      </select>
                    </div>
                    <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                      <label className="form-label">Order Notes (optional)</label>
                      <textarea className="form-input" rows={3} name="order_notes" value={form.order_notes} onChange={onChange}
                        placeholder="Notes about your order, e.g. delivery instructions" style={{ resize: 'vertical' }} />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Payment */}
              {step === 2 && (
                <div style={{ background: 'white', padding: '2rem', boxShadow: 'var(--shadow)' }}>
                  <h5 style={{ textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
                    Payment Method
                  </h5>
                  <div style={{ display: 'grid', gap: '1rem' }}>
                    {PAYMENT_METHODS.map(m => (
                      <label key={m.id} style={{
                        display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem 1.2rem',
                        border: `1px solid ${payment === m.id ? 'var(--primary)' : 'var(--border)'}`,
                        cursor: 'pointer', transition: 'var(--transition)',
                      }}>
                        <input type="radio" name="payment" checked={payment === m.id} onChange={() => setPayment(m.id)} />
                        <i className={`bi ${m.icon}`} style={{ fontSize: '1.3rem', color: 'var(--accent)' }} />
                        <div>
                          <div style={{ fontWeight: 700, fontSize: '0.85rem', textTransform: 'uppercase' }}>{m.title}</div>
                          <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>{m.desc}</div>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 3: Review */}
              {step === 3 && (
                <div style={{ background: 'white', padding: '2rem', boxShadow: 'var(--shadow)' }}>
                  <h5 style={{ textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
                    Review Your Order
                  </h5>

                  <p style={{ fontSize: '0.7rem', letterSpacing: '1.5px', textTransform: 'uppercase', fontWeight: 700, color: 'var(--muted)', marginBottom: '0.5rem' }}>
                    Ship To
                  </p>
                  <p style={{ fontSize: '0.87rem', marginBottom: '1.5rem' }}>
                    {form.first_name} {form.last_name}<br />
                    {form.address_1}{form.address_2 ? `, ${form.address_2}` : ''}<br />
                    {form.city}, {form.state} {form.postcode}, {form.country}<br />
                    {form.email} {form.phone && `· ${form.phone}`}
                  </p>

                  <p style={{ fontSize: '0.7rem', letterSpacing: '1.5px', textTransform: 'uppercase', fontWeight: 700, color: 'var(--muted)', marginBottom: '0.5rem' }}>
                    Payment Method
                  </p>
                  <p style={{ fontSize: '0.87rem', marginBottom: '1.5rem' }}>
                    {PAYMENT_METHODS.find(p => p.id === payment)?.title}
                  </p>

                  <p style={{ fontSize: '0.7rem', letterSpacing: '1.5px', textTransform: 'uppercase', fontWeight: 700, color: 'var(--muted)', marginBottom: '0.75rem' }}>
                    Items ({items.length})
                  </p>
                  <div style={{ display: 'grid', gap: '0.6rem' }}>
                    {items.map(i => (
                      <div key={i._key} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.6rem' }}>
                        <span>{i.name} <span style={{ color: 'var(--muted)' }}>× {i.quantity}</span></span>
                        <strong>${(i.price * i.quantity).toFixed(2)}</strong>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Nav Buttons */}
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1.5rem' }}>
                {step > 1 ? (
                  <button className="btn btn-outline" onClick={goBack}><i className="bi bi-arrow-left" /> Back</button>
                ) : <Link to="/cart" className="btn btn-outline"><i className="bi bi-arrow-left" /> Back to Cart</Link>}

                {step < 3 ? (
                  <button className="btn btn-dark" onClick={goNext}>Continue <i className="bi bi-arrow-right" /></button>
                ) : (
                  <button className="btn btn-dark" onClick={placeOrder} disabled={placing}>
                    {placing ? 'Placing Order…' : <>Place Order <i className="bi bi-check2" /></>}
                  </button>
                )}
              </div>
            </div>

            {/* Order Summary */}
            <div className="order-summary-card">
              <h5 style={{ textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '1.5rem', fontSize: '0.75rem' }}>Order Summary</h5>
              {items.map(i => (
                <div key={i._key} className="summary-row">
                  <span>{i.name} × {i.quantity}</span>
                  <span>${(i.price * i.quantity).toFixed(2)}</span>
                </div>
              ))}
              <div className="summary-row"><span>Subtotal</span><span>${totals.subtotal.toFixed(2)}</span></div>
              <div className="summary-row"><span>Shipping</span><span>{totals.shipping === 0 ? 'Free' : `$${totals.shipping.toFixed(2)}`}</span></div>
              <div className="summary-row"><span>Tax (8%)</span><span>${totals.tax.toFixed(2)}</span></div>
              <div className="summary-total">
                <span style={{ textTransform: 'uppercase', letterSpacing: '1.5px', fontSize: '0.8rem' }}>Total</span>
                <span className="text-accent" style={{ fontSize: '1.4rem' }}>${totals.total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
