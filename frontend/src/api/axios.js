/**
 * Axios Instance Configuration
 * 
 * Configures Axios with base URL, interceptors for auth tokens,
 * and error handling.
 */

import axios from 'axios';

// Create axios instance with default config
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000, // 30 seconds timeout
});

/**
 * Request Interceptor
 * Adds authorization token to every request if available
 */
api.interceptors.request.use(
  (config) => {
    // Get token from localStorage
    const token = localStorage.getItem('token');
    
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

/**
 * Response Interceptor
 * Handles common response errors
 */
api.interceptors.response.use(
  (response) => {
    // Return response data directly for convenience
    return response;
  },
  (error) => {
    // Handle specific error cases
    if (error.response) {
      const { status, data } = error.response;
      
      // Unauthorized - token expired or invalid
      if (status === 401) {
        // Clear stored auth data
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        
        // Redirect to login if not already there
        if (window.location.pathname !== '/login') {
          window.location.href = '/login';
        }
      }
      
      // Create error with message from server
      const errorMessage = data?.message || 'An error occurred';
      error.message = errorMessage;
    } else if (error.request) {
      // Network error - no response received
      error.message = 'Unable to connect to server. Please check your internet connection.';
    }
    
    return Promise.reject(error);
  }
);

// ======================
// API HELPER FUNCTIONS
// ======================

/**
 * Authentication API calls
 */
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getMe: () => api.get('/auth/me'),
  updateProfile: (data) => api.put('/auth/profile', data),
  changePassword: (data) => api.put('/auth/password', data),
};

/**
 * Resume API calls
 */
export const resumeAPI = {
  getAll: () => api.get('/resumes'),
  getOne: (id) => api.get(`/resumes/${id}`),
  create: (data) => api.post('/resumes', data),
  update: (id, data) => api.put(`/resumes/${id}`, data),
  delete: (id) => api.delete(`/resumes/${id}`),
  generatePDF: (id) => api.post(`/resumes/${id}/pdf`, {}, { responseType: 'blob' }),
  duplicate: (id) => api.post(`/resumes/${id}/duplicate`),
};

export default api;
