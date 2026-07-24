import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getProduct, getProducts, getReviews } from '../api/woocommerce';
import { useCart }     from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import ProductCard from '../components/ProductCard';

const PLACEHOLDER = 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=600&auto=format&fit=crop';

function Stars({ rating, size = '0.9rem', interactive = false, onRate }) {
  return (
    <div style={{color:'var(--accent)', fontSize:size, display:'flex', gap:'2px'}}>
      {[1,2,3,4,5].map(i => (
        <i key={i}
          className={`bi ${i <= rating ? 'bi-star-fill' : i - 0.5 <= rating ? 'bi-star-half' : 'bi-star'}`}
          style={interactive ? {cursor:'pointer'} : {}}
          onClick={() => interactive && onRate && onRate(i)} />
      ))}
    </div>
  );
}

export default function ProductDetails() {
  const { id }     = useParams();
  const navigate   = useNavigate();
  const { add }    = useCart();
  const { toggle, has } = useWishlist();

  const [product,   setProduct]   = useState(null);
  const [loading,   setLoading]   = useState(true);
  const [mainImg,   setMainImg]   = useState('');
  const [qty,       setQty]       = useState(1);
  const [attrs,     setAttrs]     = useState({});
  const [reviews,   setReviews]   = useState([]);
  const [related,   setRelated]   = useState([]);
  const [tab,       setTab]       = useState('desc');
  const [formRating,setFormRating]= useState(5);

  useEffect(() => {
    setLoading(true);
    getProduct(id)
      .then(r => {
        const p = r.data;
        setProduct(p);
        setMainImg(p.images?.[0]?.src || PLACEHOLDER);
        // Pre-select first option of each attribute
        const def = {};
        p.attributes?.forEach(a => { def[a.name] = a.options[0]; });
        setAttrs(def);
        // Load related & reviews
        const catSlug = p.categories?.[0]?.slug;
        if (catSlug) getProducts({ category: catSlug, per_page: 4 }).then(r => setRelated(r.data.filter(x => x.id !== p.id)));
        getReviews({ product: id }).then(r => setReviews(r.data)).catch(() => {});
      })
      .catch(() => navigate('/shop'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div style={{padding:'6rem 0', textAlign:'center'}}>
        <div style={{width:40,height:40,border:'3px solid var(--border)',borderTopColor:'var(--primary)',borderRadius:'50%',animation:'spin 0.8s linear infinite',margin:'0 auto'}} />
        <p style={{marginTop:'1rem', color:'var(--muted)', letterSpacing:'2px', textTransform:'uppercase', fontSize:'0.75rem'}}>Loading item…</p>
        <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
      </div>
    );
  }

  if (!product) return null;

  const price        = parseFloat(product.price || 0);
  const regularPrice = parseFloat(product.regular_price || product.price || 0);
  const isSale       = product.on_sale && product.sale_price;
  const isOutOfStock = product.stock_status === 'outofstock';
  const inWishlist   = has(product.id);
  const rating       = parseFloat(product.average_rating || 0);

  const handleAddCart = () => {
    add(product, qty, attrs);
    navigate('/cart');
  };

  return (
    <>
      {/* Breadcrumb */}
      <div className="page-banner" style={{padding:'1.5rem 0'}}>
        <div className="breadcrumb">
          <Link to="/">Home</Link> <span>/</span>
          <Link to="/shop">Shop</Link> <span>/</span>
          <span>{product.name}</span>
        </div>
      </div>

      <section className="section-pad">
        <div className="container">
          <div className="product-detail-grid">
            {/* Gallery */}
            <div>
              <div className="gallery-main">
                <img src={mainImg} alt={product.name} />
              </div>
              <div className="gallery-thumbs">
                {product.images?.map((img, i) => (
                  <div key={i} className={`gallery-thumb ${mainImg === img.src ? 'active' : ''}`}
                    onClick={() => setMainImg(img.src)}>
                    <img src={img.src} alt={product.name} />
                  </div>
                ))}
              </div>
            </div>

            {/* Info */}
            <div>
              <p style={{fontSize:'0.65rem', letterSpacing:'2px', textTransform:'uppercase', color:'var(--muted)', marginBottom:'0.5rem'}}>
                {product.categories?.[0]?.name || 'Collection'}
              </p>

              <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'0.75rem'}}>
                <h1 style={{fontSize:'clamp(1.4rem,3vw,2rem)', textTransform:'uppercase'}}>{product.name}</h1>
                <button
                  onClick={() => toggle(product)}
                  style={{background:inWishlist?'var(--primary)':'white', border:'1px solid var(--border)',
                    borderRadius:'50%', width:44, height:44, display:'flex', alignItems:'center', justifyContent:'center',
                    color:inWishlist?'white':'var(--text)', fontSize:'1.1rem', flexShrink:0, marginLeft:'1rem', transition:'all 0.3s'}}>
                  <i className={`bi ${inWishlist ? 'bi-heart-fill' : 'bi-heart'}`} />
                </button>
              </div>

              {/* Rating */}
              <div style={{display:'flex', alignItems:'center', gap:'0.5rem', marginBottom:'1rem'}}>
                <Stars rating={rating} />
                <span style={{fontSize:'0.75rem', color:'var(--muted)'}}>({product.rating_count || 0} reviews)</span>
              </div>

              {/* Price */}
              <div className="product-price" style={{marginBottom:'1.5rem'}}>
                {isSale ? (
                  <><span className="price-current" style={{fontSize:'1.8rem'}}>${price.toFixed(2)}</span>
                    <span className="price-regular" style={{fontSize:'1.2rem'}}>${regularPrice.toFixed(2)}</span></>
                ) : (
                  <span className="price-normal" style={{fontSize:'1.8rem'}}>${price.toFixed(2)}</span>
                )}
              </div>

              {/* Short Desc */}
              <div style={{fontSize:'0.87rem', color:'var(--muted)', lineHeight:1.9, marginBottom:'1.5rem'}}
                dangerouslySetInnerHTML={{__html: product.short_description || '' }} />

              {/* Attributes */}
              {product.attributes?.map(attr => (
                <div key={attr.id} style={{marginBottom:'1.2rem'}}>
                  <p style={{fontSize:'0.6rem', letterSpacing:'2px', textTransform:'uppercase', fontWeight:700, marginBottom:'0.6rem'}}>
                    {attr.name}
                  </p>
                  <div className="attr-btns">
                    {attr.options.map(opt => (
                      <button key={opt} className={`attr-btn ${attrs[attr.name]===opt?'active':''}`}
                        onClick={() => setAttrs(p => ({...p, [attr.name]: opt}))}>{opt}</button>
                    ))}
                  </div>
                </div>
              ))}

              {/* Qty + Add */}
              <div style={{display:'flex', gap:'1rem', marginTop:'1.5rem', alignItems:'center', flexWrap:'wrap'}}>
                <div className="qty-control">
                  <button className="qty-btn" onClick={() => setQty(q => Math.max(1, q-1))}>-</button>
                  <input className="qty-input" type="number" value={qty} readOnly />
                  <button className="qty-btn" onClick={() => setQty(q => q+1)}>+</button>
                </div>
                <button className="btn btn-dark" style={{flex:1, justifyContent:'center'}}
                  onClick={handleAddCart} disabled={isOutOfStock}>
                  <i className="bi bi-bag" /> {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
                </button>
              </div>

              {/* Meta */}
              <div style={{marginTop:'2rem', paddingTop:'1.5rem', borderTop:'1px solid var(--border)', fontSize:'0.8rem', color:'var(--muted)', display:'grid', gap:'0.4rem'}}>
                <p>SKU: <strong style={{color:'var(--text)'}}>{product.sku || 'N/A'}</strong></p>
                <p>Availability: <strong style={{color:isOutOfStock?'#c0392b':'#27ae60'}}>{isOutOfStock?'Out of Stock':'In Stock'}</strong></p>
                {product.tags?.length > 0 && <p>Tags: <strong style={{color:'var(--text)'}}>{product.tags.map(t=>t.name).join(', ')}</strong></p>}
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div style={{marginTop:'4rem'}}>
            <div className="tabs-nav" style={{justifyContent:'flex-start'}}>
              {[['desc','Description'], ['reviews',`Reviews (${reviews.length})`]].map(([key, label]) => (
                <button key={key} className={`tab-btn ${tab===key?'active':''}`} onClick={() => setTab(key)}>
                  {label}
                </button>
              ))}
            </div>
            <div style={{background:'white', padding:'2rem', boxShadow:'var(--shadow)'}}>
              {tab === 'desc' && (
                <div style={{fontSize:'0.9rem', color:'var(--muted)', lineHeight:1.9, maxWidth:720}}
                  dangerouslySetInnerHTML={{__html: product.description || '<p>No description available.</p>' }} />
              )}
              {tab === 'reviews' && (
                <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'3rem'}}>
                  <div>
                    <h5 style={{textTransform:'uppercase', marginBottom:'1.5rem', fontSize:'0.75rem', letterSpacing:'2px'}}>Customer Reviews</h5>
                    {reviews.length === 0 ? (
                      <p style={{color:'var(--muted)', fontSize:'0.87rem'}}>No reviews yet. Be the first!</p>
                    ) : reviews.map(rev => (
                      <div key={rev.id} style={{borderBottom:'1px solid var(--border)', paddingBottom:'1rem', marginBottom:'1rem'}}>
                        <div style={{display:'flex', justifyContent:'space-between', marginBottom:'0.4rem'}}>
                          <strong style={{fontSize:'0.75rem', textTransform:'uppercase', letterSpacing:'1px'}}>{rev.reviewer}</strong>
                          <span style={{fontSize:'0.7rem', color:'var(--muted)'}}>{new Date(rev.date_created).toLocaleDateString()}</span>
                        </div>
                        <Stars rating={rev.rating} size="0.75rem" />
                        <p style={{marginTop:'0.5rem', fontSize:'0.85rem', color:'var(--muted)'}} dangerouslySetInnerHTML={{__html:rev.review}} />
                      </div>
                    ))}
                  </div>
                  <div>
                    <h5 style={{textTransform:'uppercase', marginBottom:'1.5rem', fontSize:'0.75rem', letterSpacing:'2px'}}>Write a Review</h5>
                    <form onSubmit={e => { e.preventDefault(); alert('Review submitted!'); }}>
                      <div style={{marginBottom:'1rem'}}>
                        <p style={{fontSize:'0.6rem', letterSpacing:'2px', textTransform:'uppercase', fontWeight:700, marginBottom:'0.5rem'}}>Your Rating</p>
                        <Stars rating={formRating} size="1.4rem" interactive onRate={setFormRating} />
                      </div>
                      {[['Name','text',true],['Email','email',true]].map(([ph,type,req]) => (
                        <div key={ph} className="form-group">
                          <input className="form-input" type={type} placeholder={ph} required={req} />
                        </div>
                      ))}
                      <div className="form-group">
                        <textarea className="form-input" rows={4} placeholder="Share your experience…" required style={{resize:'vertical'}} />
                      </div>
                      <button type="submit" className="btn btn-dark" style={{width:'100%', justifyContent:'center'}}>Submit Review</button>
                    </form>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Related Products */}
          {related.length > 0 && (
            <div style={{marginTop:'4rem'}}>
              <div className="section-header">
                <h3 style={{textTransform:'uppercase', fontSize:'1.4rem'}}>You May Also Like</h3>
              </div>
              <div className="products-grid">
                {related.slice(0,4).map(p => <ProductCard key={p.id} product={p} />)}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
