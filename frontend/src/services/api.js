import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('apex_admin_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export function formatCurrencyINR(amount) {
  const num = Number(amount) || 0;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(num);
}

export function resolveImageUrl(path) {
  if (!path) return '/images/mercedes-amg.jpg';
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  if (path.startsWith('/uploads/')) {
    const backendOrigin = import.meta.env.VITE_API_URL
      ? import.meta.env.VITE_API_URL.replace(/\/api$/, '')
      : '';
    return `${backendOrigin}${path}`;
  }
  return path;
}

export const carService = {
  getAll: (params = {}) => api.get('/cars', { params }).then((r) => r.data),
  getById: (id) => api.get(`/cars/${id}`).then((r) => r.data),
  create: (formData) =>
    api
      .post('/cars', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      .then((r) => r.data),
  update: (id, data) => api.put(`/cars/${id}`, data).then((r) => r.data),
  remove: (id) => api.delete(`/cars/${id}`).then((r) => r.data),
};

export const bookingService = {
  create: (payload) => api.post('/bookings', payload).then((r) => r.data),
  getAll: () => api.get('/bookings').then((r) => r.data),
  updateStatus: (id, status) => api.patch(`/bookings/${id}`, { status }).then((r) => r.data),
  remove: (id) => api.delete(`/bookings/${id}`).then((r) => r.data),
};

export const enquiryService = {
  create: (payload) => api.post('/enquiries', payload).then((r) => r.data),
  getAll: () => api.get('/enquiries').then((r) => r.data),
  updateStatus: (id, status) => api.patch(`/enquiries/${id}`, { status }).then((r) => r.data),
  remove: (id) => api.delete(`/enquiries/${id}`).then((r) => r.data),
};

export const customerService = {
  getAll: () => api.get('/customers').then((r) => r.data),
  create: (payload) => api.post('/customers', payload).then((r) => r.data),
  remove: (id) => api.delete(`/customers/${id}`).then((r) => r.data),
};

export const authService = {
  login: (credentials) => api.post('/auth/login', credentials).then((r) => r.data),
  me: () => api.get('/auth/me').then((r) => r.data),
};

export const healthService = {
  check: () => api.get('/health').then((r) => r.data),
};
