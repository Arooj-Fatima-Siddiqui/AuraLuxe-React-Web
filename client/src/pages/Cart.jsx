import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { items, remove, updateQty, totals, SHIPPING, shipping, setShipping } = useCart();
  const navigate = useNavigate();
  const [coupon, setCoupon] = useState('');
  const [discount, setDiscount] = useState(0);

  const applyCoupon = (e) => {
    e.preventDefault();
    if (coupon.toUpperCase() === 'AURA20') {
      setDiscount(totals.subtotal * 0.2);
      alert('Coupon AURA20 applied — 20% off!');
    } else if (coupon.toUpperCase() === 'AURASHIP') {
      setShipping('complimentary');
      alert('Free shipping applied!');
    } else {
      alert('Invalid coupon code.');
    }
  };

  if (items.length === 0) {
    return (
      <section className="section-pad" style={{minHeight:'60vh'}}>
        <div className="container" style={{textAlign:'center'}}>
          <i className="bi bi-bag" style={{fontSize:'4rem', color:'var(--muted)'}} />
          <h2 style={{marginTop:'1rem', textTransform:'uppercase'}}>Your Cart is Empty</h2>
          <p style={{color:'var(--muted)', marginBottom:'2rem'}}>Discover our premium collections.</p>
          <Link to="/shop" className="btn btn-dark">Start Shopping</Link>
        </div>
      </section>
    );
  }

  return (
    <>
      <div className="page-banner">
        <h1>Shopping Cart</h1>
        <div className="breadcrumb">
          <Link to="/">Home</Link> <span>/</span> <span>Cart</span>
        </div>
      </div>

      <section className="section-pad">
        <div className="container">
          <div className="cart-layout">
            {/* Items Table */}
            <div>
              <table className="cart-table">
                <thead>
                  <tr>
                    <th colSpan={2}>Product</th>
                    <th>Price</th>
                    <th>Qty</th>
                    <th>Total</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {items.map(item => (
                    <tr key={item._key}>
                      <td style={{width:90}}>
                        <img className="cart-item-img" src={item.image || 'https://placehold.co/70x90'} alt={item.name} />
                      </td>
                      <td>
                        <div className="cart-item-name">{item.name}</div>
                        <div className="cart-item-attrs">
                          {Object.entries(item.attributes||{}).map(([k,v])=><span key={k}>{k}: {v} &nbsp;</span>)}
                        </div>
                      </td>
                      <td>${item.price.toFixed(2)}</td>
                      <td>
                        <div className="qty-control" style={{transform:'scale(0.9)', transformOrigin:'left'}}>
                          <button className="qty-btn" onClick={() => updateQty(item._key, item.quantity-1)}>-</button>
                          <input className="qty-input" type="number" value={item.quantity} readOnly style={{width:40}} />
                          <button className="qty-btn" onClick={() => updateQty(item._key, item.quantity+1)}>+</button>
                        </div>
                      </td>
                      <td><strong>${(item.price * item.quantity).toFixed(2)}</strong></td>
                      <td>
                        <button style={{background:'none', border:'none', color:'var(--muted)', fontSize:'1rem', cursor:'pointer'}}
                          onClick={() => remove(item._key)}>
                          <i className="bi bi-x-circle" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Shipping Options */}
              <div style={{background:'white', padding:'1.5rem', marginTop:'1.5rem', boxShadow:'var(--shadow)'}}>
                <p style={{fontSize:'0.65rem', letterSpacing:'2px', textTransform:'uppercase', fontWeight:700, marginBottom:'1rem'}}>Shipping Method</p>
                <div style={{display:'grid', gap:'0.75rem'}}>
                  {Object.entries(SHIPPING).map(([key, info]) => (
                    <label key={key} style={{display:'flex', alignItems:'center', gap:'0.75rem', cursor:'pointer', fontSize:'0.85rem'}}>
                      <input type="radio" name="shipping" value={key} checked={shipping===key} onChange={() => setShipping(key)} />
                      <span>{info.name}</span>
                      <strong style={{marginLeft:'auto'}}>{info.price === 0 ? 'Free' : `$${info.price}`}</strong>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Summary */}
            <div className="order-summary-card">
              <h5 style={{textTransform:'uppercase', letterSpacing:'2px', marginBottom:'1.5rem', fontSize:'0.75rem'}}>Order Summary</h5>
              <div className="summary-row"><span>Subtotal</span><span>${totals.subtotal.toFixed(2)}</span></div>
              {discount > 0 && <div className="summary-row" style={{color:'green'}}><span>Discount</span><span>-${discount.toFixed(2)}</span></div>}
              <div className="summary-row"><span>Shipping</span><span>{totals.shipping===0?'Free':`$${totals.shipping.toFixed(2)}`}</span></div>
              <div className="summary-row"><span>Tax (8%)</span><span>${totals.tax.toFixed(2)}</span></div>
              <div className="summary-total">
                <span style={{textTransform:'uppercase', letterSpacing:'1.5px', fontSize:'0.8rem'}}>Total</span>
                <span className="text-accent" style={{fontSize:'1.4rem'}}>${(totals.total - discount).toFixed(2)}</span>
              </div>
              <button className="btn btn-dark" style={{width:'100%', justifyContent:'center', marginTop:'0.5rem'}}
                onClick={() => navigate('/checkout')}>
                Proceed to Checkout <i className="bi bi-arrow-right" />
              </button>
              <Link to="/shop" className="btn btn-outline" style={{width:'100%', justifyContent:'center', marginTop:'0.75rem', fontSize:'0.7rem'}}>
                Continue Shopping
              </Link>
              {/* Coupon */}
              <div style={{marginTop:'1.5rem', borderTop:'1px solid var(--border)', paddingTop:'1.5rem'}}>
                <p style={{fontSize:'0.65rem', letterSpacing:'2px', textTransform:'uppercase', fontWeight:700, marginBottom:'0.75rem'}}>Coupon Code</p>
                <form className="coupon-form" onSubmit={applyCoupon}>
                  <input className="coupon-input" type="text" placeholder="e.g. AURA20" value={coupon}
                    onChange={e => setCoupon(e.target.value)} />
                  <button type="submit" className="coupon-btn">Apply</button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
