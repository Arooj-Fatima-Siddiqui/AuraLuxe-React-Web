import { useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

export default function Footer() {
  const [email, setEmail] = useState('');

  const handleNewsletter = (e) => {
    e.preventDefault();
    toast.success('Thank you for subscribing!');
    setEmail('');
  };

  return (
    <footer className="footer">
      {/* Newsletter */}
      <div style={{borderBottom:'1px solid rgba(255,255,255,0.08)', paddingBottom:'3rem', marginBottom:'3rem'}}>
        <div className="container">
          <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'2rem', alignItems:'center'}}>
            <div>
              <h4 style={{textTransform:'uppercase', letterSpacing:'2px', marginBottom:'0.5rem'}}>Subscribe to Our Newsletter</h4>
              <p style={{color:'rgba(255,255,255,0.55)', fontSize:'0.85rem'}}>
                Be first to receive new collection drops, exclusive offers, and editorial stories.
              </p>
            </div>
            <form className="newsletter-form" onSubmit={handleNewsletter}>
              <input className="newsletter-input" type="email" placeholder="Your email address"
                value={email} onChange={e => setEmail(e.target.value)} required />
              <button type="submit" className="newsletter-btn">Subscribe</button>
            </form>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="footer-grid">
          {/* Brand */}
          <div>
            <div className="footer-brand">AURA <span style={{color:'var(--accent)'}}>LUXE</span></div>
            <p className="footer-desc">
              A premium high-end fashion label defining modern tailored elegance.
              Meticulously designed, sustainably sourced, and curated for the refined wardrobe.
            </p>
            <div className="footer-socials">
              {[['bi-facebook','#'],['bi-instagram','#'],['bi-pinterest','#'],['bi-twitter-x','#']].map(([icon, href]) => (
                <a key={icon} href={href} className="social-btn" aria-label={icon}>
                  <i className={`bi ${icon}`} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <div className="footer-title">Quick Links</div>
            <ul className="footer-links">
              {[['Shop Collection','/shop'],['Our Story','/about'],['FAQs','/contact#faq'],['Contact','/contact']].map(([label, to]) => (
                <li key={to}><Link to={to}>{label}</Link></li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <div className="footer-title">Categories</div>
            <ul className="footer-links">
              {[['Outerwear & Coats','outerwear'],['Fine Knitwear','knitwear'],
                ['Tailored Dresses','dresses'],['Premium Accessories','accessories'],
                ['Footwear','footwear']].map(([label, cat]) => (
                <li key={cat}><Link to={`/shop?category=${cat}`}>{label}</Link></li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <div className="footer-title">Client Services</div>
            <div style={{display:'grid', gap:'1rem'}}>
              {[
                ['bi-telephone', '+1 (800) 555-LUXE (Mon–Fri 9am–6pm EST)'],
                ['bi-envelope',  'concierge@auraluxe.com'],
                ['bi-geo-alt',   'Aura Luxe Flagship, Fifth Avenue, NY 10019'],
              ].map(([icon, text]) => (
                <div key={icon} style={{display:'flex', gap:'0.75rem', alignItems:'flex-start'}}>
                  <i className={`bi ${icon}`} style={{color:'var(--accent)', marginTop:'2px'}} />
                  <span style={{fontSize:'0.82rem', color:'rgba(255,255,255,0.6)'}}>{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <p>&copy; 2026 AURA LUXE. All rights reserved. Crafted with precision.</p>
          <div className="payment-icons">
            <i className="bi bi-credit-card" title="Visa / MasterCard" />
            <i className="bi bi-paypal"       title="PayPal" />
            <i className="bi bi-wallet2"      title="Apple Pay" />
          </div>
        </div>
      </div>
    </footer>
  );
}
