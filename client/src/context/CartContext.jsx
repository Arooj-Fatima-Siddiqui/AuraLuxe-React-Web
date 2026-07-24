import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import toast from 'react-hot-toast';

const CartContext = createContext(null);
const STORAGE_KEY = 'aura_luxe_cart';
const TAX_RATE    = 0.08;
const SHIPPING = {
  standard:      { name: 'Standard Delivery (3–5 days)',    price: 15 },
  express:       { name: 'Express Shipping (1–2 days)',      price: 35 },
  complimentary: { name: 'Complimentary Shipping',           price: 0  },
};

export function CartProvider({ children }) {
  const [items, setItems]       = useState(() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; }
    catch { return []; }
  });
  const [shipping, setShipping] = useState('standard');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const makeKey = (id, attrs) => `${id}-${JSON.stringify(attrs)}`;

  const add = useCallback((product, quantity = 1, attributes = {}) => {
    const key  = makeKey(product.id, attributes);
    const image = product.images?.[0]?.src || '';
    setItems(prev => {
      const existing = prev.find(i => i._key === key);
      if (existing) {
        return prev.map(i => i._key === key ? { ...i, quantity: i.quantity + quantity } : i);
      }
      return [...prev, {
        _key: key,
        id: product.id,
        name: product.name,
        price: parseFloat(product.price),
        image,
        attributes,
        quantity,
      }];
    });
    toast.success(`${product.name} added to cart`);
  }, []);

  const remove = useCallback((key) => {
    setItems(prev => prev.filter(i => i._key !== key));
  }, []);

  const updateQty = useCallback((key, qty) => {
    if (qty < 1) return;
    setItems(prev => prev.map(i => i._key === key ? { ...i, quantity: qty } : i));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const totals = (() => {
    const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
    const ship     = subtotal > 500 ? 0 : SHIPPING[shipping]?.price ?? 15;
    const tax      = subtotal * TAX_RATE;
    return { subtotal, shipping: ship, tax, total: subtotal + ship + tax };
  })();

  const count = items.reduce((s, i) => s + i.quantity, 0);

  return (
    <CartContext.Provider value={{ items, add, remove, updateQty, clear, totals, count, shipping, setShipping, SHIPPING }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
