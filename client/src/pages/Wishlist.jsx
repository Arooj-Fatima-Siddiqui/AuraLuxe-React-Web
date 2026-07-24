import { Link } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';

export default function Wishlist() {
  const { items, toggle } = useWishlist();
  const { add } = useCart();

  const handleAddToCart = (item) => {
    add({ id: item.id, name: item.name, price: item.price, images: [{ src: item.image }] }, 1);
  };

  if (items.length === 0) {
    return (
      <section className="section-pad" style={{ minHeight: '60vh' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <i className="bi bi-heart" style={{ fontSize: '4rem', color: 'var(--muted)' }} />
          <h2 style={{ marginTop: '1rem', textTransform: 'uppercase' }}>Your Wishlist is Empty</h2>
          <p style={{ color: 'var(--muted)', marginBottom: '2rem' }}>Save the pieces you love for later.</p>
          <Link to="/shop" className="btn btn-dark">Discover Collection</Link>
        </div>
      </section>
    );
  }

  return (
    <>
      <div className="page-banner">
        <h1>My Wishlist</h1>
        <div className="breadcrumb"><Link to="/">Home</Link> <span>/</span> <span>Wishlist</span></div>
      </div>

      <section className="section-pad">
        <div className="container">
          <div className="products-grid">
            {items.map(item => (
              <div key={item.id} className="product-card">
                <div className="product-card-media">
                  <button
                    className="wishlist-btn-card active"
                    onClick={() => toggle(item)}
                    aria-label="Remove from wishlist"
                  >
                    <i className="bi bi-x-lg" />
                  </button>
                  <Link to={`/product/${item.id}`}>
                    <img src={item.image || 'https://placehold.co/400x500'} alt={item.name} loading="lazy" />
                  </Link>
                  <div className="product-actions">
                    <button
                      className="btn btn-dark"
                      disabled={item.stock_status === 'outofstock'}
                      onClick={() => handleAddToCart(item)}
                    >
                      <i className="bi bi-bag" /> {item.stock_status === 'outofstock' ? 'Out of Stock' : 'Add to Cart'}
                    </button>
                  </div>
                </div>
                <div className="product-info">
                  <h3 className="product-name"><Link to={`/product/${item.id}`}>{item.name}</Link></h3>
                  <div className="product-price" style={{ marginTop: '0.4rem' }}>
                    <span className="price-normal">${item.price.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
