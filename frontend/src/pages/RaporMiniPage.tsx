import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import type { RaporMiniData } from '../types/gradebook';
import {
  fetchRaporMiniData,
  saveAttendance,
  getRaporDocxDownloadUrl,
  syncRekapDafnil,
} from '../services/raporMiniService';
import { fetchSetupData } from '../services/academicService';
import { useAuth } from '../hooks/useAuth';
import { RaporMiniCard } from '../components/RaporMiniCard';
import { AttendanceModal } from '../components/AttendanceModal';
import {
  Printer,
  Download,
  CalendarCheck,
  RotateCw,
  RefreshCw,
  GraduationCap,
  ChevronLeft,
  ChevronRight,
  FileText,
  AlertCircle,
  CheckCircle,
  ArrowLeft,
  Calendar,
} from 'lucide-react';

export const RaporMiniPage: React.FC = () => {
  const { classId } = useParams<{ classId?: string }>();
  const navigate = useNavigate();
  const { currentUser } = useAuth();

  const [classesList, setClassesList] = useState<Array<{ id: number; name: string; academic_year?: string }>>([]);
  const [selectedYear, setSelectedYear] = useState<string>('2026/2027');
  const [raporData, setRaporData] = useState<RaporMiniData | null>(null);
  const [selectedStudentId, setSelectedStudentId] = useState<number | 'all'>('all');
  const [currentStudentIndex, setCurrentStudentIndex] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isAttendanceModalOpen, setIsAttendanceModalOpen] = useState<boolean>(false);
  const [syncing, setSyncing] = useState<boolean>(false);
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // 1. Load classes list
  useEffect(() => {
    fetchSetupData()
      .then((res) => {
        if (res?.classes) {
          let filteredClasses = res.classes;
          if (currentUser && currentUser.role === 'wali_kelas') {
            filteredClasses = res.classes.filter(
              (c) => c.homeroom_teacher_id != null && Number(c.homeroom_teacher_id) === Number(currentUser.id)
            );
          }
          const mapped = filteredClasses.map((c) => ({
            id: c.id,
            name: c.name,
            academic_year: c.academic_year || '2026/2027',
          }));
          setClassesList(mapped);
        }
      })
      .catch((err) => {
        console.error('Gagal memuat daftar kelas:', err);
      });
  }, [currentUser]);

  // Derive available academic years
  const availableYears = React.useMemo(() => {
    const map = new Map<string, { code: string; is_active: boolean }>();
    classesList.forEach((c) => {
      const yr = c.academic_year || '2026/2027';
      if (!map.has(yr)) {
        map.set(yr, {
          code: yr,
          is_active: yr === '2026/2027',
        });
      }
    });
    if (!map.has('2026/2027')) {
      map.set('2026/2027', { code: '2026/2027', is_active: true });
    }
    return Array.from(map.values()).sort((a, b) => b.code.localeCompare(a.code));
  }, [classesList]);

  // Sync selectedYear from classId or loaded data
  useEffect(() => {
    if (classId && classesList.length > 0) {
      const found = classesList.find((c) => c.id === parseInt(classId, 10));
      if (found?.academic_year) {
        setSelectedYear(found.academic_year);
      }
    }
  }, [classId, classesList]);

  useEffect(() => {
    if (raporData?.class?.academic_year) {
      setSelectedYear(raporData.class.academic_year);
    }
    if (raporData?.class) {
      document.title = `Rapor Mini - Kelas ${raporData.class.name} (${raporData.class.academic_year})`;
    }
    return () => {
      document.title = 'Portal SKI - SMA Kristen Immanuel';
    };
  }, [raporData]);

  // Filter classes by selected academic year
  const classesInSelectedYear = React.useMemo(() => {
    return classesList.filter((c) => (c.academic_year || '2026/2027') === selectedYear);
  }, [classesList, selectedYear]);

  // Handle Academic Year Change
  const handleYearChange = (newYear: string) => {
    setSelectedYear(newYear);
    const inYear = classesList.filter((c) => (c.academic_year || '2026/2027') === newYear);
    if (inYear.length > 0) {
      const currentClassName = raporData?.class.name;
      const match = inYear.find((c) => c.name === currentClassName);
      const target = match || inYear[0];
      navigate(`/rapor-mini/${target.id}`);
    }
  };

  // 2. Load Rapor Mini Data
  const loadData = useCallback(async (targetClassId: number) => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchRaporMiniData(targetClassId);
      setRaporData(data);
      if (data.students.length > 0 && selectedStudentId !== 'all') {
        const exists = data.students.some((s) => s.student_id === selectedStudentId);
        if (!exists) setSelectedStudentId('all');
      }
    } catch (err: any) {
      setError(err.message || 'Gagal memuat data Rapor Mini');
    } finally {
      setLoading(false);
    }
  }, [selectedStudentId]);

  useEffect(() => {
    if (classesList.length === 0) return;

    let targetId: number | null = null;
    if (classId) {
      const parsed = parseInt(classId, 10);
      const isAllowed = currentUser?.role !== 'wali_kelas' || classesList.some((c) => c.id === parsed);
      targetId = isAllowed ? parsed : classesList[0]?.id;
      if (!isAllowed && classesList[0]?.id) {
        navigate(`/rapor-mini/${classesList[0].id}`, { replace: true });
      }
    } else {
      targetId = classesList[0]?.id;
    }

    if (targetId) {
      loadData(targetId);
    }
  }, [classId, classesList, loadData, currentUser, navigate]);

  // Handle Attendance Save
  const handleSaveAttendance = async (updated: any[]) => {
    if (!raporData) return;
    await saveAttendance(raporData.class.id, updated);
    await loadData(raporData.class.id);
  };

  // Handle Sync Rekap
  const handleSyncRekap = async () => {
    if (!raporData) return;
    try {
      setSyncing(true);
      setNotification(null);
      const res = await syncRekapDafnil(raporData.class.id);
      setNotification({ type: 'success', text: res.message || 'Data Rekap berhasil disinkronkan!' });
      await loadData(raporData.class.id);
    } catch (err: any) {
      setNotification({ type: 'error', text: err.message || 'Gagal sinkronisasi data rekap' });
    } finally {
      setSyncing(false);
    }
  };

  // Handle Print
  const handlePrint = () => {
    window.print();
  };

  // Handle Download DOCX
  const handleDownloadDocx = () => {
    if (!raporData) return;
    const studentIdParam = selectedStudentId === 'all' ? undefined : (selectedStudentId as number);
    const url = getRaporDocxDownloadUrl(raporData.class.id, studentIdParam);
    window.open(url, '_blank');
  };

  if (loading && !raporData) {
    return (
      <div className="flex flex-col items-center justify-center py-20 space-y-3">
        <RefreshCw className="w-8 h-8 text-blue-600 animate-spin" />
        <div className="text-sm font-semibold text-slate-700">
          Memuat rapor mini...
        </div>
      </div>
    );
  }

  if (error && !raporData) {
    return (
      <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 flex items-start space-x-3">
        <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
        <div>
          <div className="font-bold text-sm">Gagal Memuat Rapor Mini</div>
          <div className="text-xs mt-0.5">{error}</div>
          <div className="flex items-center gap-2 mt-3">
            <button
              type="button"
              onClick={() => loadData(classId ? parseInt(classId, 10) : 17)}
              className="px-3 py-1.5 bg-rose-600 text-white rounded-md text-xs font-semibold hover:bg-rose-700 transition-colors cursor-pointer"
            >
              Coba Lagi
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

  if (!raporData) return null;

  const currentClassId = raporData.class.id;
  const students = raporData.students;

  // Active student for single view
  const currentStudent = selectedStudentId === 'all'
    ? students[currentStudentIndex] || students[0]
    : students.find((s) => s.student_id === selectedStudentId) || students[0];

  return (
    <div className="space-y-6">
      {/* 1. Top Controls Bar (Hidden during printing) */}
      <div className="print:hidden space-y-4">
        {/* Banner Notification */}
        {notification && (
          <div
            className={`p-3 rounded-xl flex items-center justify-between text-xs font-semibold ${
              notification.type === 'success'
                ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                : 'bg-rose-50 text-rose-800 border border-rose-200'
            }`}
          >
            <div className="flex items-center gap-2">
              {notification.type === 'success' ? (
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
              )}
              <span>{notification.text}</span>
            </div>
            <button
              onClick={() => setNotification(null)}
              className="text-xs underline cursor-pointer"
            >
              Tutup
            </button>
          </div>
        )}

        {/* Main Toolbar */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold text-base shadow-xs shrink-0">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-900 tracking-tight">
                Rapor Mini Tengah Semester
              </h1>
              <p className="text-xs text-slate-500 mt-0.5">
                Wali Kelas: <strong className="text-slate-800 font-semibold">{raporData.class.homeroom_teacher || 'Belum Ditentukan'}</strong>
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setIsAttendanceModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl transition-colors cursor-pointer"
              title="Input Kehadiran"
            >
              <CalendarCheck className="w-4 h-4 text-slate-600" />
              <span>Input Kehadiran</span>
            </button>

            <button
              type="button"
              onClick={handleSyncRekap}
              disabled={syncing}
              className="inline-flex items-center gap-1.5 px-3 py-2 bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 text-xs font-semibold rounded-xl transition-colors cursor-pointer disabled:opacity-50"
              title="Sinkron Rekap"
            >
              <RotateCw className={`w-4 h-4 text-blue-600 ${syncing ? 'animate-spin' : ''}`} />
              <span>{syncing ? 'Sinkron...' : 'Sinkron Rekap'}</span>
            </button>

            <button
              type="button"
              onClick={() => navigate(`/leger/${currentClassId}`)}
              className="inline-flex items-center gap-1.5 px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl transition-colors cursor-pointer"
              title="Buka Legger"
            >
              <GraduationCap className="w-4 h-4 text-slate-600" />
              <span>Buku Leger</span>
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl transition-colors cursor-pointer shadow-xs"
              title="Cetak Rapor"
            >
              <Printer className="w-4 h-4" />
              <span>Cetak / PDF</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadDocx}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition-colors cursor-pointer shadow-xs"
              title="Unduh Word"
            >
              <Download className="w-4 h-4" />
              <span>Unduh DOCX</span>
            </button>
          </div>
        </div>

        {/* Filter & View Mode Controls */}
        <div className="bg-white rounded-xl border border-slate-200 p-3 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-3">
            {/* 1. Dropdown Tahun Ajaran */}
            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-slate-500 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                <span>T.A.:</span>
              </span>
              <select
                value={selectedYear}
                onChange={(e) => handleYearChange(e.target.value)}
                className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold text-slate-800 focus:outline-hidden focus:border-blue-500 cursor-pointer"
              >
                {availableYears.map((yr) => (
                  <option key={yr.code} value={yr.code}>
                    {yr.code} {yr.code === '2026/2027' ? '(Aktif)' : '(Arsip)'}
                  </option>
                ))}
              </select>
            </div>

            {/* 2. Dropdown Kelas (Hanya kelas di Tahun Ajaran terpilih) */}
            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-slate-500 flex items-center gap-1">
                <GraduationCap className="w-3.5 h-3.5 text-slate-400" />
                <span>Kelas:</span>
              </span>
              <select
                value={currentClassId}
                onChange={(e) => navigate(`/rapor-mini/${e.target.value}`)}
                className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold text-slate-800 focus:outline-hidden focus:border-blue-500 cursor-pointer min-w-[160px]"
              >
                {classesInSelectedYear.map((c) => (
                  <option key={c.id} value={c.id}>
                    Kelas {c.name} {c.name === 'X E' && c.academic_year === '2026/2027' ? '(Agitha Barbara dkk)' : (c.name === 'Sample Class' || c.name === 'X E') && c.academic_year === '2025/2026' ? '(Adelia Noptarika dkk - Rekap Asli)' : c.name === 'XI I' ? '(Adelia Noptarika dkk)' : ''}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Student Select Dropdown */}
          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-600">Tampilan Siswa:</span>
            <select
              value={selectedStudentId}
              onChange={(e) => {
                const val = e.target.value;
                if (val === 'all') {
                  setSelectedStudentId('all');
                } else {
                  setSelectedStudentId(parseInt(val, 10));
                }
              }}
              className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold text-slate-800 focus:outline-hidden focus:border-blue-500 cursor-pointer min-w-[200px]"
            >
              <option value="all">Semua Siswa</option>
              {students.map((st, i) => (
                <option key={st.student_id} value={st.student_id}>
                  {st.roll_number || i + 1}. {st.full_name} ({st.nis})
                </option>
              ))}
            </select>

            {/* Previous/Next Navigator if in 'all' mode */}
            {selectedStudentId === 'all' && (
              <div className="flex items-center gap-1 border-l border-slate-200 pl-2">
                <button
                  type="button"
                  disabled={currentStudentIndex <= 0}
                  onClick={() => setCurrentStudentIndex((prev) => Math.max(0, prev - 1))}
                  className="p-1 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded disabled:opacity-30 cursor-pointer"
                  title="Siswa Sebelumnya"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-[11px] font-mono font-bold text-slate-700 px-1">
                  {currentStudentIndex + 1} / {students.length}
                </span>
                <button
                  type="button"
                  disabled={currentStudentIndex >= students.length - 1}
                  onClick={() => setCurrentStudentIndex((prev) => Math.min(students.length - 1, prev + 1))}
                  className="p-1 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded disabled:opacity-30 cursor-pointer"
                  title="Siswa Berikutnya"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 2. Paper Layout Container */}
      {selectedStudentId === 'all' ? (
        <div className="space-y-8 print:space-y-0">
          {/* On screen, if 'all' is selected, we can show the current selected student card with quick navigation, or show all for printing */}
          <div className="print:hidden">
            {currentStudent && (
              <RaporMiniCard classInfo={raporData.class} student={currentStudent} />
            )}
            <div className="text-center mt-4 text-xs text-slate-500">
              Menampilkan siswa ke-{currentStudentIndex + 1} dari {students.length}
            </div>
          </div>

          {/* Hidden on screen, shown when PRINTING */}
          <div className="hidden print:block">
            {students.map((st) => (
              <RaporMiniCard key={st.student_id} classInfo={raporData.class} student={st} />
            ))}
          </div>
        </div>
      ) : (
        currentStudent && (
          <RaporMiniCard classInfo={raporData.class} student={currentStudent} />
        )
      )}

      {/* 3. Attendance Modal */}
      {isAttendanceModalOpen && (
        <AttendanceModal
          isOpen={isAttendanceModalOpen}
          onClose={() => setIsAttendanceModalOpen(false)}
          classNameTitle={raporData.class.name}
          students={students}
          onSave={handleSaveAttendance}
        />
      )}
    </div>
  );
};

export default RaporMiniPage;
