import { createContext, useState, useContext } from 'react';

const AuthContext = createContext(null);

import api from '../services/api';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useState(() => {
    // Check for token in localStorage on load
    const token = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');
    if (token && storedUser) {
        setUser(JSON.parse(storedUser));
        // Optionally verify token with backend here
    }
    setLoading(false);
  }, []);

  const login = async (credentials) => {
     try {
         const res = await api.post('/auth/login', credentials);
         setUser(res.data.user);
         localStorage.setItem('token', res.data.token);
         localStorage.setItem('user', JSON.stringify(res.data.user));

     } catch (error) {
         console.error("Login failed", error);
         throw error;
     }
  };
  
  const register = async (userData) => {
      try {
          await api.post('/auth/register', userData);
      } catch (error) {
          console.error("Registration failed", error);
          throw error;
      }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
