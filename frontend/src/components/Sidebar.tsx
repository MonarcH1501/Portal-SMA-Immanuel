import React from 'react';
import logoImg from '../assets/logo.png';
import {
  LayoutDashboard,
  BookOpen,
  GraduationCap,
  BarChart2,
  Settings2,
  CalendarCheck,
  UserPlus,
  LogOut,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  ShieldAlert,
  KeyRound,
  FileText,
  X,
} from 'lucide-react';
import type { User } from '../types/gradebook';

export type NavTab =
  | 'dashboard'
  | 'kesiswaan'
  | 'gradebook'
  | 'legger'
  | 'rapor-mini'
  | 'supervision'
  | 'plotting'
  | 'promotions'
  | 'ppdb'
  | 'master'
  | 'roles';

interface SidebarProps {
  currentUser: User;
  activeNav: NavTab;
  onSelectNav: (nav: NavTab) => void;
  onLogout: () => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
  onOpenChangePassword?: () => void;
  isMobile?: boolean;
  onCloseMobile?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentUser,
  activeNav,
  onSelectNav,
  onLogout,
  collapsed,
  onToggleCollapse,
  onOpenChangePassword,
  isMobile = false,
  onCloseMobile,
}) => {
  const role = currentUser.role;

  // Role permissions
  const isKesiswaanOnlyRole = ['sekretaris'].includes(role);
  const canAccessKesiswaan = ['super_admin', 'admin', 'waka_kurikulum', 'waka_kesiswaan', 'kurikulum', 'kepsek', 'wali_kelas', 'guru', 'guru_piket', 'sekretaris'].includes(role);
  const canAccessLegger = ['super_admin', 'admin', 'waka_kurikulum', 'kurikulum', 'kepsek', 'wali_kelas'].includes(role) && !isKesiswaanOnlyRole;
  const canAccessSupervision = ['super_admin', 'admin', 'waka_kurikulum', 'kurikulum', 'kepsek'].includes(role) && !isKesiswaanOnlyRole;
  const canAccessPlotting = ['super_admin', 'admin', 'waka_kurikulum', 'kurikulum'].includes(role) && !isKesiswaanOnlyRole;
  const canAccessPromotions = ['super_admin', 'admin', 'waka_kurikulum', 'kurikulum', 'kepsek'].includes(role) && !isKesiswaanOnlyRole;
  const canAccessPpdb = ['super_admin', 'admin', 'waka_kurikulum', 'kurikulum'].includes(role) && !isKesiswaanOnlyRole;
  const canAccessMaster = ['super_admin', 'admin', 'waka_kurikulum', 'kurikulum'].includes(role) && !isKesiswaanOnlyRole;

  const getRoleBadge = (userRole: string) => {
    switch (userRole) {
      case 'super_admin':
      case 'admin':
        return 'Super Admin';
      case 'waka_kurikulum':
        return 'Waka Kurikulum';
      case 'waka_kesiswaan':
        return 'Waka Kesiswaan';
      case 'kurikulum':
        return 'TU Admin';
      case 'kepsek':
        return 'Kepala Sekolah';
      case 'wali_kelas':
        return 'Wali Kelas';
      case 'guru_piket':
        return 'Guru Piket';
      case 'sekretaris':
        return 'Sekretaris';
      default:
        return 'Guru Mapel';
    }
  };

  const roleLabel = getRoleBadge(role);
  const isCompact = collapsed && !isMobile;

  return (
    <aside
      className={`bg-blue-900 text-blue-100 flex flex-col h-full z-30 shrink-0 border-r border-blue-800 select-none overflow-hidden transition-all duration-200 ${
        isCompact ? 'w-16' : 'w-64 sm:w-60'
      }`}
    >
      {/* 1. Header Brand & Toggle (Always visible at top) */}
      <div className="h-14 px-3.5 flex items-center justify-between border-b border-blue-800/80 shrink-0">
        <div className="flex items-center gap-2.5 overflow-hidden">
          <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center shrink-0 shadow-xs p-1">
            <img src={logoImg} alt="Logo Immanuel" className="w-full h-full object-contain" />
          </div>
          {!isCompact && (
            <div className="leading-tight truncate">
              <div className="font-bold text-xs text-white tracking-tight truncate">
                Portal SKI
              </div>
              <div className="text-[10px] text-blue-200 truncate">
                SMAK Immanuel Pontianak
              </div>
            </div>
          )}
        </div>

        {isMobile ? (
          <button
            type="button"
            onClick={onCloseMobile || onToggleCollapse}
            title="Tutup Menu"
            className="p-1.5 text-blue-200 hover:text-white hover:bg-blue-800 rounded transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onToggleCollapse}
            title={collapsed ? 'Perluas Menu' : 'Ciutkan Menu'}
            className="p-1 text-blue-200 hover:text-white hover:bg-blue-800 rounded transition-colors cursor-pointer"
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        )}
      </div>

      {/* 2. User Info Card (Always visible at top) */}
      <div className={`p-3 border-b border-blue-800/80 shrink-0 ${isCompact ? 'text-center' : ''}`}>
        {!isCompact ? (
          <div className="bg-blue-950/40 rounded-lg p-2.5 border border-blue-800/70">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-blue-700 text-white font-bold text-xs flex items-center justify-center shrink-0 border border-blue-500">
                {currentUser.name.charAt(0)}
              </div>
              <div className="overflow-hidden flex-1">
                <div className="font-semibold text-xs text-white truncate" title={currentUser.name}>
                  {currentUser.name}
                </div>
                <div className="text-[10px] text-blue-200 truncate">
                  {currentUser.email}
                </div>
              </div>
            </div>
            <div className="mt-2 pt-2 border-t border-blue-800/80 flex items-center justify-between text-[10px]">
              <span className="px-1.5 py-0.2 bg-blue-800 text-blue-100 font-semibold rounded border border-blue-700">
                {roleLabel}
              </span>
              {currentUser.nip && (
                <span className="text-blue-300 font-mono text-[10px]">
                  NIP: {currentUser.nip}
                </span>
              )}
            </div>
            {onOpenChangePassword && (
              <button
                type="button"
                onClick={onOpenChangePassword}
                className="mt-2 w-full flex items-center justify-center gap-1.5 py-1 px-2 text-[11px] font-semibold text-blue-200 hover:text-white bg-blue-800/70 hover:bg-blue-800 rounded border border-blue-700/60 transition-colors cursor-pointer"
              >
                <KeyRound className="w-3 h-3 text-blue-300" />
                <span>Ganti Kata Sandi</span>
              </button>
            )}
          </div>
        ) : (
          <div
            className="w-8 h-8 mx-auto rounded-full bg-blue-700 text-white font-bold text-xs flex items-center justify-center cursor-default border border-blue-500"
            title={`${currentUser.name} (${roleLabel})`}
          >
            {currentUser.name.charAt(0)}
          </div>
        )}
      </div>

      {/* 3. Navigation Links (Takes ALL remaining height, scrolls smoothly!) */}
      <div className="flex-1 min-h-0 p-2 space-y-3 overflow-y-auto overscroll-contain">
        {/* Main: Dashboard */}
        {!isKesiswaanOnlyRole && (
          <div>
            <button
              type="button"
              onClick={() => onSelectNav('dashboard')}
              title={isCompact ? 'Daftar Kelas (Beranda)' : undefined}
              className={`w-full flex items-center rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                isCompact ? 'justify-center p-2' : 'px-2.5 py-2 gap-2.5'
              } ${
                activeNav === 'dashboard'
                  ? 'bg-white text-blue-900 shadow-xs'
                  : 'text-blue-100 hover:text-white hover:bg-blue-800/60'
              }`}
            >
              <LayoutDashboard className={`w-4 h-4 shrink-0 ${activeNav === 'dashboard' ? 'text-blue-900' : 'text-blue-300'}`} />
              {!isCompact && <span className="truncate">Daftar Kelas</span>}
            </button>
          </div>
        )}

        {/* Section: Kesiswaan & Kedisiplinan */}
        {canAccessKesiswaan && (
          <div>
            {!isCompact && (
              <div className="px-2.5 mb-1 text-[11px] font-semibold text-blue-300">
                Kesiswaan
              </div>
            )}
            <nav className="space-y-0.5">
              <button
                type="button"
                onClick={() => onSelectNav('kesiswaan')}
                title={isCompact ? 'Kesiswaan (Absensi & Sikap)' : undefined}
                className={`w-full flex items-center rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  isCompact ? 'justify-center p-2' : 'px-2.5 py-2 gap-2.5'
                } ${
                  activeNav === 'kesiswaan'
                    ? 'bg-white text-blue-900 shadow-xs'
                    : 'text-blue-100 hover:text-white hover:bg-blue-800/60'
                }`}
              >
                <ShieldAlert className={`w-4 h-4 shrink-0 ${activeNav === 'kesiswaan' ? 'text-blue-900' : 'text-blue-300'}`} />
                {!isCompact && <span className="truncate">Absensi & Sikap</span>}
              </button>
            </nav>
          </div>
        )}

        {/* Section: Penilaian */}
        {!isKesiswaanOnlyRole && (
          <div>
            {!isCompact && (
              <div className="px-2.5 mb-1 text-[11px] font-semibold text-blue-300">
                Penilaian
              </div>
            )}
            <nav className="space-y-0.5">
              {/* Menu 1: Lembar Nilai (Gradebook) */}
              <button
                type="button"
                onClick={() => onSelectNav('gradebook')}
                title={isCompact ? 'Lembar Nilai' : undefined}
                className={`w-full flex items-center rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  isCompact ? 'justify-center p-2' : 'px-2.5 py-2 gap-2.5'
                } ${
                  activeNav === 'gradebook'
                    ? 'bg-white text-blue-900 shadow-xs'
                    : 'text-blue-100 hover:text-white hover:bg-blue-800/60'
                }`}
              >
                <BookOpen className={`w-4 h-4 shrink-0 ${activeNav === 'gradebook' ? 'text-blue-900' : 'text-blue-300'}`} />
                {!isCompact && <span className="truncate">Lembar Nilai</span>}
              </button>

              {/* Menu 2: Buku Legger Rapor */}
              {canAccessLegger && (
                <button
                  type="button"
                  onClick={() => onSelectNav('legger')}
                  title={isCompact ? 'Buku Legger Rapor' : undefined}
                  className={`w-full flex items-center rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    isCompact ? 'justify-center p-2' : 'px-2.5 py-2 gap-2.5'
                  } ${
                    activeNav === 'legger'
                      ? 'bg-white text-blue-900 shadow-xs'
                      : 'text-blue-100 hover:text-white hover:bg-blue-800/60'
                  }`}
                >
                  <GraduationCap className={`w-4 h-4 shrink-0 ${activeNav === 'legger' ? 'text-blue-900' : 'text-blue-300'}`} />
                  {!isCompact && <span className="truncate">Buku Legger</span>}
                </button>
              )}

              {/* Menu 3: Rapor Mini (Tengah Semester) */}
              {canAccessLegger && (
                <button
                  type="button"
                  onClick={() => onSelectNav('rapor-mini')}
                  title={isCompact ? 'Rapor Mini' : undefined}
                  className={`w-full flex items-center rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    isCompact ? 'justify-center p-2' : 'px-2.5 py-2 gap-2.5'
                  } ${
                    activeNav === 'rapor-mini'
                      ? 'bg-white text-blue-900 shadow-xs'
                      : 'text-blue-100 hover:text-white hover:bg-blue-800/60'
                  }`}
                >
                  <FileText className={`w-4 h-4 shrink-0 ${activeNav === 'rapor-mini' ? 'text-blue-900' : 'text-blue-300'}`} />
                  {!isCompact && (
                    <div className="flex-1 flex items-center justify-between overflow-hidden">
                      <span className="truncate">Rapor Mini</span>
                      <span className="text-[9px] bg-emerald-600 text-white font-bold px-1.5 py-0.2 rounded shadow-2xs ml-1">
                        PTS
                      </span>
                    </div>
                  )}
                </button>
              )}
            </nav>
          </div>
        )}

        {/* Section: Manajemen Akademik */}
        {(canAccessSupervision || canAccessPlotting || canAccessPromotions || canAccessPpdb) && (
          <div>
            {!isCompact && (
              <div className="px-2.5 mb-1 text-[11px] font-semibold text-blue-300">
                Manajemen Akademik
              </div>
            )}
            <nav className="space-y-0.5">
              {/* Menu 3: Supervisi & Monitoring */}
              {canAccessSupervision && (
                <button
                  type="button"
                  onClick={() => onSelectNav('supervision')}
                  title={isCompact ? 'Supervisi Nilai' : undefined}
                  className={`w-full flex items-center rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    isCompact ? 'justify-center p-2' : 'px-2.5 py-2 gap-2.5'
                  } ${
                    activeNav === 'supervision'
                      ? 'bg-white text-blue-900 shadow-xs'
                      : 'text-blue-100 hover:text-white hover:bg-blue-800/60'
                  }`}
                >
                  <BarChart2 className={`w-4 h-4 shrink-0 ${activeNav === 'supervision' ? 'text-blue-900' : 'text-blue-300'}`} />
                  {!isCompact && <span className="truncate">Supervisi Nilai</span>}
                </button>
              )}

              {/* Menu 4: Plotting Guru & Mapel */}
              {canAccessPlotting && (
                <button
                  type="button"
                  onClick={() => onSelectNav('plotting')}
                  title={isCompact ? 'Plotting Penugasan' : undefined}
                  className={`w-full flex items-center rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    isCompact ? 'justify-center p-2' : 'px-2.5 py-2 gap-2.5'
                  } ${
                    activeNav === 'plotting'
                      ? 'bg-white text-blue-900 shadow-xs'
                      : 'text-blue-100 hover:text-white hover:bg-blue-800/60'
                  }`}
                >
                  <Settings2 className={`w-4 h-4 shrink-0 ${activeNav === 'plotting' ? 'text-blue-900' : 'text-blue-300'}`} />
                  {!isCompact && <span className="truncate">Plotting Penugasan</span>}
                </button>
              )}

              {/* Menu 5: Kenaikan Kelas & Kelulusan */}
              {canAccessPromotions && (
                <button
                  type="button"
                  onClick={() => onSelectNav('promotions')}
                  title={isCompact ? 'Kenaikan Kelas' : undefined}
                  className={`w-full flex items-center rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    isCompact ? 'justify-center p-2' : 'px-2.5 py-2 gap-2.5'
                  } ${
                    activeNav === 'promotions'
                      ? 'bg-white text-blue-900 shadow-xs'
                      : 'text-blue-100 hover:text-white hover:bg-blue-800/60'
                  }`}
                >
                  <CalendarCheck className={`w-4 h-4 shrink-0 ${activeNav === 'promotions' ? 'text-blue-900' : 'text-blue-300'}`} />
                  {!isCompact && <span className="truncate">Kenaikan Kelas</span>}
                </button>
              )}

              {/* Menu 6: Siswa Baru & PPDB */}
              {canAccessPpdb && (
                <button
                  type="button"
                  onClick={() => onSelectNav('ppdb')}
                  title={isCompact ? 'Siswa Baru (PPDB)' : undefined}
                  className={`w-full flex items-center rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    isCompact ? 'justify-center p-2' : 'px-2.5 py-2 gap-2.5'
                  } ${
                    activeNav === 'ppdb'
                      ? 'bg-white text-blue-900 shadow-xs'
                      : 'text-blue-100 hover:text-white hover:bg-blue-800/60'
                  }`}
                >
                  <UserPlus className={`w-4 h-4 shrink-0 ${activeNav === 'ppdb' ? 'text-blue-900' : 'text-blue-300'}`} />
                  {!isCompact && <span className="truncate">Siswa Baru & PPDB</span>}
                </button>
              )}

              {/* Menu 7: Master Data & Super Admin */}
              {canAccessMaster && (
                <button
                  type="button"
                  onClick={() => onSelectNav('master')}
                  title={isCompact ? 'Master Data' : undefined}
                  className={`w-full flex items-center rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    isCompact ? 'justify-center p-2' : 'px-2.5 py-2 gap-2.5'
                  } ${
                    activeNav === 'master'
                      ? 'bg-white text-blue-900 shadow-xs'
                      : 'text-blue-100 hover:text-white hover:bg-blue-800/60'
                  }`}
                >
                  <ShieldCheck className={`w-4 h-4 shrink-0 ${activeNav === 'master' ? 'text-blue-900' : 'text-blue-300'}`} />
                  {!isCompact && <span className="truncate">Master Data</span>}
                </button>
              )}

              {/* Menu 8: Otorisasi & Hak Akses (Super Admin) */}
              {canAccessMaster && (
                <button
                  type="button"
                  onClick={() => onSelectNav('roles')}
                  title={isCompact ? 'Otorisasi Hak Akses' : undefined}
                  className={`w-full flex items-center rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    isCompact ? 'justify-center p-2' : 'px-2.5 py-2 gap-2.5'
                  } ${
                    activeNav === 'roles'
                      ? 'bg-white text-blue-900 shadow-xs'
                      : 'text-blue-100 hover:text-white hover:bg-blue-800/60'
                  }`}
                >
                  <KeyRound className={`w-4 h-4 shrink-0 ${activeNav === 'roles' ? 'text-blue-900' : 'text-blue-300'}`} />
                  {!isCompact && <span className="truncate">Otorisasi Hak Akses</span>}
                </button>
              )}
            </nav>
          </div>
        )}
      </div>

      {/* 4. Footer & Logout (STRICTLY PINNED TO BOTTOM, NEVER OVERFLOWS) */}
      <div className="p-2 border-t border-blue-800 space-y-1 shrink-0 bg-blue-900">
        {!isCompact && (
          <div className="px-2.5 py-1 text-[10px] text-blue-300 font-medium flex items-center justify-between">
            <span>T.A. 2026/2027</span>
            <span>Ganjil</span>
          </div>
        )}

        {onOpenChangePassword && (
          <button
            type="button"
            onClick={onOpenChangePassword}
            title={isCompact ? 'Ganti Kata Sandi' : undefined}
            className={`w-full flex items-center rounded-lg text-xs font-medium text-blue-200 hover:text-white hover:bg-blue-800 transition-colors cursor-pointer ${
              isCompact ? 'justify-center p-2' : 'px-2.5 py-2 gap-2.5'
            }`}
          >
            <KeyRound className="w-4 h-4 shrink-0 text-blue-300" />
            {!isCompact && <span>Ganti Kata Sandi</span>}
          </button>
        )}

        <button
          type="button"
          onClick={onLogout}
          title={isCompact ? 'Keluar' : undefined}
          className={`w-full flex items-center rounded-lg text-xs font-medium text-blue-200 hover:text-white hover:bg-rose-600 transition-colors cursor-pointer ${
            isCompact ? 'justify-center p-2' : 'px-2.5 py-2 gap-2.5'
          }`}
        >
          <LogOut className="w-4 h-4 shrink-0" />
          {!isCompact && <span>Keluar</span>}
        </button>
      </div>
    </aside>
  );
};
