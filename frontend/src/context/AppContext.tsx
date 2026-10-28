import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import type { Assignment } from '../types/gradebook';
import { fetchAssignments } from '../services/gradebookService';
import { useAuth } from '../hooks/useAuth';
import { CustomDialog, type DialogOptions } from '../components/CustomDialog';

export type FontSizeOption = 'small' | 'medium' | 'large' | 'xlarge';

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
  fontSize: FontSizeOption;
  setFontSize: (size: FontSizeOption) => void;
  showAlert: (message: string, title?: string, type?: 'info' | 'warning' | 'error' | 'success') => Promise<void>;
  showConfirm: (
    message: string,
    options?: {
      title?: string;
      confirmLabel?: string;
      cancelLabel?: string;
      type?: 'confirm' | 'warning' | 'error';
    }
  ) => Promise<boolean>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { currentUser } = useAuth();
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [activeAssignment, setActiveAssignment] = useState<Assignment | null>(null);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('saved');

  // Font Size
  const [fontSize, setFontSizeState] = useState<FontSizeOption>(() => {
    const saved = localStorage.getItem('ski_font_size');
    if (saved && ['small', 'medium', 'large', 'xlarge'].includes(saved)) {
      return saved as FontSizeOption;
    }
    return 'medium';
  });

  const setFontSize = useCallback((size: FontSizeOption) => {
    setFontSizeState(size);
    localStorage.setItem('ski_font_size', size);
  }, []);

  // Custom Dialog
  const [dialog, setDialog] = useState<DialogOptions | null>(null);

  const closeDialog = useCallback(() => {
    setDialog(null);
  }, []);

  const showAlert = useCallback(
    (message: string, title?: string, type: 'info' | 'warning' | 'error' | 'success' = 'info') => {
      return new Promise<void>((resolve) => {
        setDialog({
          title: title || 'Pemberitahuan',
          message,
          type,
          isConfirm: false,
          confirmLabel: 'Mengerti',
          onConfirm: () => {
            resolve();
          },
        });
      });
    },
    []
  );

  const showConfirm = useCallback(
    (
      message: string,
      options?: {
        title?: string;
        confirmLabel?: string;
        cancelLabel?: string;
        type?: 'confirm' | 'warning' | 'error';
      }
    ) => {
      return new Promise<boolean>((resolve) => {
        setDialog({
          title: options?.title || 'Konfirmasi',
          message,
          type: options?.type || 'confirm',
          isConfirm: true,
          confirmLabel: options?.confirmLabel || 'Ya, Lanjutkan',
          cancelLabel: options?.cancelLabel || 'Batal',
          onConfirm: () => {
            resolve(true);
          },
          onCancel: () => {
            resolve(false);
          },
        });
      });
    },
    []
  );

  // Sync window.alert override so legacy alert calls use the in-app modal
  useEffect(() => {
    const originalAlert = window.alert;
    window.alert = (msg?: any) => {
      showAlert(String(msg || ''));
    };
    return () => {
      window.alert = originalAlert;
    };
  }, [showAlert]);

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
        fontSize,
        setFontSize,
        showAlert,
        showConfirm,
      }}
    >
      {children}
      <CustomDialog dialog={dialog} onClose={closeDialog} />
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
