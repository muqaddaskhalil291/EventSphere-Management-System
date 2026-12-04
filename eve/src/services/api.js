// =====================================================
// Centralized API Client Service
// =====================================================

const RAW_API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
// Normalize base URL: ensure it ends with '/api' without duplicating or trailing slashes
const BASE_URL = RAW_API_URL.replace(/\/+$/, '');
export const API_URL = BASE_URL.endsWith('/api') ? BASE_URL : `${BASE_URL}/api`;

const TOKEN_KEY = 'eventsphere_token';

export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const setToken = (token) => localStorage.setItem(TOKEN_KEY, token);
export const removeToken = () => localStorage.removeItem(TOKEN_KEY);

export async function request(endpoint, options = {}) {
  const token = getToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const config = {
    ...options,
    headers,
  };

  // Build query string if params are provided
  let formattedEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  if (options.params) {
    const searchParams = new URLSearchParams();
    Object.entries(options.params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        searchParams.append(key, String(value));
      }
    });
    const qs = searchParams.toString();
    if (qs) {
      formattedEndpoint += (formattedEndpoint.includes('?') ? '&' : '?') + qs;
    }
  }

  const response = await fetch(`${API_URL}${formattedEndpoint}`, config);

  let data;
  try {
    data = await response.json();
  } catch (err) {
    data = null;
  }

  if (!response.ok) {
    const error = new Error(data?.message || `HTTP Error ${response.status}`);
    error.status = response.status;
    error.data = data;
    throw error;
  }

  return data;
}

export const api = {
  // Generic HTTP methods
  get: (endpoint, options = {}) => request(endpoint, { method: 'GET', ...options }),
  post: (endpoint, body = null, options = {}) =>
    request(endpoint, { method: 'POST', body: body ? JSON.stringify(body) : undefined, ...options }),
  put: (endpoint, body = null, options = {}) =>
    request(endpoint, { method: 'PUT', body: body ? JSON.stringify(body) : undefined, ...options }),
  patch: (endpoint, body = null, options = {}) =>
    request(endpoint, { method: 'PATCH', body: body ? JSON.stringify(body) : undefined, ...options }),
  delete: (endpoint, options = {}) => request(endpoint, { method: 'DELETE', ...options }),

  // Auth specific
  login: (credentials) =>
    request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    }),

  register: (userData) =>
    request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    }),

  getMe: () =>
    request('/auth/me', {
      method: 'GET',
    }),

  updatePassword: (passwords) =>
    request('/auth/update-password', {
      method: 'PATCH',
      body: JSON.stringify(passwords),
    }),
};

export default api;
