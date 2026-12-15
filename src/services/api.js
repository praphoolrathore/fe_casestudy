import axios from 'axios';

export const FLOW_STORAGE_KEY = 'fe_casestudy_flow';

let unauthorizedHandler = null;

export function setUnauthorizedHandler(handler) {
  unauthorizedHandler = handler;
}

function getStoredToken() {
  try {
    const raw = sessionStorage.getItem(FLOW_STORAGE_KEY);
    if (!raw) {
      return '';
    }
    const parsed = JSON.parse(raw);
    return typeof parsed?.token === 'string' ? parsed.token : '';
  } catch (err) {
    return '';
  }
}

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
  timeout: 10000,
});

// Attach the JWT automatically to outgoing requests when signed in.
api.interceptors.request.use((config) => {
  const token = getStoredToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Trigger session cleanup if a protected request fails with 401.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status;
    const requestUrl = error?.config?.url || '';
    const isAuthAttempt =
      requestUrl.includes('/auth/login') || requestUrl.includes('/auth/register');

    if (status === 401 && !isAuthAttempt && unauthorizedHandler) {
      unauthorizedHandler();
    }
    return Promise.reject(error);
  }
);

export async function registerUser({ email, password }) {
  const response = await api.post('/auth/register', { email, password });
  return response.data;
}

export async function loginUser({ email, password }) {
  const response = await api.post('/auth/login', { email, password });
  return response.data;
}

export async function getCurrentUser(signal) {
  const response = await api.get('/auth/me', { signal });
  return response.data;
}

export async function saveUserDetails({ fullName, email, phone }) {
  const response = await api.post('/user-details', { fullName, email, phone });
  return response.data;
}

export async function getSavedUserDetails(signal) {
  const response = await api.get('/user-details', { signal });
  return response.data;
}

export default api;
