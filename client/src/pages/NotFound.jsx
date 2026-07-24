import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="section-pad" style={{ minHeight: '70vh', display: 'flex', alignItems: 'center' }}>
      <div className="container" style={{ textAlign: 'center' }}>
        <h1 style={{ fontSize: 'clamp(4rem, 12vw, 8rem)', color: 'var(--accent)', lineHeight: 1 }}>404</h1>
        <h2 style={{ textTransform: 'uppercase', margin: '1rem 0 0.75rem' }}>Page Not Found</h2>
        <p style={{ color: 'var(--muted)', marginBottom: '2rem' }}>
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/" className="btn btn-dark">Back to Home</Link>
          <Link to="/shop" className="btn btn-outline">Shop Collection</Link>
        </div>
      </div>
    </section>
  );
}
