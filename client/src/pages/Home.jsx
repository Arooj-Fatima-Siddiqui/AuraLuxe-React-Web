import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getProducts, getCategories } from '../api/woocommerce';
import ProductCard from '../components/ProductCard';

/* ── Skeleton ─────────────────────────────────────── */
function SkeletonGrid({ count = 4 }) {
  return (
    <div className="products-grid">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="skeleton-card">
          <div className="skeleton skeleton-img" />
          <div className="skeleton skeleton-text w-75" style={{marginTop:8}} />
          <div className="skeleton skeleton-text w-50" />
          <div className="skeleton skeleton-text w-25" />
        </div>
      ))}
    </div>
  );
}

/* ── Hero Slides data ─────────────────────────────── */
const HERO_SLIDES = [
  {
    bg: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1400&auto=format&fit=crop',
    tag: 'New Season 2026',
    h1: 'Understated Luxury.\nRefined Silhouette.',
    body: 'Curated wardrobe essentials made from 100% cashmere, organic wools, and premium linen.',
    cta1: { label: 'Explore Collection', to: '/shop' },
    cta2: { label: 'Our Philosophy',     to: '/about' },
  },
  {
    bg: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1400&auto=format&fit=crop',
    tag: 'Limited Release',
    h1: 'Tailored Elegance\n& Precision Craft',
    body: 'Florence handcrafted footwear, virgin-wool suits, and structural bags designed to withstand seasons.',
    cta1: { label: 'New Arrivals', to: '/shop?filter=new' },
  },
];

/* ── Hero ─────────────────────────────────────────── */
function Hero() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setActive(p => (p + 1) % HERO_SLIDES.length), 6000);
    return () => clearInterval(id);
  }, []);
  const slide = HERO_SLIDES[active];

  return (
    <section className="hero">
      <div className="hero-slide" style={{ backgroundImage: `url(${slide.bg})` }} />
      <div className="hero-overlay" />
      <div className="hero-content container" style={{width:'100%'}}>
        <span className="hero-tag">{slide.tag}</span>
        <h1 style={{whiteSpace:'pre-line'}}>{slide.h1}</h1>
        <p>{slide.body}</p>
        <div className="hero-btns">
          <Link to={slide.cta1.to} className="btn btn-light">{slide.cta1.label}</Link>
          {slide.cta2 && <Link to={slide.cta2.to} className="btn btn-outline-light">{slide.cta2.label}</Link>}
        </div>
      </div>
      {/* Dots */}
      <div style={{position:'absolute', bottom:'2rem', left:'50%', transform:'translateX(-50%)', display:'flex', gap:'8px'}}>
        {HERO_SLIDES.map((_, i) => (
          <button key={i} onClick={() => setActive(i)} style={{
            width: i === active ? 28 : 8, height: 8, borderRadius: 4,
            background: i === active ? 'var(--accent)' : 'rgba(255,255,255,0.5)',
            border: 'none', transition: 'all 0.3s', cursor: 'pointer',
          }} />
        ))}
      </div>
    </section>
  );
}

