import axios from 'axios';

// Automatically detect if running on localhost or network
// This allows the app to work on all devices
const getApiBaseUrl = () => {
  // If accessing from localhost, use localhost
  if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    return 'http://localhost:5000/api';
  }
  // If accessing from network IP, use the same IP for backend
  return `http://${window.location.hostname}:5000/api`;
};

const API_BASE_URL = getApiBaseUrl();

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

// Book API methods
export const getBooks = (params = {}) => {
  return api.get('/books', { params });
};

export const getBookById = (id) => {
  return api.get(`/books/${id}`);
};

export const addBook = (bookData) => {
  return api.post('/books', bookData);
};

export const updateBook = (id, bookData) => {
  return api.put(`/books/${id}`, bookData);
};

export const deleteBook = (id) => {
  return api.delete(`/books/${id}`);
};

export default api;
