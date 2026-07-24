import { useState, useEffect } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

/* ── Auth Forms (Login / Register) ───────────────────── */
function AuthForms({ initialTab }) {
  const [tab, setTab] = useState(initialTab === 'register' ? 'register' : 'login');
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const [loginForm, setLoginForm] = useState({ identifier: '', password: '' });
  const [regForm, setRegForm] = useState({ name: '', username: '', email: '', password: '', confirm: '' });
  const [busy, setBusy] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      login(loginForm.identifier, loginForm.password);
      toast.success('Welcome back!');
      navigate('/account');
    } catch (err) {
      toast.error(err.message);
    } finally { setBusy(false); }
  };

  const handleRegister = (e) => {
    e.preventDefault();
    if (regForm.password !== regForm.confirm) {
      toast.error('Passwords do not match.');
      return;
    }
    setBusy(true);
    try {
      register(regForm.username, regForm.email, regForm.password, regForm.name);
      toast.success('Account created — welcome to Aura Luxe!');
      navigate('/account');
    } catch (err) {
      toast.error(err.message);
    } finally { setBusy(false); }
  };

  return (
    <div className="auth-card">
      <div className="tabs-nav" style={{ marginBottom: '2rem' }}>
        <button className={`tab-btn ${tab === 'login' ? 'active' : ''}`} onClick={() => setTab('login')}>Sign In</button>
        <button className={`tab-btn ${tab === 'register' ? 'active' : ''}`} onClick={() => setTab('register')}>Register</button>
      </div>

      {tab === 'login' ? (
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label className="form-label">Email or Username *</label>
            <input className="form-input" required value={loginForm.identifier}
              onChange={e => setLoginForm(f => ({ ...f, identifier: e.target.value }))} />
          </div>
          <div className="form-group">
            <label className="form-label">Password *</label>
            <input className="form-input" type="password" required value={loginForm.password}
              onChange={e => setLoginForm(f => ({ ...f, password: e.target.value }))} />
          </div>
          <button className="btn btn-dark" style={{ width: '100%', justifyContent: 'center' }} disabled={busy}>
            {busy ? 'Signing In…' : 'Sign In'}
          </button>
          <p style={{ fontSize: '0.78rem', color: 'var(--muted)', marginTop: '1.2rem', textAlign: 'center' }}>
            Demo account — <strong>guest@auraluxe.com</strong> / <strong>password</strong>
          </p>
        </form>
      ) : (
        <form onSubmit={handleRegister}>
          <div className="form-group">
            <label className="form-label">Full Name *</label>
            <input className="form-input" required value={regForm.name}
              onChange={e => setRegForm(f => ({ ...f, name: e.target.value }))} />
          </div>
          <div className="form-group">
            <label className="form-label">Username *</label>
            <input className="form-input" required value={regForm.username}
              onChange={e => setRegForm(f => ({ ...f, username: e.target.value }))} />
          </div>
          <div className="form-group">
            <label className="form-label">Email *</label>
            <input className="form-input" type="email" required value={regForm.email}
              onChange={e => setRegForm(f => ({ ...f, email: e.target.value }))} />
          </div>
          <div className="form-group">
            <label className="form-label">Password *</label>
            <input className="form-input" type="password" required value={regForm.password}
              onChange={e => setRegForm(f => ({ ...f, password: e.target.value }))} />
          </div>
          <div className="form-group">
            <label className="form-label">Confirm Password *</label>
            <input className="form-input" type="password" required value={regForm.confirm}
              onChange={e => setRegForm(f => ({ ...f, confirm: e.target.value }))} />
          </div>
          <button className="btn btn-dark" style={{ width: '100%', justifyContent: 'center' }} disabled={busy}>
            {busy ? 'Creating Account…' : 'Create Account'}
          </button>
        </form>
      )}
    </div>
  );
}

