/**
 * Authentication Context
 * 
 * Provides authentication state and functions throughout the app.
 * Handles login, register, logout, and user state management.
 */

import { createContext, useState, useEffect, useCallback } from 'react';
import { authAPI } from '../api/axios';

// Create context
export const AuthContext = createContext(null);

/**
 * Authentication Provider Component
 * Wraps the app and provides auth state and functions
 */
export const AuthProvider = ({ children }) => {
  // State
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  /**
   * Check if user is authenticated on mount
   */
  useEffect(() => {
    const initAuth = async () => {
      const storedToken = localStorage.getItem('token');
      
      if (storedToken) {
        try {
          const response = await authAPI.getMe();
          setUser(response.data.data.user);
          setToken(storedToken);
        } catch (err) {
          // Token invalid or expired
          console.error('Auth check failed:', err);
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          setToken(null);
          setUser(null);
        }
      }
      
      setLoading(false);
    };

    initAuth();
  }, []);

  /**
   * Register new user
   * @param {Object} userData - { name, email, password }
   */
  const register = useCallback(async (userData) => {
    setError(null);
    setLoading(true);
    
    try {
      const response = await authAPI.register(userData);
      const { user: newUser, token: newToken } = response.data.data;
      
      // Store in localStorage
      localStorage.setItem('token', newToken);
      localStorage.setItem('user', JSON.stringify(newUser));
      
      // Update state
      setUser(newUser);
      setToken(newToken);
      
      return { success: true };
    } catch (err) {
      const message = err.response?.data?.message || err.message || 'Registration failed';
      setError(message);
      return { success: false, message };
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Login user
   * @param {Object} credentials - { email, password }
   */
  const login = useCallback(async (credentials) => {
    setError(null);
    setLoading(true);
    
    try {
      const response = await authAPI.login(credentials);
      const { user: loggedUser, token: newToken } = response.data.data;
      
      // Store in localStorage
      localStorage.setItem('token', newToken);
      localStorage.setItem('user', JSON.stringify(loggedUser));
      
      // Update state
      setUser(loggedUser);
      setToken(newToken);
      
      return { success: true };
    } catch (err) {
      const message = err.response?.data?.message || err.message || 'Login failed';
      setError(message);
      return { success: false, message };
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Logout user
   */
  const logout = useCallback(() => {
    // Clear localStorage
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    
    // Clear state
    setUser(null);
    setToken(null);
    setError(null);
  }, []);

  /**
   * Update user profile
   * @param {Object} data - { name, email }
   */
  const updateProfile = useCallback(async (data) => {
    setError(null);
    
    try {
      const response = await authAPI.updateProfile(data);
      const updatedUser = response.data.data.user;
      
      // Update localStorage
      localStorage.setItem('user', JSON.stringify(updatedUser));
      
      // Update state
      setUser(updatedUser);
      
      return { success: true };
    } catch (err) {
      const message = err.response?.data?.message || err.message || 'Update failed';
      setError(message);
      return { success: false, message };
    }
  }, []);

  /**
   * Clear error
   */
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  // Context value
  const value = {
    user,
    token,
    loading,
    error,
    isAuthenticated: !!token && !!user,
    register,
    login,
    logout,
    updateProfile,
    clearError,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
