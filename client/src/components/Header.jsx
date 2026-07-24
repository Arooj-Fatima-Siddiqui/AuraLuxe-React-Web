import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useCart }     from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useAuth }     from '../context/AuthContext';

export default function Header() {
  const { count: cartCount } = useCart();
  const { count: wishCount } = useWishlist();
  const { user, logout, isLoggedIn } = useAuth();
  const navigate = useNavigate();

  const [scrolled,      setScrolled]      = useState(false);
  const [mobileOpen,    setMobileOpen]    = useState(false);
  const [searchOpen,    setSearchOpen]    = useState(false);
  const [searchQuery,   setSearchQuery]   = useState('');
  const [userDropOpen,  setUserDropOpen]  = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <>
      {/* Announcement Bar */}
      <div className="announcement-bar">
        Complimentary Worldwide Delivery on Orders Over $500 &bull; Use code: <strong>AURASHIP</strong>
      </div>

      {/* Navbar */}
      <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="navbar-inner">
          {/* Brand */}
          <Link to="/" className="navbar-brand">
            AURA <span className="text-accent">LUXE</span>
          </Link>

          {/* Desktop Nav */}
          <nav>
            <ul className="nav-links">
              <li><NavLink to="/">Home</NavLink></li>
              <li><NavLink to="/shop">Shop</NavLink></li>
              <li><NavLink to="/about">Our Story</NavLink></li>
              <li><NavLink to="/contact">Contact</NavLink></li>
            </ul>
          </nav>

          {/* Icons */}
          <div className="nav-icons">
            {/* Search */}
            <button className="nav-icon-btn" onClick={() => setSearchOpen(true)} aria-label="Search">
              <i className="bi bi-search" />
            </button>

            {/* User */}
            <div className="dropdown">
              <button className="nav-icon-btn" onClick={() => setUserDropOpen(p => !p)} aria-label="Account">
                <i className="bi bi-person" />
              </button>
              <div className={`dropdown-menu ${userDropOpen ? 'open' : ''}`} onMouseLeave={() => setUserDropOpen(false)}>
                {isLoggedIn ? (
                  <>
                    <span style={{ display:'block', padding:'0.5rem', fontSize:'0.75rem', fontWeight:700, borderBottom:'1px solid var(--border)' }}>
                      {user.name}
                    </span>
                    <Link to="/account" onClick={() => setUserDropOpen(false)}>
                      <i className="bi bi-speedometer2" style={{marginRight:'8px'}} />Dashboard
                    </Link>
                    <Link to="/account?tab=orders" onClick={() => setUserDropOpen(false)}>
                      <i className="bi bi-card-list" style={{marginRight:'8px'}} />My Orders
                    </Link>
                    <button onClick={() => { logout(); setUserDropOpen(false); }} style={{color:'#c0392b'}}>
                      <i className="bi bi-box-arrow-right" style={{marginRight:'8px'}} />Sign Out
                    </button>
                  </>
                ) : (
                  <>
                    <Link to="/account" onClick={() => setUserDropOpen(false)}>Sign In</Link>
                    <Link to="/account?tab=register" onClick={() => setUserDropOpen(false)}>Register</Link>
                  </>
                )}
              </div>
            </div>

            {/* Wishlist */}
            <Link to="/wishlist" className="nav-icon-btn" aria-label="Wishlist" style={{position:'relative'}}>
              <i className="bi bi-heart" />
              {wishCount > 0 && <span className="nav-badge">{wishCount}</span>}
            </Link>

            {/* Cart */}
            <Link to="/cart" className="nav-icon-btn" aria-label="Cart" style={{position:'relative'}}>
              <i className="bi bi-bag" />
              {cartCount > 0 && <span className="nav-badge">{cartCount}</span>}
            </Link>

            {/* Mobile Burger */}
            <button className="mobile-menu-btn" onClick={() => setMobileOpen(true)} aria-label="Menu">
              <i className="bi bi-list" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Nav */}
      <nav className={`mobile-nav ${mobileOpen ? 'open' : ''}`}>
        <button className="mobile-nav-close" onClick={() => setMobileOpen(false)} aria-label="Close">
          <i className="bi bi-x-lg" />
        </button>
        <div className="navbar-brand" style={{fontSize:'1.4rem'}}>AURA <span className="text-accent">LUXE</span></div>
        <ul>
          {[['/', 'Home'], ['/shop', 'Shop All'], ['/about', 'Our Story'], ['/contact', 'Contact'],
            ['/wishlist', 'Wishlist'], ['/account', 'My Account']].map(([to, label]) => (
            <li key={to}><Link to={to} onClick={() => setMobileOpen(false)}>{label}</Link></li>
          ))}
        </ul>
      </nav>

      {/* Search Overlay */}
      <div className={`search-overlay ${searchOpen ? 'open' : ''}`}>
        <button className="search-close" onClick={() => setSearchOpen(false)} aria-label="Close search">
          <i className="bi bi-x-lg" />
        </button>
        <div className="search-form">
          <form onSubmit={handleSearch}>
            <input
              className="search-input"
              type="text"
              placeholder="What are you looking for?"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              autoFocus
            />
          </form>
          <div style={{marginTop:'2rem', display:'flex', gap:'0.75rem', flexWrap:'wrap'}}>
            {['Trench Coat', 'Cashmere', 'Silk Dress', 'Leather', 'Loafers'].map(term => (
              <button key={term} className="btn btn-outline" style={{padding:'0.5rem 1.2rem', fontSize:'0.7rem'}}
                onClick={() => { navigate(`/shop?search=${term}`); setSearchOpen(false); }}>
                {term}
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
