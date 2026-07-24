import { createContext, useContext, useState, useCallback } from 'react';

const AuthContext = createContext(null);
const SESSION_KEY = 'aura_luxe_session';
const USERS_KEY   = 'aura_luxe_users';
const ORDERS_PREFIX = 'aura_luxe_orders_';

const getUsers = () => {
  try {
    const data = JSON.parse(localStorage.getItem(USERS_KEY)) || [];
    // Seed default demo user
    if (!data.length) {
      const demo = {
        id: 10001, username: 'guest', email: 'guest@auraluxe.com',
        password: 'password', name: 'Eleanor Vance',
        billing: { first_name:'Eleanor', last_name:'Vance', address_1:'12 Luxury Blvd',
                   city:'New York', state:'NY', postcode:'10001', country:'US',
                   email:'guest@auraluxe.com', phone:'212-555-0199' },
        shipping: { first_name:'Eleanor', last_name:'Vance', address_1:'12 Luxury Blvd',
                    city:'New York', state:'NY', postcode:'10001', country:'US' },
      };
      localStorage.setItem(USERS_KEY, JSON.stringify([demo]));
      return [demo];
    }
    return data;
  } catch { return []; }
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(sessionStorage.getItem(SESSION_KEY)) || null; }
    catch { return null; }
  });

  const login = useCallback((emailOrUsername, password) => {
    const users = getUsers();
    const found = users.find(
      u => (u.email === emailOrUsername || u.username === emailOrUsername) && u.password === password
    );
    if (!found) throw new Error('Invalid email/username or password.');
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(found));
    setUser(found);
    return found;
  }, []);

  const register = useCallback((username, email, password, name) => {
    const users = getUsers();
    if (users.some(u => u.email === email || u.username === username))
      throw new Error('User with this email or username already exists.');
    const newUser = {
      id: Date.now(), username, email, password, name,
      billing:  { first_name: name.split(' ')[0] || '', last_name: name.split(' ').slice(1).join(' ') || '', address_1:'', city:'', state:'', postcode:'', country:'US', email, phone:'' },
      shipping: { first_name: name.split(' ')[0] || '', last_name: name.split(' ').slice(1).join(' ') || '', address_1:'', city:'', state:'', postcode:'', country:'US' },
    };
    localStorage.setItem(USERS_KEY, JSON.stringify([...users, newUser]));
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(newUser));
    setUser(newUser);
    return newUser;
  }, []);

  const logout = useCallback(() => {
    sessionStorage.removeItem(SESSION_KEY);
    setUser(null);
  }, []);

  const saveProfile = useCallback((updated) => {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(updated));
    setUser(updated);
    const users = getUsers().map(u => u.id === updated.id ? updated : u);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }, []);

  const addOrder = useCallback((order) => {
    if (!user) return;
    const key = `${ORDERS_PREFIX}${user.id}`;
    const orders = JSON.parse(localStorage.getItem(key) || '[]');
    localStorage.setItem(key, JSON.stringify([order, ...orders]));
  }, [user]);

  const getMyOrders = useCallback(() => {
    if (!user) return [];
    const key = `${ORDERS_PREFIX}${user.id}`;
    return JSON.parse(localStorage.getItem(key) || '[]');
  }, [user]);

  return (
    <AuthContext.Provider value={{ user, login, register, logout, saveProfile, addOrder, getMyOrders, isLoggedIn: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
