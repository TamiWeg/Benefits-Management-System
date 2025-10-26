import axios from 'axios';
import { ENV } from '../config/env';

const api = axios.create({
  baseURL: ENV.API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
});

// Set token from localStorage on app initialization
const token = localStorage.getItem('authToken');
if (token) {
  api.defaults.headers.Authorization = `Bearer ${token}`;
}

api.interceptors.request.use(
  (config) => {
    if (ENV.IS_DEV) {
      console.log(`API Request: ${config.method?.toUpperCase()} ${config.url}`);
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => {
    if (ENV.IS_DEV) {
      console.log(`API Response: ${response.status}`, response.data);
    }
    return response;
  },
  (error) => {
    if (ENV.IS_DEV) {
      console.error('API Error:', error.response?.data || error.message);
    }
    
    // Handle unauthorized responses
    if (error.response?.status === 401) {
      localStorage.removeItem('authToken');
      delete api.defaults.headers.Authorization;
      // Optionally redirect to login or refresh page
      window.location.reload();
    }
    
    return Promise.reject(error);
  }
);

export default api;