import axios from 'axios';

const API_URL = 'http://localhost:8081/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add a request interceptor to include JWT token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export const productService = {
  getAll: (name, categoryId) => api.get('/products', { params: { name, categoryId } }),
  getById: (id) => api.get(`/products/${id}`),
  create: (data) => api.post('/products', data),
  delete: (id) => api.delete(`/products/${id}`),
};

export const authService = {
  login: (username, password) => api.post('/auth/login', { username, password }),
  register: (userData) => api.post('/auth/register', userData),
};

export const categoryService = {
  getAll: () => api.get('/categories'),
};

export const orderService = {
  getUserOrders: () => api.get('/orders'),
  create: (orderData) => api.post('/orders', orderData),
};

export default api;
