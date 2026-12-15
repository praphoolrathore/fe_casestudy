import axios from 'axios';

export const FLOW_STORAGE_KEY = 'fe_casestudy_flow';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
  timeout: 10000,
});

// Attach JWT from sessionStorage to outgoing requests.
api.interceptors.request.use((config) => {
  try {
    const saved = JSON.parse(sessionStorage.getItem(FLOW_STORAGE_KEY) || '{}');
    if (saved.token) {
      config.headers.Authorization = `Bearer ${saved.token}`;
    }
  } catch (err) {
    // Ignore storage read errors.
  }
  return config;
});

// Redirect to /login if a protected request fails with 401.
api.interceptors.response.use(
  (res) => res,
  (err) => {
    const url = err?.config?.url || '';
    if (err?.response?.status === 401 && !url.includes('/auth/')) {
      sessionStorage.removeItem(FLOW_STORAGE_KEY);
      window.location.replace('/login');
    }
    return Promise.reject(err);
  }
);

export const registerUser = (data) => api.post('/auth/register', data).then((r) => r.data);
export const loginUser = (data) => api.post('/auth/login', data).then((r) => r.data);
export const saveUserDetails = (data) => api.post('/user-details', data).then((r) => r.data);

// Fetch public demo users separately so the backend JWT is not sent to a third-party domain.
export const getUsers = (signal) =>
  axios
    .get('https://jsonplaceholder.typicode.com/users', { signal, timeout: 10000 })
    .then((r) => r.data);

export default api;
