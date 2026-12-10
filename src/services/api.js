import axios from 'axios';

// Base Axios instance so every API call shares the same root URL and timeout.
// Keeps HTTP configuration out of UI components (unlike inline fetch() in Lecture 52).
const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 10000,
});

// Fetch the list of users from JSONPlaceholder (/users).
// Returns response.data directly so components receive the parsed JSON array.
export async function getUsers() {
  const response = await api.get('/users');
  return response.data;
}

export default api;
