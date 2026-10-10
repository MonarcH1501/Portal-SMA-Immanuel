import React from 'react';
import logoImg from '../assets/logo.png';
import {
  CheckCircle2,
  RefreshCw,
  BookOpen,
  Users2,
  GraduationCap,
  CalendarCheck,
  Settings2,
  UserPlus,
  BarChart2,
  Eye,
  ShieldCheck,
} from 'lucide-react';
import type { Assignment, User } from '../types/gradebook';

export type NavTab = 'gradebook' | 'legger' | 'supervision' | 'plotting' | 'promotions' | 'ppdb';

interface NavbarProps {
  currentUser: User | null;
  users: User[];
  onSelectUser: (user: User) => void;
  activeNav: NavTab;
  onSelectNav: (nav: NavTab) => void;
  assignment: Assignment | null;
  assignments: Assignment[];
  onSelectAssignment: (id: number) => void;
  saveStatus: 'idle' | 'saving' | 'saved' | 'error';
  errorMessage?: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentUser,
  users,
  onSelectUser,
  activeNav,
  onSelectNav,
  assignment,
  assignments,
  onSelectAssignment,
  saveStatus,
  errorMessage,
}) => {
  const role = currentUser?.role || 'guru';

  // Permission checks
  const canAccessLegger = ['admin', 'kurikulum', 'kepsek', 'wali_kelas'].includes(role);
  const canAccessSupervision = ['admin', 'kurikulum', 'kepsek'].includes(role);
  const canAccessPlotting = ['admin', 'kurikulum'].includes(role);
  const canAccessPromotions = ['admin', 'kurikulum', 'kepsek'].includes(role);
  const canAccessPpdb = ['admin', 'kurikulum'].includes(role);

  const getRoleBadge = (userRole?: string) => {
    switch (userRole) {
      case 'super_admin':
      case 'admin':
        return (
          <span className="bg-purple-100 text-purple-800 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border border-purple-200">
            Super Admin
          </span>
        );
      case 'waka_kurikulum':
        return (
          <span className="bg-indigo-100 text-indigo-800 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border border-indigo-200">
            Waka Kurikulum
          </span>
        );
      case 'kurikulum':
        return (
          <span className="bg-blue-100 text-blue-800 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border border-blue-200">
            TU Admin
          </span>
        );
      case 'kepsek':
        return (
          <span className="bg-amber-100 text-amber-800 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border border-amber-200">
            Kepala Sekolah
          </span>
        );
      case 'wali_kelas':
        return (
          <span className="bg-emerald-100 text-emerald-800 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border border-emerald-200">
            Wali Kelas
          </span>
        );
      default:
        return (
          <span className="bg-sky-100 text-sky-800 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border border-sky-200">
            Guru Mapel
          </span>
        );
    }
  };

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-xs">
      {/* 1. TOP GLOBAL BAR */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & School Identity */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-white p-1 border border-slate-200 flex items-center justify-center shadow-xs">
              <img src={logoImg} alt="Logo SKI" className="w-full h-full object-contain" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-extrabold text-slate-900 tracking-tight text-lg">
                  Portal SKI Gradebook
                </span>
                <span className="hidden sm:inline-flex px-2 py-0.5 text-[11px] font-bold rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                  Kurikulum Merdeka
                </span>
              </div>
              <p className="text-xs text-slate-500 font-medium">
                SMA Kristen Immanuel Pontianak • T.A. 2026/2027 Ganjil
              </p>
            </div>
          </div>

          {/* Right Section: Role Simulator & Save Status */}
          <div className="flex items-center space-x-3">
            {/* Auto-Save & Sync Status Indicator */}
            {saveStatus === 'saving' && (
              <div className="hidden sm:flex items-center space-x-1.5 text-xs font-semibold text-amber-700 bg-amber-50 px-3 py-1.5 rounded-full border border-amber-200 animate-pulse">
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>Menyimpan...</span>
              </div>
            )}
            {saveStatus === 'saved' && (
              <div className="hidden sm:flex items-center space-x-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-200">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>Tersimpan</span>
              </div>
            )}
            {saveStatus === 'error' && (
              <div
                className="hidden sm:flex items-center space-x-1.5 text-xs font-semibold text-rose-700 bg-rose-50 px-3 py-1.5 rounded-full border border-rose-200"
                title={errorMessage}
              >
                <span>Gagal Simpan</span>
              </div>
            )}

            {/* Role Switcher Simulator */}
            <div className="flex items-center space-x-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl px-3 py-1.5 transition-colors">
              <Users2 className="w-4 h-4 text-slate-500 shrink-0" />
              <div className="text-left">
                <select
                  value={currentUser?.id || 1}
                  onChange={(e) => {
                    const u = users.find((usr) => usr.id === Number(e.target.value));
                    if (u) onSelectUser(u);
                  }}
                  className="bg-transparent font-bold text-slate-800 text-xs focus:outline-hidden cursor-pointer"
                  title="Ganti pengguna untuk simulasi role hak akses"
                >
                  {users.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.name} ({u.role.toUpperCase()})
                    </option>
                  ))}
                </select>
              </div>
              {getRoleBadge(currentUser?.role)}
            </div>
          </div>
        </div>
      </div>

      {/* 2. DEDICATED NAVIGATION BAR (FEATURE TABS) */}
      <div className="bg-slate-50/90 border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between overflow-x-auto py-1 scrollbar-none">
            <nav className="flex items-center space-x-1">
              {/* Menu 1: Input Nilai (Gradebook) */}
              <button
                type="button"
                onClick={() => onSelectNav('gradebook')}
                className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                  activeNav === 'gradebook'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                }`}
              >
                <BookOpen className="w-4 h-4" />
                <span>Input Nilai (Gradebook)</span>
              </button>

              {/* Menu 2: Buku Legger Rapor */}
              {canAccessLegger && (
                <button
                  type="button"
                  onClick={() => onSelectNav('legger')}
                  className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                    activeNav === 'legger'
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                  }`}
                >
                  <GraduationCap className="w-4 h-4" />
                  <span>Buku Legger Rapor</span>
                  {role === 'wali_kelas' && (
                    <span className="text-[10px] bg-emerald-100 text-emerald-800 font-extrabold px-1.5 py-0.2 rounded-full">
                      Wali Kelas
                    </span>
                  )}
                </button>
              )}

              {/* Menu 3: Supervisi & Monitoring (Kepsek / Waka / Admin) */}
              {canAccessSupervision && (
                <button
                  type="button"
                  onClick={() => onSelectNav('supervision')}
                  className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                    activeNav === 'supervision'
                      ? 'bg-amber-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                  }`}
                >
                  <BarChart2 className="w-4 h-4" />
                  <span>Supervisi & Monitoring</span>
                  {role === 'kepsek' && (
                    <span className="text-[10px] bg-amber-100 text-amber-800 font-extrabold px-1.5 py-0.2 rounded-full">
                      Kepsek
                    </span>
                  )}
                </button>
              )}

              {/* Menu 4: Plotting Guru & Mapel (Waka Kurikulum / Admin) */}
              {canAccessPlotting && (
                <button
                  type="button"
                  onClick={() => onSelectNav('plotting')}
                  className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                    activeNav === 'plotting'
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                  }`}
                >
                  <Settings2 className="w-4 h-4" />
                  <span>Plotting Guru & Mapel</span>
                  {role === 'kurikulum' && (
                    <span className="text-[10px] bg-blue-100 text-blue-800 font-extrabold px-1.5 py-0.2 rounded-full">
                      Waka
                    </span>
                  )}
                </button>
              )}

              {/* Menu 5: Kenaikan Kelas & Kelulusan (Waka Kurikulum / Admin / Kepsek) */}
              {canAccessPromotions && (
                <button
                  type="button"
                  onClick={() => onSelectNav('promotions')}
                  className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                    activeNav === 'promotions'
                      ? 'bg-violet-700 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                  }`}
                >
                  <CalendarCheck className="w-4 h-4" />
                  <span>Kenaikan & Kelulusan</span>
                </button>
              )}

              {/* Menu 6: Siswa Baru (PPDB) (Waka Kurikulum / Admin) */}
              {canAccessPpdb && (
                <button
                  type="button"
                  onClick={() => onSelectNav('ppdb')}
                  className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                    activeNav === 'ppdb'
                      ? 'bg-emerald-700 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                  }`}
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Siswa Baru & PPDB</span>
                </button>
              )}
            </nav>

            {/* Quick Context Pill on the right */}
            {role === 'kepsek' && (
              <div className="hidden lg:flex items-center space-x-1.5 text-[11px] font-bold text-amber-800 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200">
                <Eye className="w-3.5 h-3.5 text-amber-600" />
                <span>Supervisi Kepala Sekolah Aktif</span>
              </div>
            )}
            {role === 'kurikulum' && (
              <div className="hidden lg:flex items-center space-x-1.5 text-[11px] font-bold text-blue-800 bg-blue-50 px-2.5 py-1 rounded-lg border border-blue-200">
                <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
                <span>Wewenang Akademik Waka Kurikulum</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 3. CONTEXT SUB-BAR (WHEN IN GRADEBOOK VIEW) */}
      {activeNav === 'gradebook' && assignment && (
        <div className="bg-white border-t border-slate-200 py-2">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center space-x-3">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                Mata Pelajaran:
              </span>
              <div className="flex items-center space-x-2 bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5">
                <BookOpen className="w-4 h-4 text-blue-600 shrink-0" />
                <select
                  value={assignment.id}
                  onChange={(e) => onSelectAssignment(Number(e.target.value))}
                  className="bg-transparent font-bold text-slate-800 text-xs focus:outline-hidden cursor-pointer"
                >
                  {assignments.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.subject_name} • Kelas {a.class_name}
                      {a.teacher_name ? ` • [${a.teacher_name}]` : ''}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center space-x-1.5 px-2.5 py-1 bg-amber-50 border border-amber-200 text-amber-800 rounded-lg text-xs font-bold">
                <span>KKTP:</span>
                <span className="font-black">{assignment.kktp}</span>
              </div>
            </div>

            {/* Read-Only Notice for Kepsek */}
            {role === 'kepsek' && (
              <div className="flex items-center space-x-1.5 text-xs text-amber-700 bg-amber-50 px-3 py-1 rounded-lg border border-amber-200 font-semibold">
                <Eye className="w-3.5 h-3.5" />
                <span>Mode Tinjau Nilai</span>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
