import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import type { Assignment } from '../types/gradebook';
import { fetchAssignments } from '../services/gradebookService';
import { useAuth } from '../hooks/useAuth';

export interface AppContextType {
  assignments: Assignment[];
  activeAssignment: Assignment | null;
  setActiveAssignment: (assignment: Assignment | null) => void;
  saveStatus: 'idle' | 'saving' | 'saved' | 'error';
  setSaveStatus: (status: 'idle' | 'saving' | 'saved' | 'error') => void;
  refreshAssignments: () => Promise<void>;
  updateAssignmentKkmInState: (assignmentId: number, kkm: number) => void;
  openKkmModal: () => void;
  registerKkmModalHandler: (handler: (() => void) | null) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { currentUser } = useAuth();
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [activeAssignment, setActiveAssignment] = useState<Assignment | null>(null);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('saved');

  const kkmModalHandlerRef = useRef<(() => void) | null>(null);

  const refreshAssignments = useCallback(async () => {
    if (!currentUser) {
      setAssignments([]);
      return;
    }
    try {
      const all = await fetchAssignments();
      const isPrivileged = [
        'super_admin',
        'admin',
        'waka_kurikulum',
        'kurikulum',
        'kepsek',
      ].includes(currentUser.role);

      let userAssignments: Assignment[] = [];
      if (isPrivileged) {
        userAssignments = all;
      } else if (currentUser.role === 'wali_kelas') {
        userAssignments = all.filter(
          (a) =>
            (a.homeroom_teacher_id != null && Number(a.homeroom_teacher_id) === Number(currentUser.id)) ||
            (a.teacher_id != null && Number(a.teacher_id) === Number(currentUser.id))
        );
      } else {
        // Regular guru
        userAssignments = all.filter(
          (a) => a.teacher_id != null && Number(a.teacher_id) === Number(currentUser.id)
        );
      }

      setAssignments(userAssignments);
    } catch (err) {
      console.error('Gagal memuat assignments:', err);
    }
  }, [currentUser]);

  useEffect(() => {
    if (currentUser) {
      refreshAssignments();
    } else {
      setAssignments([]);
      setActiveAssignment(null);
    }
  }, [currentUser, refreshAssignments]);

  const updateAssignmentKkmInState = useCallback((assignmentId: number, kkm: number) => {
    setAssignments((prev) =>
      prev.map((a) => (a.id === assignmentId ? { ...a, kktp: kkm } : a))
    );
    setActiveAssignment((prev) =>
      prev && prev.id === assignmentId ? { ...prev, kktp: kkm } : prev
    );
  }, []);

  const registerKkmModalHandler = useCallback((handler: (() => void) | null) => {
    kkmModalHandlerRef.current = handler;
  }, []);

  const openKkmModal = useCallback(() => {
    if (kkmModalHandlerRef.current) {
      kkmModalHandlerRef.current();
    }
  }, []);

  return (
    <AppContext.Provider
      value={{
        assignments,
        activeAssignment,
        setActiveAssignment,
        saveStatus,
        setSaveStatus,
        refreshAssignments,
        updateAssignmentKkmInState,
        openKkmModal,
        registerKkmModalHandler,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp(): AppContextType {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
