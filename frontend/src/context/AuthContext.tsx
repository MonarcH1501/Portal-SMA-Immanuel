import React, { createContext, useContext, useState, useCallback } from 'react';
import type { User } from '../types/gradebook';
import {
  getStoredUser,
  setStoredUser,
  clearStoredUser,
} from '../services/authService';

interface AuthContextType {
  currentUser: User | null;
  login: (user: User, token?: string) => void;
  logout: () => void;
  updateCurrentUser: (patch: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(() => getStoredUser());

  const login = useCallback((user: User, token?: string) => {
    setStoredUser(user, token);
    setCurrentUser(user);
  }, []);

  const logout = useCallback(() => {
    clearStoredUser();
    setCurrentUser(null);
  }, []);

  const updateCurrentUser = useCallback((patch: Partial<User>) => {
    setCurrentUser((prev) => {
      if (!prev) return null;
      const updated = { ...prev, ...patch };
      setStoredUser(updated);
      return updated;
    });
  }, []);

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        login,
        logout,
        updateCurrentUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