/* ── Dashboard Overview ───────────────────────────────── */
function DashboardHome({ user }) {
  return (
    <div style={{ background: 'white', padding: '2rem', boxShadow: 'var(--shadow)' }}>
      <h5 style={{ textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.85rem', marginBottom: '1rem' }}>
        Welcome, {user.name?.split(' ')[0] || user.username}
      </h5>
      <p style={{ color: 'var(--muted)', fontSize: '0.88rem', lineHeight: 1.8 }}>
        From your account dashboard you can view your recent orders, manage your shipping addresses,
        and edit your profile details.
      </p>
    </div>
  );
}

/* ── Orders Tab ───────────────────────────────────────── */
function OrdersTab() {
  const { getMyOrders } = useAuth();
  const orders = getMyOrders();

  if (orders.length === 0) {
    return (
      <div style={{ background: 'white', padding: '3rem 2rem', textAlign: 'center', boxShadow: 'var(--shadow)' }}>
        <i className="bi bi-receipt" style={{ fontSize: '2.5rem', color: 'var(--muted)' }} />
        <p style={{ color: 'var(--muted)', margin: '1rem 0 1.5rem' }}>You haven't placed any orders yet.</p>
        <Link to="/shop" className="btn btn-dark">Start Shopping</Link>
      </div>
    );
  }

  return (
    <div style={{ display: 'grid', gap: '1rem' }}>
      {orders.map(o => (
        <div key={o.id} style={{ background: 'white', padding: '1.5rem', boxShadow: 'var(--shadow)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
            <div>
              <strong style={{ fontSize: '0.85rem' }}>Order #{o.id}</strong>
              <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>
                {new Date(o.date_created).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}
              </div>
            </div>
            <span style={{
              fontSize: '0.68rem', fontWeight: 700, letterSpacing: '1.5px', textTransform: 'uppercase',
              padding: '0.3rem 0.8rem', height: 'fit-content',
              background: o.status === 'completed' ? '#e8f8ee' : '#fff8e5',
              color: o.status === 'completed' ? '#27ae60' : '#b8860b',
            }}>{o.status}</span>
          </div>
          <div style={{ borderTop: '1px solid var(--border)', paddingTop: '0.75rem', display: 'grid', gap: '0.4rem' }}>
            {o.line_items?.map((li, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', color: 'var(--muted)' }}>
                <span>{li.name} × {li.quantity}</span>
                <span>${parseFloat(li.total).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.75rem', paddingTop: '0.75rem', borderTop: '1px solid var(--border)', fontWeight: 700 }}>
            <span style={{ fontSize: '0.8rem', textTransform: 'uppercase' }}>Total</span>
            <span className="text-accent">${parseFloat(o.total).toFixed(2)}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ── Profile Tab ──────────────────────────────────────── */
function ProfileTab({ user }) {
  const { saveProfile } = useAuth();
  const [form, setForm] = useState({
    name: user.name || '',
    email: user.email || '',
    ...user.billing,
  });

  const onChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSave = (e) => {
    e.preventDefault();
    saveProfile({
      ...user,
      name: form.name,
      email: form.email,
      billing: {
        first_name: form.first_name, last_name: form.last_name, address_1: form.address_1,
        city: form.city, state: form.state, postcode: form.postcode, country: form.country || 'US',
        email: form.email, phone: form.phone,
      },
    });
    toast.success('Profile updated successfully.');
  };

  return (
    <form onSubmit={handleSave} style={{ background: 'white', padding: '2rem', boxShadow: 'var(--shadow)' }}>
      <h5 style={{ textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.85rem', marginBottom: '1.5rem' }}>Profile Details</h5>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        <div className="form-group">
          <label className="form-label">Full Name</label>
          <input className="form-input" name="name" value={form.name} onChange={onChange} />
        </div>
        <div className="form-group">
          <label className="form-label">Email</label>
          <input className="form-input" type="email" name="email" value={form.email} onChange={onChange} />
        </div>
        <div className="form-group">
          <label className="form-label">Phone</label>
          <input className="form-input" name="phone" value={form.phone || ''} onChange={onChange} />
        </div>
        <div className="form-group">
          <label className="form-label">Address</label>
          <input className="form-input" name="address_1" value={form.address_1 || ''} onChange={onChange} />
        </div>
        <div className="form-group">
          <label className="form-label">City</label>
          <input className="form-input" name="city" value={form.city || ''} onChange={onChange} />
        </div>
        <div className="form-group">
          <label className="form-label">State</label>
          <input className="form-input" name="state" value={form.state || ''} onChange={onChange} />
        </div>
        <div className="form-group">
          <label className="form-label">Postcode</label>
          <input className="form-input" name="postcode" value={form.postcode || ''} onChange={onChange} />
        </div>
      </div>
      <button className="btn btn-dark" style={{ marginTop: '0.5rem' }}>Save Changes</button>
    </form>
  );
}

/* ── Main Page ────────────────────────────────────────── */
export default function Account() {
  const { user, isLoggedIn, logout } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = searchParams.get('tab') || 'dashboard';
  const [activeTab, setActiveTab] = useState(initialTab);
  const navigate = useNavigate();

  useEffect(() => { setActiveTab(searchParams.get('tab') || 'dashboard'); }, [searchParams]);

  const goTab = (t) => {
    setActiveTab(t);
    setSearchParams(t === 'dashboard' ? {} : { tab: t });
  };

  if (!isLoggedIn) {
    return (
      <>
        <div className="page-banner">
          <h1>My Account</h1>
          <div className="breadcrumb"><Link to="/">Home</Link> <span>/</span> <span>Account</span></div>
        </div>
        <section className="section-pad">
          <div className="container">
            <AuthForms initialTab={searchParams.get('tab')} />
          </div>
        </section>
      </>
    );
  }

  const NAV_ITEMS = [
    ['dashboard', 'bi-speedometer2', 'Dashboard'],
    ['orders', 'bi-card-list', 'My Orders'],
    ['profile', 'bi-person-gear', 'Profile'],
  ];

  return (
    <>
      <div className="page-banner">
        <h1>My Account</h1>
        <div className="breadcrumb"><Link to="/">Home</Link> <span>/</span> <span>Account</span></div>
      </div>
      <section className="section-pad">
        <div className="container">
          <div className="account-layout">
            <aside className="account-sidebar">
              <div className="account-avatar">{(user.name || user.username || '?')[0].toUpperCase()}</div>
              <strong style={{ fontSize: '0.9rem' }}>{user.name}</strong>
              <p style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>{user.email}</p>
              <ul className="account-nav">
                {NAV_ITEMS.map(([key, icon, label]) => (
                  <li key={key}>
                    <button className={`account-nav-btn ${activeTab === key ? 'active' : ''}`} onClick={() => goTab(key)}>
                      <i className={`bi ${icon}`} /> {label}
                    </button>
                  </li>
                ))}
                <li>
                  <button className="account-nav-btn danger" onClick={() => { logout(); navigate('/'); }}>
                    <i className="bi bi-box-arrow-right" /> Sign Out
                  </button>
                </li>
              </ul>
            </aside>
            <div>
              {activeTab === 'dashboard' && <DashboardHome user={user} />}
              {activeTab === 'orders' && <OrdersTab />}
              {activeTab === 'profile' && <ProfileTab user={user} />}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
