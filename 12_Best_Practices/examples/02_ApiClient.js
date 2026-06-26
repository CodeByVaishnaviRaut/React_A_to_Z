// ============================================================================
// 02_ApiClient.js — thin axios wrapper with interceptors
// ============================================================================
import axios from 'axios';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,        // for httpOnly cookie auth
  timeout: 15_000,
});

// Add auth header from your store (if using token auth)
api.interceptors.request.use(cfg => {
  const token = localStorage.getItem('token');
  if (token) cfg.headers.Authorization = `Bearer ${token}`;
  return cfg;
});

// Centralized 401 handling
api.interceptors.response.use(
  res => res,
  err => {
    if (err.response?.status === 401) {
      // clear token & redirect to login
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

// Typed-ish feature module
export const usersApi = {
  list: (params) => api.get('/users', { params }).then(r => r.data),
  get:  (id)     => api.get(`/users/${id}`).then(r => r.data),
  create: (body) => api.post('/users', body).then(r => r.data),
  update: (id, patch) => api.patch(`/users/${id}`, patch).then(r => r.data),
  remove: (id)   => api.delete(`/users/${id}`),
};
