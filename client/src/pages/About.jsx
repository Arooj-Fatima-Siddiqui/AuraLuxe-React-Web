import { Link } from 'react-router-dom';

const VALUES = [
  { icon: 'bi-gem', title: 'Uncompromising Quality', text: 'Every piece is crafted from the finest cashmere, wool, silk, and leather sourced from trusted mills across Italy and Belgium.' },
  { icon: 'bi-leaf', title: 'Responsible Sourcing', text: 'We partner with ethical manufacturers who share our commitment to fair labor and sustainable material sourcing.' },
  { icon: 'bi-scissors', title: 'Precision Tailoring', text: 'Our design studio obsesses over silhouette, drape, and finish — details that separate luxury from the ordinary.' },
  { icon: 'bi-infinity', title: 'Built to Last', text: 'We design timeless wardrobe staples meant to be worn for years, not seasons.' },
];

const TIMELINE = [
  { year: '2018', text: 'Aura Luxe founded in New York with a single collection of tailored outerwear.' },
  { year: '2020', text: 'Expanded into cashmere knitwear and premium leather accessories.' },
  { year: '2023', text: 'Opened our Fifth Avenue flagship atelier and began international shipping.' },
  { year: '2026', text: 'Launched our fully redesigned digital flagship — the experience you\'re browsing now.' },
];

export default function About() {
  return (
    <>
      <div className="page-banner">
        <h1>Our Story</h1>
        <div className="breadcrumb"><Link to="/">Home</Link> <span>/</span> <span>Our Story</span></div>
      </div>

      {/* Hero Story */}
      <section className="section-pad" style={{ background: 'white' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'center' }}>
          <div>
            <span className="section-tag">Understated Luxury Since 2018</span>
            <h2 style={{ textTransform: 'uppercase', fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', marginBottom: '1.2rem' }}>
              Crafted for the Modern Wardrobe
            </h2>
            <p style={{ color: 'var(--muted)', fontSize: '0.92rem', lineHeight: 1.9, marginBottom: '1.2rem' }}>
              Aura Luxe was founded on a simple idea: luxury should feel effortless. We design considered,
              timeless pieces from the world's finest natural fibers — cashmere, virgin wool, silk, and
              full-grain leather — cut with precision and built to outlast passing trends.
            </p>
            <p style={{ color: 'var(--muted)', fontSize: '0.92rem', lineHeight: 1.9 }}>
              From our first capsule of tailored trench coats to today's full collection of ready-to-wear,
              accessories, and footwear, every Aura Luxe piece is designed in-house and produced in small,
              carefully managed batches to preserve quality over volume.
            </p>
          </div>
          <div style={{ height: 420, overflow: 'hidden' }}>
            <img
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=900&auto=format&fit=crop"
              alt="Aura Luxe atelier"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-pad">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">What We Stand For</span>
            <h2>Our Philosophy</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem' }}>
            {VALUES.map(v => (
              <div key={v.title} style={{ background: 'white', padding: '2rem 1.5rem', textAlign: 'center', boxShadow: 'var(--shadow)' }}>
                <i className={`bi ${v.icon}`} style={{ fontSize: '2rem', color: 'var(--accent)' }} />
                <h5 style={{ textTransform: 'uppercase', fontSize: '0.85rem', margin: '1rem 0 0.75rem', letterSpacing: '1px' }}>{v.title}</h5>
                <p style={{ fontSize: '0.82rem', color: 'var(--muted)', lineHeight: 1.8 }}>{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-pad" style={{ background: 'white' }}>
        <div className="container" style={{ maxWidth: 800 }}>
          <div className="section-header">
            <span className="section-tag">Our Journey</span>
            <h2>Milestones</h2>
          </div>
          <div style={{ display: 'grid', gap: '1.5rem' }}>
            {TIMELINE.map(t => (
              <div key={t.year} style={{ display: 'flex', gap: '1.5rem', borderBottom: '1px solid var(--border)', paddingBottom: '1.5rem' }}>
                <strong style={{ fontSize: '1.2rem', color: 'var(--accent)', minWidth: 70 }}>{t.year}</strong>
                <p style={{ fontSize: '0.9rem', color: 'var(--muted)', lineHeight: 1.8 }}>{t.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-pad" style={{ textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ textTransform: 'uppercase', marginBottom: '1.2rem' }}>Explore The Collection</h2>
          <p style={{ color: 'var(--muted)', maxWidth: 500, margin: '0 auto 2rem' }}>
            Discover the pieces that define understated luxury.
          </p>
          <Link to="/shop" className="btn btn-dark">Shop Now</Link>
        </div>
      </section>
    </>
  );
}
