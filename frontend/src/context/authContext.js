import React, { createContext, useContext, useState, useRef } from 'react';
import axios from 'axios';

const BASE_URL = 'http://localhost:5001/api/v1';
const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('user');
    return stored ? JSON.parse(stored) : null;
  });
  const [error,         setError]         = useState(null);
  const [loading,       setLoading]       = useState(false);
  const [logoutLoading, setLogoutLoading] = useState(false);
  const [logoutSuccess, setLogoutSuccess] = useState(false);

  // GlobalProvider injects this so logout can wipe React state instantly
  const clearDataRef = useRef(null);
  const registerClearData = (fn) => { clearDataRef.current = fn; };

  const register = async (name, email, password) => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await axios.post(`${BASE_URL}/auth/register`, { name, email, password });
      localStorage.setItem('user', JSON.stringify(data));
      setUser(data);
      return true;
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await axios.post(`${BASE_URL}/auth/login`, { email, password });
      localStorage.setItem('user', JSON.stringify(data));
      setUser(data);
      return true;
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid email or password');
      return false;
    } finally {
      setLoading(false);
    }
  };

  // Deletes all user data from MongoDB, then clears session
  const logout = async () => {
    setLogoutLoading(true);
    try {
      const currentUser = JSON.parse(localStorage.getItem('user'));
      if (currentUser?.token) {
        // Call backend to permanently delete all expenses + incomes for this user
        await axios.delete(`${BASE_URL}/auth/delete-my-data`, {
          headers: { Authorization: `Bearer ${currentUser.token}` },
        });
      }
    } catch (err) {
      // Even if the API call fails, proceed with local cleanup
      console.error('Failed to delete server data:', err.message);
    } finally {
      setLogoutLoading(false);
    }

    // Clear user-specific localStorage keys
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    localStorage.removeItem('expenses');
    localStorage.removeItem('incomes');
    // Clear any dynamic per-user keys (expenses_email pattern)
    const userEmail = user?.email;
    if (userEmail) {
      localStorage.removeItem(`expenses_${userEmail}`);
      localStorage.removeItem(`incomes_${userEmail}`);
    }

    // Wipe React state via GlobalProvider callback
    if (clearDataRef.current) clearDataRef.current();

    // Clear auth state — PrivateRoute will redirect to /login
    setUser(null);
    setError(null);

    // Show success toast on login page
    setLogoutSuccess(true);
    setTimeout(() => setLogoutSuccess(false), 3000);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        register,
        logout,
        error,
        setError,
        loading,
        logoutLoading,
        logoutSuccess,
        registerClearData,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
