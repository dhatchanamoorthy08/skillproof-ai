import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import api from '../services/api';

export const RESTRICTION_MESSAGE =
  'Login access is temporarily unavailable. We are working on improvements. Please try again later.';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token') || null);
  const [loading, setLoading] = useState(true);
  const [isRestricted, setIsRestricted] = useState(false);
  const skipNextInitRef = useRef(false);

  // Check restriction status & load user session on mount / external token changes
  useEffect(() => {
    if (skipNextInitRef.current) {
      skipNextInitRef.current = false;
      setLoading(false);
      return;
    }

    const initializeAuth = async () => {
      let currentlyRestricted = false;

      try {
        const statusRes = await api.get('/auth/restriction-status');
        if (statusRes.data && typeof statusRes.data.restricted === 'boolean') {
          currentlyRestricted = statusRes.data.restricted;
        }
      } catch (e) {
        currentlyRestricted = false;
      }

      setIsRestricted(currentlyRestricted);

      if (!token) {
        setUser(null);
        setProfile(null);
        setLoading(false);
        return;
      }

      try {
        const res = await api.get('/auth/me');
        if (res.data.success) {
          if (currentlyRestricted && res.data.user?.role !== 'admin') {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            setToken(null);
            setUser(null);
            setProfile(null);
          } else {
            setUser(res.data.user);
            setProfile(res.data.profile);
          }
        }
      } catch (err) {
        console.error('Session restoration failed:', err);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setToken(null);
        setUser(null);
        setProfile(null);
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();
  }, [token]);

  const login = async (email, password) => {
    // If client already knows dashboards are restricted, reject immediately
    if (isRestricted) {
      const err = new Error(RESTRICTION_MESSAGE);
      err.response = { data: { message: RESTRICTION_MESSAGE } };
      throw err;
    }

    const res = await api.post('/auth/login', { email, password });
    if (res.data && res.data.success === true && res.data.token && res.data.user) {
      localStorage.setItem('token', res.data.token);
      skipNextInitRef.current = true;
      setToken(res.data.token);
      setUser(res.data.user);

      // Fetch profile
      try {
        const meRes = await api.get('/auth/me');
        if (meRes.data.success) {
          setUser(meRes.data.user);
          setProfile(meRes.data.profile);
        }
      } catch (e) {
        // Ignored
      }
      return res.data;
    } else {
      const msg = res.data?.message || 'Unable to connect to the server. Please try again.';
      const err = new Error(msg);
      err.response = { data: { message: msg } };
      throw err;
    }
  };

  const register = async (userData, options = { autoLogin: true }) => {
    const res = await api.post('/auth/register', userData);
    if (!res.data || res.data.success !== true || !res.data.user) {
      const msg = res.data?.message || 'Unable to connect to the server. Please try again.';
      const err = new Error(msg);
      err.response = { data: { message: msg } };
      throw err;
    }

    // Only auto-persist session if explicitly requested and dashboards are unrestricted
    if (options?.autoLogin !== false && !isRestricted && res.data.token) {
      localStorage.setItem('token', res.data.token);
      skipNextInitRef.current = true;
      setToken(res.data.token);
      setUser(res.data.user);
      try {
        const meRes = await api.get('/auth/me');
        if (meRes.data.success) {
          setUser(meRes.data.user);
          setProfile(meRes.data.profile);
        }
      } catch (e) {
        // Ignored
      }
    }

    return res.data;
  };

  const adminLogin = async (email, password) => {
    const res = await api.post('/admin/auth/login', { email, password });
    if (res.data && res.data.success === true && res.data.token && res.data.user) {
      localStorage.setItem('token', res.data.token);
      skipNextInitRef.current = true;
      setToken(res.data.token);
      setUser(res.data.user);
      setProfile(null);
      return res.data;
    } else {
      const err = new Error(res.data.message || 'Admin authentication failed.');
      err.response = { data: { message: res.data.message || 'Admin authentication failed.' } };
      throw err;
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    sessionStorage.removeItem('token');
    skipNextInitRef.current = true;
    setToken(null);
    setUser(null);
    setProfile(null);
  };

  const refreshProfile = async () => {
    if (isRestricted) return;
    try {
      const meRes = await api.get('/auth/me');
      if (meRes.data.success) {
        setUser(meRes.data.user);
        setProfile(meRes.data.profile);
      }
    } catch (e) {
      console.error('Failed to refresh profile:', e);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        token,
        loading,
        isAuthenticated: !!user && !isRestricted,
        isRestricted,
        restrictionMessage: RESTRICTION_MESSAGE,
        login,
        adminLogin,
        register,
        logout,
        refreshProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
