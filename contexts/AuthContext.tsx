
import React, { createContext, useState, useEffect, useCallback } from 'react';
import { User, UserRole } from '../types';
import * as api from '../services/api';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<User>;
  logout: () => void;
  register: (email: string, password: string, role: UserRole) => Promise<User>;
  updateProfileCompletion: (status: boolean) => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{children: React.ReactNode}> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const loadUser = useCallback(async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      if (token) {
        const userData = await api.getMe();
        setUser(userData);
      }
    } catch (error) {
      console.error("Failed to load user", error);
      localStorage.removeItem('token');
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadUser();
  }, [loadUser]);

  const login = async (email: string, password: string): Promise<User> => {
    const { token, user: loggedInUser } = await api.login(email, password);
    localStorage.setItem('token', token);
    setUser(loggedInUser);
    return loggedInUser;
  };

  const register = async (email: string, password: string, role: UserRole): Promise<User> => {
    const { token, user: registeredUser } = await api.register(email, password, role);
    localStorage.setItem('token', token);
    setUser(registeredUser);
    return registeredUser;
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };
  
  const updateProfileCompletion = (status: boolean) => {
    if (user) {
        const updatedUser = {...user, profileCompleted: status};
        setUser(updatedUser);
        // In a real app, this would be part of the API response, but we update locally for the mock
        api.updateUserInStorage(updatedUser);
    }
  };

  const value = { user, loading, login, logout, register, updateProfileCompletion };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
