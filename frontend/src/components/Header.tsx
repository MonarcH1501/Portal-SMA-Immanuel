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
  Type,
} from 'lucide-react';
import type { Assignment, User } from '../types/gradebook';
import type { NavTab } from './Sidebar';
import { useApp } from '../hooks/useApp';
import { getDefaultKkmByLevel } from '../utils/classLevel';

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
  const { fontSize, setFontSize } = useApp();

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
    <header className="h-14 bg-white border-b border-blue-100 px-3 sm:px-6 flex items-center justify-between sticky top-0 z-20 shadow-2xs">
      {/* Left: Mobile hamburger & Title / Context */}
      <div className="flex items-center gap-2 sm:gap-3 overflow-hidden min-w-0">
        <button
          type="button"
          onClick={onOpenMobileSidebar}
          aria-label="Buka Menu"
          className="lg:hidden p-1.5 text-slate-600 hover:text-blue-900 hover:bg-blue-50 rounded-md cursor-pointer shrink-0"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 sm:gap-3 overflow-hidden min-w-0">
          <h1 className="font-bold text-xs sm:text-sm text-slate-900 truncate">
            {getNavTitle(activeNav)}
          </h1>

          {/* Context Selector when inside Gradebook */}
          {activeNav === 'gradebook' && assignment && (
            <div className="flex items-center gap-1.5 sm:gap-2 pl-2 sm:pl-3 border-l border-slate-200 min-w-0">
              {onBackToDashboard && (
                <button
                  type="button"
                  onClick={onBackToDashboard}
                  className="hidden md:flex items-center gap-1 text-xs text-blue-700 hover:text-blue-900 bg-blue-50 hover:bg-blue-100 px-2.5 py-1 rounded-md transition-colors cursor-pointer border border-blue-200 font-semibold shrink-0"
                  title="Kembali ke Daftar Kelas"
                >
                  <ArrowLeft className="w-3 h-3" />
                  <span>Daftar Kelas</span>
                </button>
              )}

              <div className="flex items-center gap-1 sm:gap-1.5 bg-white border border-blue-200 rounded-md px-2 py-1 shadow-2xs min-w-0">
                <BookOpen className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                <select
                  value={assignment.id}
                  onChange={(e) => onSelectAssignment(Number(e.target.value))}
                  className="bg-transparent font-semibold text-slate-800 text-xs focus:outline-hidden cursor-pointer max-w-[120px] sm:max-w-[200px] md:max-w-none truncate"
                >
                  {assignments.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.class_name} - {a.subject_code}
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
                    className="hidden sm:flex items-center gap-1.5 text-xs text-blue-900 font-semibold px-2 py-0.5 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded cursor-pointer transition-colors shadow-2xs shrink-0"
                  >
                    <span>KKM: <strong>{assignment.kktp}</strong></span>
                    {assignment.kktp !== getDefaultKkmByLevel(assignment.class_level) ? (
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
                  <span className="hidden sm:inline-block text-xs text-blue-900 font-semibold px-2 py-0.5 bg-blue-50 border border-blue-200 rounded shrink-0">
                    KKM: <strong>{assignment.kktp}</strong>
                  </span>
                );
              })()}

              {currentUser.role === 'kepsek' && (
                <span className="hidden sm:flex items-center gap-1 text-[11px] text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200 font-medium shrink-0">
                  <Eye className="w-3 h-3 text-amber-600" />
                  <span>Pantau</span>
                </span>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Right: Actions & Sync Status */}
      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        {/* Font Size Selector */}
        <div className="flex items-center gap-0.5 bg-slate-100 border border-slate-200 rounded-lg p-0.5" title="Atur ukuran font">
          <Type className="w-3 h-3 text-slate-400 ml-1 hidden sm:inline shrink-0" />
          <button
            type="button"
            onClick={() => setFontSize('small')}
            className={`px-1.5 py-0.5 rounded text-[10px] font-bold transition-colors cursor-pointer ${
              fontSize === 'small'
                ? 'bg-blue-600 text-white shadow-2xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200'
            }`}
            title="Ukuran Font Kecil"
          >
            Kecil
          </button>
          <button
            type="button"
            onClick={() => setFontSize('medium')}
            className={`px-1.5 py-0.5 rounded text-[10px] font-bold transition-colors cursor-pointer ${
              fontSize === 'medium'
                ? 'bg-blue-600 text-white shadow-2xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200'
            }`}
            title="Ukuran Font Sedang (Default)"
          >
            Sedang
          </button>
          <button
            type="button"
            onClick={() => setFontSize('large')}
            className={`px-1.5 py-0.5 rounded text-[10px] font-bold transition-colors cursor-pointer ${
              fontSize === 'large'
                ? 'bg-blue-600 text-white shadow-2xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200'
            }`}
            title="Ukuran Font Besar"
          >
            Besar
          </button>
          <button
            type="button"
            onClick={() => setFontSize('xlarge')}
            className={`px-1.5 py-0.5 rounded text-[10px] font-bold transition-colors cursor-pointer ${
              fontSize === 'xlarge'
                ? 'bg-blue-600 text-white shadow-2xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200'
            }`}
            title="Ukuran Font Ekstra Besar"
          >
            Ekstra
          </button>
        </div>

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
