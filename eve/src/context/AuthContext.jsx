import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { api, getToken, setToken, removeToken } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setTokenState] = useState(getToken());
  const [loading, setLoading] = useState(true);

  const initAuth = useCallback(async () => {
    const existingToken = getToken();
    if (!existingToken) {
      setUser(null);
      setTokenState(null);
      setLoading(false);
      return;
    }

    try {
      const res = await api.getMe();
      if (res?.data?.user) {
        setUser(res.data.user);
        setTokenState(existingToken);
      } else {
        removeToken();
        setUser(null);
        setTokenState(null);
      }
    } catch (err) {
      removeToken();
      setUser(null);
      setTokenState(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    initAuth();
  }, [initAuth]);

  const login = async (email, password) => {
    const res = await api.login({ email, password });
    const newToken = res.token;
    const authUser = res.data.user;

    setToken(newToken);
    setTokenState(newToken);
    setUser(authUser);

    return authUser;
  };

  const register = async (userData) => {
    const res = await api.register(userData);
    const newToken = res.token;
    const authUser = res.data.user;

    if (newToken) {
      setToken(newToken);
      setTokenState(newToken);
      setUser(authUser);
    }

    return authUser;
  };

  const logout = useCallback(() => {
    removeToken();
    setUser(null);
    setTokenState(null);
  }, []);

  const refreshUser = async () => {
    try {
      const res = await api.getMe();
      if (res?.data?.user) {
        setUser(res.data.user);
      }
    } catch (err) {
      logout();
    }
  };

  const value = {
    user,
    token,
    role: user?.role || null,
    isAuthenticated: !!user && !!token,
    loading,
    login,
    register,
    logout,
    refreshUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
