import React from 'react';
import {
  Menu,
  RefreshCw,
  BookOpen,
  Eye,
  ArrowLeft,
  AlertCircle,
  Settings2,
  KeyRound,
} from 'lucide-react';
import type { Assignment, User } from '../types/gradebook';
import type { NavTab } from './Sidebar';

interface HeaderProps {
  currentUser: User;
  activeNav: NavTab;
  assignment: Assignment | null;
  assignments: Assignment[];
  onSelectAssignment: (id: number) => void;
  saveStatus: 'idle' | 'saving' | 'saved' | 'error';
  errorMessage?: string;
  onOpenMobileSidebar: () => void;
  onBackToDashboard?: () => void;
  onOpenKkmModal?: () => void;
  onOpenChangePassword?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentUser,
  activeNav,
  assignment,
  assignments,
  onSelectAssignment,
  saveStatus,
  errorMessage,
  onOpenMobileSidebar,
  onBackToDashboard,
  onOpenKkmModal,
  onOpenChangePassword,
}) => {
  const getNavTitle = (nav: NavTab) => {
    switch (nav) {
      case 'dashboard':
        return 'Daftar Kelas';
      case 'gradebook':
        return 'Lembar Nilai';
      case 'legger':
        return 'Buku Legger Rapor';
      case 'supervision':
        return 'Supervisi Nilai';
      case 'plotting':
        return 'Plotting Penugasan Guru';
      case 'promotions':
        return 'Kenaikan Kelas & Kelulusan';
      case 'ppdb':
        return 'Penerimaan Siswa Baru (PPDB)';
      case 'master':
        return 'Master Data';
      case 'roles':
        return 'Otorisasi Hak Akses';
      default:
        return 'Portal SKI';
    }
  };

  return (
    <header className="h-14 bg-white border-b border-blue-100 px-4 sm:px-6 flex items-center justify-between sticky top-0 z-20 shadow-2xs">
      {/* Left: Mobile hamburger & Title / Context */}
      <div className="flex items-center gap-3 overflow-hidden">
        <button
          type="button"
          onClick={onOpenMobileSidebar}
          className="lg:hidden p-1.5 text-slate-500 hover:text-blue-800 hover:bg-blue-50 rounded-md"
        >
          <Menu className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-3 overflow-hidden">
          <h1 className="font-bold text-sm text-slate-900 whitespace-nowrap">
            {getNavTitle(activeNav)}
          </h1>

          {/* Context Selector when inside Gradebook */}
          {activeNav === 'gradebook' && (
            <div className="hidden sm:flex items-center gap-2 pl-3 border-l border-slate-200">
              {onBackToDashboard && (
                <button
                  type="button"
                  onClick={onBackToDashboard}
                  className="flex items-center gap-1 text-xs text-blue-700 hover:text-blue-900 bg-blue-50 hover:bg-blue-100 px-2.5 py-1 rounded-md transition-colors cursor-pointer border border-blue-200 font-semibold"
                  title="Kembali ke Daftar Kelas"
                >
                  <ArrowLeft className="w-3 h-3" />
                  <span>Daftar Kelas</span>
                </button>
              )}

              {assignment && (
                <>
                  <div className="flex items-center gap-1.5 bg-white border border-blue-200 rounded-md px-2.5 py-1 shadow-2xs">
                    <BookOpen className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                    <select
                      value={assignment.id}
                      onChange={(e) => onSelectAssignment(Number(e.target.value))}
                      className="bg-transparent font-semibold text-slate-800 text-xs focus:outline-hidden cursor-pointer"
                    >
                      {assignments.map((a) => (
                        <option key={a.id} value={a.id}>
                          Kelas {a.class_name} - {a.subject_code} ({a.subject_name})
                        </option>
                      ))}
                    </select>
                  </div>

                  {(() => {
                    const isPrivileged = ['super_admin', 'admin', 'waka_kurikulum', 'kurikulum'].includes(currentUser.role);
                    const isSubjectTeacher = assignment.teacher_id === currentUser.id;
                    const canEditKkm = (isPrivileged || isSubjectTeacher) && currentUser.role !== 'kepsek' && !!onOpenKkmModal;

                    return canEditKkm ? (
                      <button
                        type="button"
                        onClick={onOpenKkmModal}
                        title="Ubah KKM"
                        className="flex items-center gap-1.5 text-xs text-blue-900 font-semibold px-2 py-0.5 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded cursor-pointer transition-colors shadow-2xs"
                      >
                        <span>KKM: <strong>{assignment.kktp}</strong></span>
                        {assignment.kktp !== 70 ? (
                          <span className="text-[10px] text-blue-800 font-normal bg-blue-200/70 px-1 py-0.2 rounded font-medium">
                            Kesepakatan
                          </span>
                        ) : (
                          <span className="text-[10px] text-slate-500 font-normal">
                            Standar
                          </span>
                        )}
                        <Settings2 className="w-3 h-3 text-blue-600" />
                      </button>
                    ) : (
                      <span className="text-xs text-blue-900 font-semibold px-2 py-0.5 bg-blue-50 border border-blue-200 rounded">
                        KKM: <strong>{assignment.kktp}</strong>
                      </span>
                    );
                  })()}

                  {currentUser.role === 'kepsek' && (
                    <span className="flex items-center gap-1 text-[11px] text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200 font-medium">
                      <Eye className="w-3 h-3 text-amber-600" />
                      <span>Mode Pantau</span>
                    </span>
                  )}
                </>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Right: Actions & Sync Status */}
      <div className="flex items-center gap-2.5 shrink-0">
        {onOpenChangePassword && (
          <button
            type="button"
            onClick={onOpenChangePassword}
            className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:text-blue-900 bg-slate-50 hover:bg-slate-100 rounded border border-slate-200 transition-colors cursor-pointer"
            title="Ganti Kata Sandi Akun"
          >
            <KeyRound className="w-3.5 h-3.5 text-blue-600" />
            <span className="hidden sm:inline">Ganti Kata Sandi</span>
          </button>
        )}

        {/* Subtle Sync Indicator */}
        {saveStatus === 'saving' && (
          <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
            <RefreshCw className="w-3 h-3 text-blue-600 animate-spin" />
            <span className="hidden sm:inline">Menyimpan...</span>
          </div>
        )}
        {saveStatus === 'saved' && (
          <div className="flex items-center gap-1.5 text-xs text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span className="hidden sm:inline">Tersimpan</span>
          </div>
        )}
        {saveStatus === 'error' && (
          <div
            className="flex items-center gap-1.5 text-xs text-rose-700 font-semibold bg-rose-50 px-2 py-0.5 rounded-full border border-rose-200"
            title={errorMessage}
          >
            <AlertCircle className="w-3.5 h-3.5 text-rose-500" />
            <span>Gagal simpan</span>
          </div>
        )}
      </div>
    </header>
  );
};
