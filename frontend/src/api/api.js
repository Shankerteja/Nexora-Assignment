import axios from 'axios';
import { getSessionId } from '../utils/sessionManager';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add session ID to requests
api.interceptors.request.use((config) => {
  const sessionId = getSessionId();
  if (sessionId) {
    config.headers['x-session-id'] = sessionId;
  }
  return config;
});

// User APIs
export const getOrCreateUser = () => {
  const sessionId = getSessionId();
  return api.post('/users/session', { sessionId });
};

// Product APIs
export const getProducts = () => {
  return api.get('/products');
};

export const syncProductsFromFakeStore = () => {
  return api.post('/products/sync');
};

// Cart APIs
export const getCart = () => {
  return api.get('/cart');
};

export const addToCart = (productId, qty) => {
  return api.post('/cart', { productId, qty });
};

export const removeFromCart = (id) => {
  return api.delete(`/cart/${id}`);
};

export const updateCartItem = (id, qty) => {
  return api.put(`/cart/${id}`, { qty });
};

export const checkout = (name, email) => {
  return api.post('/cart/checkout', { name, email });
};

export default api;

