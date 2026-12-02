/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect } from 'react';
import useAuthStore from '../store/authStore';
import API from '../services/api';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const { setUser, clearAuth, setLoading, getToken } = useAuthStore();

  useEffect(() => {
    const initializeAuth = async () => {
      const token = getToken();
      if (token) {
        try {
          // Set token in axios headers
          API.defaults.headers.common['Authorization'] = `Bearer ${token}`;
          const response = await API.get('/auth/profile');
          setUser(response.data);
        } catch (error) {
          console.error('Token validation failed:', error);
          clearAuth();
        }
      } else {
        setLoading(false);
      }
    };

    initializeAuth();
  }, [setUser, clearAuth, setLoading, getToken]);

  return (
    <AuthContext.Provider value={{}}>
      {children}
    </AuthContext.Provider>
  );
};