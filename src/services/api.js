import axios from 'axios';

const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 10000,
});

// Accept AbortSignal so callers can cancel in-flight requests on unmount or retry.
export async function getUsers(signal) {
  const response = await api.get('/users', { signal });
  return response.data;
}

export default api;
