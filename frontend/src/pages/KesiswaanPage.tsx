import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import {
  KesiswaanOverviewTab,
  AttendanceTab,
  ViolationsTab,
  BukuMerahTab,
} from '../features/kesiswaan';
import {
  fetchKesiswaanOverview,
  fetchKesiswaanClasses,
  type ClassOption,
} from '../services/kesiswaanService';
import type { KesiswaanOverviewData } from '../types/kesiswaan';
import {
  LayoutDashboard,
  CalendarCheck,
  ShieldAlert,
  BookOpen,
  Loader2,
  AlertCircle,
  RefreshCw,
  ArrowLeft,
} from 'lucide-react';

export const KesiswaanPage: React.FC = () => {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const role = currentUser?.role;
  const isSuperOrWaka = ['super_admin', 'admin', 'waka_kesiswaan'].includes(role || '');
  const isWaliKelas = role === 'wali_kelas';
  const isGuruPiket = role === 'guru_piket';

  // Role-based tabs
  const allowedTabs = useMemo(() => {
    const tabs: { id: string; label: string; icon: React.FC<{ className?: string }> }[] = [];
    if (isSuperOrWaka) {
      tabs.push({ id: 'overview', label: 'Ringkasan', icon: LayoutDashboard });
    }
    tabs.push({ id: 'attendance', label: 'Absensi', icon: CalendarCheck });
    if (isSuperOrWaka || isWaliKelas || isGuruPiket) {
      tabs.push({ id: 'violations', label: 'Poin Sikap', icon: ShieldAlert });
    }
    tabs.push({ id: 'rules', label: 'Tata Tertib', icon: BookOpen });
    return tabs;
  }, [isSuperOrWaka, isWaliKelas, isGuruPiket]);

  const defaultTabId = isSuperOrWaka ? 'overview' : 'attendance';
  const urlTab = searchParams.get('tab');
  const currentTab = allowedTabs.some((t) => t.id === urlTab) ? (urlTab as string) : defaultTabId;
  const targetClassParam = searchParams.get('class_id');

  const [classes, setClasses] = useState<ClassOption[]>([]);
  const [overviewData, setOverviewData] = useState<KesiswaanOverviewData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [selectedClassForAttendance, setSelectedClassForAttendance] = useState<number | undefined>(
    targetClassParam ? Number(targetClassParam) : undefined
  );

  // Strict boundary: Waka Kurikulum and TU Admin cannot access Kesiswaan
  if (['waka_kurikulum', 'kurikulum'].includes(role || '')) {
    return (
      <div className="p-6 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
        <div>
          <div className="font-bold text-sm">Akses Ditolak</div>
          <div className="text-xs mt-0.5">
            Fitur kesiswaan hanya dapat diakses oleh Waka Kesiswaan, Guru, Wali Kelas, dan Siswa.
          </div>
        </div>
      </div>
    );
  }

  const loadInitialData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const promises: [Promise<ClassOption[]>, Promise<KesiswaanOverviewData | null>] = [
        fetchKesiswaanClasses(),
        isSuperOrWaka ? fetchKesiswaanOverview() : Promise.resolve(null),
      ];
      const [clsList, overview] = await Promise.all(promises);
      setClasses(clsList);
      setOverviewData(overview);
      if (!selectedClassForAttendance && clsList.length > 0) {
        setSelectedClassForAttendance(clsList[0].id);
      }
    } catch (err: any) {
      console.error('Error loading kesiswaan initial data:', err);
      setError(err.message || 'Gagal memuat data kesiswaan');
    } finally {
      setLoading(false);
    }
  }, [selectedClassForAttendance, isSuperOrWaka]);

  useEffect(() => {
    loadInitialData();
  }, [loadInitialData]);

  const handleSelectTab = (tab: string) => {
    setSearchParams({ tab });
  };

  const handleOpenClassAttendance = (classId: number) => {
    setSelectedClassForAttendance(classId);
    setSearchParams({ tab: 'attendance', class_id: String(classId) });
  };

  const isInitialLoading = loading && (isSuperOrWaka ? !overviewData : classes.length === 0);

  if (isInitialLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-24 space-y-3">
        <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
        <div className="text-sm font-semibold text-slate-700">
          Memuat data kesiswaan...
        </div>
      </div>
    );
  }

  if (error && (isSuperOrWaka ? !overviewData : classes.length === 0)) {
    return (
      <div className="p-5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
        <div>
          <div className="font-bold text-sm">Gagal Mengakses Modul Kesiswaan</div>
          <div className="text-xs mt-0.5">{error}</div>
          <div className="flex items-center gap-2 mt-3">
            <button
              type="button"
              onClick={loadInitialData}
              className="px-3 py-1.5 bg-rose-600 text-white rounded-md text-xs font-semibold hover:bg-rose-700 transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Coba Lagi</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              className="px-3 py-1.5 bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 rounded-md text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Kembali</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* 1. Sub-nav Tabs */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-2 gap-2">
        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-0.5">
          {allowedTabs.map((t) => {
            const Icon = t.icon;
            const isActive = currentTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => handleSelectTab(t.id)}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-blue-900 text-white shadow-2xs'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={loadInitialData}
          className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
          title="Segarkan Data"
        >
          <RefreshCw className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* 2. Active Tab Content */}
      {currentTab === 'overview' && overviewData && (
        <KesiswaanOverviewTab
          data={overviewData}
          onOpenClassAttendance={handleOpenClassAttendance}
          onOpenViolationsTab={() => handleSelectTab('violations')}
        />
      )}

      {currentTab === 'attendance' && (
        <AttendanceTab
          classes={classes}
          initialClassId={selectedClassForAttendance}
        />
      )}

      {currentTab === 'violations' && (
        <ViolationsTab
          classes={classes}
          onOpenBukuMerah={() => handleSelectTab('rules')}
        />
      )}

      {currentTab === 'rules' && <BukuMerahTab />}
    </div>
  );
};

export default KesiswaanPage;
