import React, { useState, useEffect, useMemo } from 'react';
import type { Assignment, User } from '../../types/gradebook';
import { fetchSupervisionOverview, type SupervisionData } from '../../services/api';
import type { ClassSummary } from './types';
import { KurikulumDashboard } from './KurikulumDashboard';
import { TeacherDashboard } from './TeacherDashboard';
import { ClassDetailModal } from './ClassDetailModal';
import { formatClassLevel } from '../../utils/classLevel';
import {
  GraduationCap,
  BarChart2,
  ArrowUpRight,
  Search,
  Table as TableIcon,
  LayoutGrid,
} from 'lucide-react';

interface DashboardViewProps {
  currentUser: User;
  assignments: Assignment[];
  onOpenGradebook: (assignmentId: number) => void;
  onOpenLegger: (classId: number) => void;
  onOpenSupervision: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  currentUser,
  assignments,
  onOpenGradebook,
  onOpenLegger,
  onOpenSupervision,
}) => {
  const isPrivileged = ['super_admin', 'admin', 'waka_kurikulum', 'kurikulum', 'kepsek'].includes(currentUser.role);

  const [loading, setLoading] = useState(isPrivileged);
  const [supervisionData, setSupervisionData] = useState<SupervisionData | null>(null);
  const [selectedClassModal, setSelectedClassModal] = useState<ClassSummary | null>(null);

  // Common filters
  const [selectedLevel, setSelectedLevel] = useState<'all' | 'X' | 'XI' | 'XII'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'table' | 'grid'>('table');

  useEffect(() => {
    if (isPrivileged) {
      setLoading(true);
      fetchSupervisionOverview()
        .then((res) => setSupervisionData(res))
        .catch(() => {})
        .finally(() => setLoading(false));
    }
  }, [isPrivileged]);

  // Aggregate supervision data into 16 clean classes for Admin/Kurikulum
  const classSummaries = useMemo<ClassSummary[]>(() => {
    if (!supervisionData?.progress_list) return [];

    const map = new Map<number, ClassSummary>();

    if (supervisionData.classes) {
      supervisionData.classes.forEach((c) => {
        map.set(c.id, {
          class_id: c.id,
          class_name: c.name,
          class_level: c.level,
          homeroom_teacher_id: (c as any).homeroom_teacher_id,
          total_students: c.total_students,
          total_subjects: 0,
          completed_subjects: 0,
          in_progress_subjects: 0,
          pending_subjects: 0,
          avg_progress: 0,
          avg_score: null,
          status: 'Belum Diisi',
          subjects: [],
        });
      });
    }

    supervisionData.progress_list.forEach((item) => {
      if (!map.has(item.class_id)) {
        map.set(item.class_id, {
          class_id: item.class_id,
          class_name: item.class_name,
          class_level: item.class_level,
          total_students: item.total_students,
          total_subjects: 0,
          completed_subjects: 0,
          in_progress_subjects: 0,
          pending_subjects: 0,
          avg_progress: 0,
          avg_score: null,
          status: 'Belum Diisi',
          subjects: [],
        });
      }

      const summary = map.get(item.class_id)!;
      summary.subjects.push(item);
      summary.total_subjects += 1;
      if (item.status === 'Lengkap') summary.completed_subjects += 1;
      else if (item.status === 'Sedang Diisi') summary.in_progress_subjects += 1;
      else summary.pending_subjects += 1;
    });

    const result = Array.from(map.values()).map((summary) => {
      const sumProg = summary.subjects.reduce((acc, s) => acc + Math.min(100, Math.max(0, s.progress_percentage)), 0);
      summary.avg_progress = summary.total_subjects > 0 ? Math.min(100, Math.max(0, Math.round(sumProg / summary.total_subjects))) : 0;

      const scored = summary.subjects.filter((s) => s.average_score !== null);
      if (scored.length > 0) {
        const sumScore = scored.reduce((acc, s) => acc + (s.average_score || 0), 0);
        summary.avg_score = Math.round((sumScore / scored.length) * 10) / 10;
      }

      if (summary.completed_subjects === summary.total_subjects && summary.total_subjects > 0) {
        summary.status = 'Lengkap';
      } else if (summary.completed_subjects > 0 || summary.in_progress_subjects > 0) {
        summary.status = 'Dalam Proses';
      } else {
        summary.status = 'Belum Diisi';
      }

      return summary;
    });

    return result.sort((a, b) => a.class_name.localeCompare(b.class_name, undefined, { numeric: true }));
  }, [supervisionData]);

  // Level statistics for charts
  const levelStats = useMemo(() => {
    if (!supervisionData?.progress_list) return { X: 0, XI: 0, XII: 0 };
    const getProg = (lvl: string) => {
      const items = supervisionData.progress_list.filter((s) => s.class_level === lvl);
      if (items.length === 0) return 0;
      const sum = items.reduce((acc, s) => acc + Math.min(100, Math.max(0, s.progress_percentage)), 0);
      return Math.min(100, Math.max(0, Math.round(sum / items.length)));
    };
    return {
      X: getProg('X'),
      XI: getProg('XI'),
      XII: getProg('XII'),
    };
  }, [supervisionData]);

  // Subject status distribution
  const subjectDistribution = useMemo(() => {
    if (!supervisionData?.progress_list) return { total: 0, complete: 0, inProgress: 0, pending: 0 };
    const list = supervisionData.progress_list;
    return {
      total: list.length,
      complete: list.filter((s) => s.status === 'Lengkap').length,
      inProgress: list.filter((s) => s.status === 'Sedang Diisi').length,
      pending: list.filter((s) => s.status === 'Belum Ada Nilai').length,
    };
  }, [supervisionData]);

  // Filtered lists
  const filteredTeacherAssignments = useMemo(() => {
    return assignments.filter((a) => {
      const matchesLevel = selectedLevel === 'all' || a.class_level === selectedLevel;
      const matchesSearch =
        a.class_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        a.subject_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        a.subject_code.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesLevel && matchesSearch;
    });
  }, [assignments, selectedLevel, searchQuery]);

  const filteredClassSummaries = useMemo(() => {
    return classSummaries.filter((c) => {
      const matchesLevel = selectedLevel === 'all' || c.class_level === selectedLevel;
      const matchesSearch =
        c.class_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        `kelas ${c.class_name}`.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesLevel && matchesSearch;
    });
  }, [classSummaries, selectedLevel, searchQuery]);

  const levelCounts = {
    all: isPrivileged ? classSummaries.length : assignments.length,
    X: isPrivileged ? classSummaries.filter((c) => c.class_level === 'X').length : assignments.filter((a) => a.class_level === 'X').length,
    XI: isPrivileged ? classSummaries.filter((c) => c.class_level === 'XI').length : assignments.filter((a) => a.class_level === 'XI').length,
    XII: isPrivileged ? classSummaries.filter((c) => c.class_level === 'XII').length : assignments.filter((a) => a.class_level === 'XII').length,
  };

  const homeroomAssignment = useMemo(() => {
    return assignments.find(
      (a) => a.homeroom_teacher_id != null && Number(a.homeroom_teacher_id) === Number(currentUser.id)
    );
  }, [assignments, currentUser.id]);

  const canViewClassLegger = (classId: number, homeroomTeacherId?: number | null) => {
    if (['super_admin', 'admin', 'waka_kurikulum', 'kurikulum', 'kepsek'].includes(currentUser.role)) {
      return true;
    }
    if (currentUser.role === 'wali_kelas') {
      if (homeroomTeacherId && Number(homeroomTeacherId) === Number(currentUser.id)) {
        return true;
      }
      if (homeroomAssignment && Number(homeroomAssignment.class_id) === Number(classId)) {
        return true;
      }
    }
    return false;
  };

  const getRoleTitle = (role: string) => {
    switch (role) {
      case 'super_admin':
        return 'Super Administrator IT';
      case 'waka_kurikulum':
        return 'Wakil Kepala Sekolah Bidang Kurikulum';
      case 'kurikulum':
        return 'TU Admin';
      case 'kepsek':
        return 'Kepala Sekolah';
      case 'wali_kelas':
        return 'Wali Kelas';
      case 'admin':
        return 'Administrator IT';
      default:
        return 'Guru Mata Pelajaran';
    }
  };

  return (
    <div className="space-y-4">
      {/* 1. Header Banner */}
      <div className="bg-white border border-blue-200 rounded-xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-2xs">
        <div>
          <div className="flex items-center gap-2 text-xs text-blue-700 font-semibold">
            <span>SMA Kristen Immanuel Pontianak</span>
            <span className="text-slate-300">•</span>
            <span>Tahun Ajaran 2026/2027 Ganjil</span>
            <span className="text-slate-300">•</span>
            <span>Kurikulum Merdeka</span>
          </div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight mt-1">
            {isPrivileged
              ? 'Dashboard Monitoring Kurikulum & Rekap Kelas'
              : 'Daftar Kelas & Lembar Nilai'}
          </h2>
          <p className="text-xs text-slate-600 mt-0.5">
            {currentUser.name} • <span className="text-blue-800 font-semibold">{getRoleTitle(currentUser.role)}</span>
          </p>
        </div>

        {/* Quick Action Button */}
        <div className="flex items-center gap-2 shrink-0">
          {currentUser.role === 'wali_kelas' && homeroomAssignment && (
            <button
              type="button"
              onClick={() => onOpenLegger(homeroomAssignment.class_id)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-800 text-xs font-semibold rounded-lg border border-blue-200 transition-colors cursor-pointer"
            >
              <GraduationCap className="w-3.5 h-3.5 text-blue-700" />
              <span>Buka Legger ({homeroomAssignment.class_name})</span>
            </button>
          )}

          {isPrivileged && (
            <button
              type="button"
              onClick={onOpenSupervision}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer shadow-xs"
            >
              <BarChart2 className="w-3.5 h-3.5" />
              <span>Detail Supervisi Lengkap</span>
              <ArrowUpRight className="w-3 h-3 text-blue-200" />
            </button>
          )}
        </div>
      </div>

      {/* 2. Toolbar Filter & Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white border border-slate-200 rounded-xl p-2.5">
        <div className="flex items-center gap-1 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
          {(['all', 'X', 'XI', 'XII'] as const).map((lvl) => {
            const label = lvl === 'all' ? `Semua (${levelCounts.all} Kelas)` : `Kelas ${formatClassLevel(lvl)} (${levelCounts[lvl]})`;
            const isActive = selectedLevel === lvl;

            const activeClass =
              lvl === 'all'
                ? 'bg-slate-800 text-white shadow-xs'
                : lvl === 'X'
                ? 'bg-blue-600 text-white shadow-xs'
                : lvl === 'XI'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'bg-purple-600 text-white shadow-xs';

            const inactiveClass =
              lvl === 'all'
                ? 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                : lvl === 'X'
                ? 'text-blue-700 hover:bg-blue-50 hover:text-blue-900 border border-blue-200/60'
                : lvl === 'XI'
                ? 'text-emerald-700 hover:bg-emerald-50 hover:text-emerald-900 border border-emerald-200/60'
                : 'text-purple-700 hover:bg-purple-50 hover:text-purple-900 border border-purple-200/60';

            return (
              <button
                key={lvl}
                type="button"
                onClick={() => setSelectedLevel(lvl)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isActive ? activeClass : inactiveClass
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <div className="relative w-full sm:w-60">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder={isPrivileged ? "Cari nama kelas..." : "Cari kelas atau mapel..."}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-hidden focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          {!isPrivileged && (
            <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden p-0.5 bg-slate-50 shrink-0">
              <button
                type="button"
                onClick={() => setViewMode('table')}
                title="Tampilan Tabel"
                className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                  viewMode === 'table' ? 'bg-white shadow-2xs text-blue-700 font-bold' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <TableIcon className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                title="Tampilan Kartu"
                className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                  viewMode === 'grid' ? 'bg-white shadow-2xs text-blue-700 font-bold' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* 3. Main Views */}
      {isPrivileged && loading ? (
        <div className="bg-white rounded-xl border border-slate-200 p-12 flex flex-col items-center justify-center space-y-3 shadow-2xs">
          <div className="w-7 h-7 border-3 border-blue-600 border-t-transparent rounded-full animate-spin" />
          <div className="text-xs font-semibold text-slate-700">Memuat Rekap Kelas...</div>
          <div className="text-[11px] text-slate-400">Sinkronisasi data nilai dan progres seluruh rombel.</div>
        </div>
      ) : isPrivileged ? (
        <KurikulumDashboard
          levelStats={levelStats}
          subjectDistribution={subjectDistribution}
          overallCompletion={Math.min(100, Math.max(0, supervisionData?.kpis?.overall_completion || 0))}
          classSummaries={filteredClassSummaries}
          onSelectClassModal={setSelectedClassModal}
          onOpenLegger={onOpenLegger}
          canViewLegger={(c) => canViewClassLegger(c.class_id, c.homeroom_teacher_id)}
        />
      ) : (
        <TeacherDashboard
          assignments={filteredTeacherAssignments}
          viewMode={viewMode}
          onOpenGradebook={onOpenGradebook}
        />
      )}

      {/* 4. Drill-down Class Detail Modal */}
      <ClassDetailModal
        classSummary={selectedClassModal}
        onClose={() => setSelectedClassModal(null)}
        onOpenGradebook={onOpenGradebook}
        onOpenLegger={onOpenLegger}
        canViewLegger={selectedClassModal ? canViewClassLegger(selectedClassModal.class_id, selectedClassModal.homeroom_teacher_id) : false}
      />
    </div>
  );
};

export default DashboardView;
