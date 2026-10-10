import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { User } from '../types/gradebook';
import {
  fetchUsers,
  getStoredUser,
  setStoredUser,
  clearStoredUser,
} from '../services/authService';

interface AuthContextType {
  currentUser: User | null;
  users: User[];
  isSwitchModalOpen: boolean;
  login: (user: User, token?: string) => void;
  logout: () => void;
  switchUser: (targetUser: User) => void;
  openSwitchModal: () => void;
  closeSwitchModal: () => void;
  refreshUsers: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(() => getStoredUser());
  const [users, setUsers] = useState<User[]>([]);
  const [isSwitchModalOpen, setIsSwitchModalOpen] = useState(false);

  const refreshUsers = useCallback(async () => {
    try {
      const list = await fetchUsers();
      setUsers(list);
    } catch (err) {
      console.error('Gagal memuat daftar pengguna:', err);
    }
  }, []);

  useEffect(() => {
    if (currentUser) {
      refreshUsers();
    }
  }, [currentUser, refreshUsers]);

  const login = useCallback((user: User, token?: string) => {
    setStoredUser(user, token);
    setCurrentUser(user);
  }, []);

  const logout = useCallback(() => {
    clearStoredUser();
    setCurrentUser(null);
    setIsSwitchModalOpen(false);
  }, []);

  const switchUser = useCallback((targetUser: User) => {
    setStoredUser(targetUser);
    setCurrentUser(targetUser);
    setIsSwitchModalOpen(false);
  }, []);

  const openSwitchModal = useCallback(() => setIsSwitchModalOpen(true), []);
  const closeSwitchModal = useCallback(() => setIsSwitchModalOpen(false), []);

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        users,
        isSwitchModalOpen,
        login,
        logout,
        switchUser,
        openSwitchModal,
        closeSwitchModal,
        refreshUsers,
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
