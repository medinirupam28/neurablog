import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import api, { setAuthToken } from '../api/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('neuraToken'));
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('neuraUser');

    if (token) {
      setAuthToken(token);

      if (storedUser) {
        try {
          setUser(JSON.parse(storedUser));
        } catch (err) {
          localStorage.removeItem('neuraUser');
        }
      }

      api
        .get('/auth/me')
        .then((response) => {
          if (response.data.success) {
            setUser(response.data.data);
            localStorage.setItem('neuraUser', JSON.stringify(response.data.data));
          } else {
            logout();
          }
        })
        .catch(() => {
          logout();
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, [token]);

  const setSession = (newToken, newUser) => {
    setToken(newToken);
    localStorage.setItem('neuraToken', newToken);
    setAuthToken(newToken);
    setUser(newUser);
    localStorage.setItem('neuraUser', JSON.stringify(newUser));
  };

  const login = async (credentials) => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.post('/auth/login', credentials);
      if (response.data.success) {
        setSession(response.data.token, response.data.user);
      }
      return response.data;
    } catch (err) {
      const message = err?.response?.data?.message || 'Login failed';
      setError(message);
      return { success: false, message };
    } finally {
      setLoading(false);
    }
  };

  const register = async (values) => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.post('/auth/register', values);
      if (response.data.success) {
        setSession(response.data.token, response.data.user);
      }
      return response.data;
    } catch (err) {
      const message = err?.response?.data?.message || 'Registration failed';
      setError(message);
      return { success: false, message };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    setError(null);
    localStorage.removeItem('neuraToken');
    localStorage.removeItem('neuraUser');
    setAuthToken(null);
  };

  const updateProfile = async (values) => {
    setLoading(true);
    setError(null);
    try {
      if (!user) {
        throw new Error('Not authenticated');
      }
      const response = await api.put(`/users/${user._id}`, values);
      if (response.data.success) {
        setUser(response.data.data);
        localStorage.setItem('neuraUser', JSON.stringify(response.data.data));
      }
      return response.data;
    } catch (err) {
      const message = err?.response?.data?.message || 'Update failed';
      setError(message);
      return { success: false, message };
    } finally {
      setLoading(false);
    }
  };

  const value = useMemo(
    () => ({ user, token, loading, error, setError, login, register, logout, updateProfile }),
    [user, token, loading, error]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
