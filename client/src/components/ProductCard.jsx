import { Link } from 'react-router-dom';
import { useCart }     from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

const PLACEHOLDER = 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=400&auto=format&fit=crop';

function Stars({ rating }) {
  return (
    <div className="product-stars">
      {[1,2,3,4,5].map(i => (
        <i key={i} className={`bi ${i <= rating ? 'bi-star-fill' : i - 0.5 <= rating ? 'bi-star-half' : 'bi-star'}`} />
      ))}
    </div>
  );
}

export default function ProductCard({ product, onQuickView }) {
  const { add }    = useCart();
  const { toggle, has } = useWishlist();

  const id           = product.id;
  const name         = product.name;
  const price        = parseFloat(product.price || 0);
  const regularPrice = parseFloat(product.regular_price || product.price || 0);
  const isSale       = product.on_sale && product.sale_price;
  const discount     = isSale ? Math.round(((regularPrice - price) / regularPrice) * 100) : 0;
  const isOutOfStock = product.stock_status === 'outofstock';
  const inWishlist   = has(id);
  const mainImg      = product.images?.[0]?.src || PLACEHOLDER;
  const hoverImg     = product.images?.[1]?.src || mainImg;
  const category     = product.categories?.[0]?.name || 'Collection';
  const rating       = parseFloat(product.average_rating || 0);
  const ratingCount  = product.rating_count || 0;

  return (
    <div className="product-card">
      {/* Media */}
      <div className="product-card-media">
        {/* Badges */}
        <div className="product-badges">
          {isSale       && <span className="badge badge-sale">-{discount}%</span>}
          {isOutOfStock && <span className="badge badge-sold-out">Sold Out</span>}
          {product.featured && !isSale && <span className="badge badge-limited">Limited</span>}
        </div>

        {/* Wishlist */}
        <button
          className={`wishlist-btn-card ${inWishlist ? 'active' : ''}`}
          onClick={() => toggle(product)}
          aria-label="Toggle wishlist"
        >
          <i className={`bi ${inWishlist ? 'bi-heart-fill' : 'bi-heart'}`} />
        </button>

        {/* Images */}
        <Link to={`/product/${id}`}>
          <img src={mainImg} alt={name} loading="lazy" />
          {hoverImg !== mainImg && (
            <img src={hoverImg} alt={`${name} detail`} className="img-hover" loading="lazy" />
          )}
        </Link>

        {/* Quick Actions */}
        <div className="product-actions">
          <button
            className="btn btn-dark"
            disabled={isOutOfStock}
            onClick={() => add(product, 1)}
          >
            <i className="bi bi-bag" /> {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
          </button>
          {onQuickView && (
            <button className="btn btn-outline btn-icon" onClick={() => onQuickView(product)} title="Quick View">
              <i className="bi bi-eye" />
            </button>
          )}
        </div>
      </div>

      {/* Info */}
      <div className="product-info">
        <p className="product-category">{category}</p>
        <h3 className="product-name">
          <Link to={`/product/${id}`}>{name}</Link>
        </h3>
        <Stars rating={rating} />
        <span style={{fontSize:'0.68rem', color:'var(--muted)', marginLeft:'4px'}}>({ratingCount})</span>
        <div className="product-price" style={{marginTop:'0.4rem'}}>
          {isSale ? (
            <>
              <span className="price-current">${price.toFixed(2)}</span>
              <span className="price-regular">${regularPrice.toFixed(2)}</span>
            </>
          ) : (
            <span className="price-normal">${price.toFixed(2)}</span>
          )}
        </div>
      </div>
    </div>
  );
}
