import axios from 'axios';
import useAuthStore from '../store/authStore';

const configuredApiUrl = import.meta.env.VITE_API_URL;
const usesLocalhost = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?(?:\/|$)/i.test(configuredApiUrl || '');

export const API_BASE_URL = import.meta.env.PROD && (!configuredApiUrl || usesLocalhost)
  ? 'https://skillswap-ufui.onrender.com/api'
  : configuredApiUrl || 'http://localhost:5000/api';
export const SOCKET_BASE_URL = API_BASE_URL.replace(/\/api\/?$/, '');

const API = axios.create({
  baseURL: API_BASE_URL,
});

API.interceptors.request.use((config) => {
  // Get token for current tab
  const getToken = useAuthStore.getState().getToken;
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid, clear auth for this tab only
      const clearAuth = useAuthStore.getState().clearAuth;
      clearAuth();
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  register: (data) => API.post('/auth/register', data),
  login: (data) => API.post('/auth/login', data),
  getProfile: () => API.get('/auth/profile'),
  completeOnboarding: (data) => API.post('/auth/complete-onboarding', data),
};

export const userAPI = {
  getMyProfile: () => API.get('/users/me'),
  updateMyProfile: (data) => API.put('/users/me', data),
  getUserById: (id) => API.get(`/users/${id}`),
  uploadImage: (formData) => API.post('/users/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
};

export const skillAPI = {
  create: (data) => API.post('/skills', data),
  getAll: (params) => API.get('/skills', { params }),
  getById: (id) => API.get(`/skills/${id}`),
  update: (id, data) => API.put(`/skills/${id}`, data),
  delete: (id) => API.delete(`/skills/${id}`),
};

export const sessionAPI = {
  create: (data) => API.post('/sessions', data),
  getAll: () => API.get('/sessions'),
  getById: (id) => API.get(`/sessions/${id}`),
  updateStatus: (id, status) => API.put(`/sessions/${id}/status`, { status }),
  accept: (id) => API.put(`/sessions/${id}/accept`),
  reject: (id) => API.put(`/sessions/${id}/reject`),
  cancel: (id) => API.put(`/sessions/${id}/cancel`),
  complete: (id) => API.put(`/sessions/${id}/complete`),
  rate: (id, data) => API.put(`/sessions/${id}/rate`, data),
};

export default API;
