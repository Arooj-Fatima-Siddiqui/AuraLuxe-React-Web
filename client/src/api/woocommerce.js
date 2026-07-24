import axios from 'axios';

// In dev, Vite proxies /api -> http://localhost:5000 (see vite.config.js).
// In production, set VITE_API_URL in client/.env to your deployed server URL,
// e.g. VITE_API_URL=https://api.yourdomain.com/api
const baseURL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({ baseURL });

export const getProducts = (params = {}) => api.get('/products', { params });
export const getProduct  = (id)          => api.get(`/products/${id}`);
export const getCategories = (params={}) => api.get('/categories', { params });
export const getReviews  = (params = {}) => api.get('/reviews', { params });
export const createOrder = (data)        => api.post('/orders', data);
export const getOrders   = (params = {}) => api.get('/orders', { params });
