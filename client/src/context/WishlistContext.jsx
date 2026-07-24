import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import toast from 'react-hot-toast';

const WishlistContext = createContext(null);
const STORAGE_KEY = 'aura_luxe_wishlist';

export function WishlistProvider({ children }) {
  const [items, setItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; }
    catch { return []; }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const toggle = useCallback((product) => {
    setItems(prev => {
      const exists = prev.some(i => i.id === product.id);
      if (exists) {
        toast(`${product.name} removed from wishlist`, { icon: '💔' });
        return prev.filter(i => i.id !== product.id);
      }
      toast.success(`${product.name} added to wishlist`);
      return [...prev, {
        id: product.id,
        name: product.name,
        price: parseFloat(product.price),
        image: product.images?.[0]?.src || '',
        sku: product.sku || '',
        stock_status: product.stock_status,
      }];
    });
  }, []);

  const has  = useCallback((id) => items.some(i => i.id === id), [items]);
  const count = items.length;

  return (
    <WishlistContext.Provider value={{ items, toggle, has, count }}>
      {children}
    </WishlistContext.Provider>
  );
}

export const useWishlist = () => useContext(WishlistContext);