/* ── Categories Section ───────────────────────────── */
function CategoriesSection() {
  const [cats, setCats] = useState([]);
  const [loading, setLoading] = useState(true);
  const FALLBACK_IMGS = [
    'https://images.unsplash.com/photo-1544022613-e87ca75a784a?q=80&w=600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=600&auto=format&fit=crop',
  ];

  useEffect(() => {
    getCategories({ per_page: 3, hide_empty: true })
      .then(r => setCats(r.data))
      .catch(() => setCats([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="section-pad" style={{background:'white'}}>
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Shop by Segment</span>
          <h2>Featured Categories</h2>
        </div>
        {loading ? (
          <div style={{display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'1.5rem'}}>
            {[1,2,3].map(i => <div key={i} className="skeleton" style={{height:380}} />)}
          </div>
        ) : (
          <div className="categories-grid">
            {cats.slice(0, 3).map((cat, idx) => {
              const img = cat.image?.src || FALLBACK_IMGS[idx % FALLBACK_IMGS.length];
              return (
                <Link key={cat.id} to={`/shop?category=${cat.slug}`} className="category-card">
                  <img src={img} alt={cat.name} loading="lazy" />
                  <div className="category-card-overlay" />
                  <div className="category-card-info">
                    <h3>{cat.name}</h3>
                    <span>View Collection →</span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

/* ── Products Tabs Section ────────────────────────── */
const TABS = [
  { key: 'new',      label: 'New Arrivals',     params: { orderby:'date', order:'desc' } },
  { key: 'sale',     label: 'Limited Sale',      params: { on_sale: true } },
  { key: 'featured', label: 'Featured Editorial', params: { featured: true } },
];

function ProductTabsSection() {
  const [activeTab, setActiveTab] = useState('new');
  const [products, setProducts]   = useState({});
  const [loading,  setLoading]    = useState(false);

  const loadTab = async (key) => {
    if (products[key]) return;
    setLoading(true);
    try {
      const tab = TABS.find(t => t.key === key);
      const res = await getProducts({ per_page: 4, ...tab.params });
      setProducts(p => ({ ...p, [key]: res.data }));
    } catch { setProducts(p => ({ ...p, [key]: [] })); }
    finally { setLoading(false); }
  };

  useEffect(() => { loadTab('new'); }, []);

  const handleTab = (key) => {
    setActiveTab(key);
    loadTab(key);
  };

  const list = products[activeTab] || [];

  return (
    <section className="section-pad">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Seasonal Highlights</span>
          <h2>Curated Offerings</h2>
        </div>
        <div className="tabs-nav">
          {TABS.map(t => (
            <button key={t.key} className={`tab-btn ${activeTab === t.key ? 'active' : ''}`}
              onClick={() => handleTab(t.key)}>{t.label}</button>
          ))}
        </div>
        {loading ? <SkeletonGrid /> : (
          list.length > 0 ? (
            <div className="products-grid">
              {list.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          ) : (
            <p style={{textAlign:'center', color:'var(--muted)'}}>No products available in this section.</p>
          )
        )}
        <div style={{textAlign:'center', marginTop:'2.5rem'}}>
          <Link to="/shop" className="btn btn-outline">View All Products</Link>
        </div>
      </div>
    </section>
  );
}

/* ── Promo Banner ─────────────────────────────────── */
function PromoBanner() {
  return (
    <div className="promo-banner">
      <img src="https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=1400&auto=format&fit=crop" alt="Silk Experience" loading="lazy" />
      <div className="promo-overlay" />
      <div className="promo-content container" style={{width:'100%'}}>
        <span className="hero-tag">Limited Release</span>
        <h2>THE SILK EXPERIENCE</h2>
        <p>Made using Italian raw crêpe silk, bias-cut for anatomical perfection. 20% off during our capsule introduction.</p>
        <Link to="/shop?search=silk" className="btn btn-outline-light">Purchase Capsule</Link>
      </div>
    </div>
  );
}

/* ── Testimonials ─────────────────────────────────── */
const REVIEWS = [
  { name:'Isabella K.', text:'The linen trench coat is beyond expectations. Excellent silhouette, comfortable lining, and premium details.' },
  { name:'Charles G.',  text:'Unrivaled softness from the cashmere crewneck. Beautifully minimalist — it fits perfectly.' },
];

function Testimonials() {
  return (
    <section className="section-pad" style={{background:'white'}}>
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Client Feedback</span>
          <h2>Our Reviews</h2>
        </div>
        <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(300px, 1fr))', gap:'1.5rem', maxWidth:900, margin:'0 auto'}}>
          {REVIEWS.map(r => (
            <div key={r.name} style={{background:'var(--bg)', padding:'2rem'}}>
              <div style={{color:'var(--accent)', fontSize:'0.8rem', marginBottom:'1rem'}}>
                {[1,2,3,4,5].map(i => <i key={i} className="bi bi-star-fill" />)}
              </div>
              <p style={{fontSize:'0.88rem', color:'var(--muted)', lineHeight:1.8, fontStyle:'italic'}}>&ldquo;{r.text}&rdquo;</p>
              <h6 style={{marginTop:'1.2rem', fontSize:'0.7rem', letterSpacing:'2px', textTransform:'uppercase'}}>{r.name}</h6>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Main Page ────────────────────────────────────── */
export default function Home() {
  return (
    <>
      <Hero />
      <CategoriesSection />
      <ProductTabsSection />
      <PromoBanner />
      <Testimonials />
    </>
  );
}
