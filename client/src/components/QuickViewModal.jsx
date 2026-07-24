import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart }     from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

const PLACEHOLDER = 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=600&auto=format&fit=crop';

export default function QuickViewModal({ product, onClose }) {
  const { add }          = useCart();
  const { toggle, has }  = useWishlist();
  const [selectedAttrs, setSelectedAttrs] = useState({});

  if (!product) return null;

  const price        = parseFloat(product.price || 0);
  const regularPrice = parseFloat(product.regular_price || product.price || 0);
  const isSale       = product.on_sale && product.sale_price;
  const mainImg      = product.images?.[0]?.src || PLACEHOLDER;
  const inWishlist   = has(product.id);

  const selectAttr = (name, value) =>
    setSelectedAttrs(p => ({ ...p, [name]: value }));

  const handleAddCart = () => {
    add(product, 1, selectedAttrs);
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-box">
        <button className="modal-close" onClick={onClose} aria-label="Close">
          <i className="bi bi-x-lg" />
        </button>
        <div className="product-detail-grid" style={{gap:'2rem'}}>
          {/* Image */}
          <div className="gallery-main" style={{height:380}}>
            <img src={mainImg} alt={product.name} />
          </div>

          {/* Info */}
          <div>
            <p style={{fontSize:'0.65rem', letterSpacing:'2px', textTransform:'uppercase', color:'var(--muted)', marginBottom:'0.5rem'}}>
              {product.categories?.[0]?.name || 'Collection'}
            </p>
            <h2 style={{textTransform:'uppercase', marginBottom:'1rem', fontSize:'1.4rem'}}>{product.name}</h2>

            {/* Price */}
            <div className="product-price" style={{marginBottom:'1rem'}}>
              {isSale ? (
                <><span className="price-current" style={{fontSize:'1.6rem'}}>${price.toFixed(2)}</span>
                  <span className="price-regular" style={{fontSize:'1.1rem'}}>${regularPrice.toFixed(2)}</span></>
              ) : (
                <span className="price-normal" style={{fontSize:'1.6rem'}}>${price.toFixed(2)}</span>
              )}
            </div>

            {/* Short Description */}
            <p style={{fontSize:'0.87rem', color:'var(--muted)', lineHeight:1.8, marginBottom:'1.2rem'}}
              dangerouslySetInnerHTML={{__html: product.short_description || product.description?.replace(/<[^>]+>/g,'').slice(0,200)+'...' }} />

            {/* Attributes */}
            {product.attributes?.map(attr => (
              <div key={attr.id} style={{marginBottom:'1rem'}}>
                <p style={{fontSize:'0.6rem', letterSpacing:'2px', textTransform:'uppercase', fontWeight:700, marginBottom:'0.5rem'}}>
                  {attr.name}
                </p>
                <div className="attr-btns">
                  {attr.options.map(opt => (
                    <button key={opt} className={`attr-btn ${selectedAttrs[attr.name]===opt?'active':''}`}
                      onClick={() => selectAttr(attr.name, opt)}>{opt}</button>
                  ))}
                </div>
              </div>
            ))}

            {/* Actions */}
            <div style={{display:'flex', gap:'0.75rem', marginTop:'1.5rem'}}>
              <button className="btn btn-dark" style={{flex:1}} onClick={handleAddCart}
                disabled={product.stock_status==='outofstock'}>
                <i className="bi bi-bag" /> {product.stock_status==='outofstock' ? 'Out of Stock' : 'Add to Cart'}
              </button>
              <button className={`btn ${inWishlist?'btn-dark':'btn-outline'}`}
                style={{padding:'0.85rem 1rem'}} onClick={() => toggle(product)}>
                <i className={`bi ${inWishlist?'bi-heart-fill':'bi-heart'}`} />
              </button>
            </div>

            <Link to={`/product/${product.id}`} className="btn btn-outline" style={{width:'100%', justifyContent:'center', marginTop:'0.75rem'}}>
              View Full Details →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
