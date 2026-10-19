import React, { useState, useEffect, useCallback } from 'react';
import type {
  AttendanceRosterData,
  AttendanceStatus,
  MonthlyRecapItem,
  StudentAttendanceItem,
} from '../../types/kesiswaan';
import {
  fetchAttendanceRoster,
  saveAttendanceBatch,
  recordLateArrival,
  fetchMonthlyRecap,
  type ClassOption,
} from '../../services/kesiswaanService';
import { useAuth } from '../../hooks/useAuth';
import {
  Calendar,
  Save,
  Sparkles,
  BarChart3,
  Loader2,
  Check,
  Clock,
  Lock,
  X,
} from 'lucide-react';

interface AttendanceTabProps {
  classes: ClassOption[];
  initialClassId?: number;
}

export const AttendanceTab: React.FC<AttendanceTabProps> = ({ classes, initialClassId }) => {
  const { currentUser } = useAuth();
  const role = currentUser?.role;

  const [selectedClassId, setSelectedClassId] = useState<number>(() => {
    return initialClassId || (classes.length > 0 ? classes[0].id : 1);
  });

  // Ensure selectedClassId stays in sync if user's available classes change
  useEffect(() => {
    if (classes.length > 0 && !classes.some((c) => c.id === selectedClassId)) {
      setSelectedClassId(classes[0].id);
    }
  }, [classes, selectedClassId]);

  const getTodayDateString = (): string => {
    const d = new Date();
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const [selectedDate, setSelectedDate] = useState<string>(() => getTodayDateString());

  const [viewMode, setViewMode] = useState<'daily' | 'monthly'>('daily');

  // Daily Mode State
  const [rosterData, setRosterData] = useState<AttendanceRosterData | null>(null);
  const [currentRoster, setCurrentRoster] = useState<StudentAttendanceItem[]>([]);
  const [loadingDaily, setLoadingDaily] = useState(false);
  const [savingDaily, setSavingDaily] = useState(false);
  const [saveSuccessMsg, setSaveSuccessMsg] = useState<string | null>(null);

  // Guru Piket / Late Recording Modal State
  const [isLateModalOpen, setIsLateModalOpen] = useState(false);
  const [lateStudentId, setLateStudentId] = useState<number | null>(null);
  const [lateType, setLateType] = useState<'TP' | 'TM'>('TP');
  const [lateMinutes, setLateMinutes] = useState<number>(15);
  const [lateNotes, setLateNotes] = useState<string>('');
  const [savingLate, setSavingLate] = useState(false);

  // Monthly Mode State
  const [selectedMonth, setSelectedMonth] = useState<number>(() => new Date().getMonth() + 1);
  const [selectedYear, setSelectedYear] = useState<number>(() => new Date().getFullYear());
  const [monthlyRecap, setMonthlyRecap] = useState<MonthlyRecapItem[]>([]);
  const [loadingMonthly, setLoadingMonthly] = useState(false);

  // Load Daily Attendance
  const loadDailyAttendance = useCallback(async (classId: number, date: string) => {
    setLoadingDaily(true);
    setSaveSuccessMsg(null);
    try {
      const res = await fetchAttendanceRoster(classId, date);
      setRosterData(res);
      setCurrentRoster(res.roster);
    } catch (err: any) {
      console.error('Error fetching attendance:', err);
    } finally {
      setLoadingDaily(false);
    }
  }, []);

  // Load Monthly Attendance
  const loadMonthlyRecap = useCallback(async (classId: number, month: number, year: number) => {
    setLoadingMonthly(true);
    try {
      const res = await fetchMonthlyRecap(classId, month, year);
      setMonthlyRecap(res.recap);
    } catch (err: any) {
      console.error('Error fetching monthly recap:', err);
    } finally {
      setLoadingMonthly(false);
    }
  }, []);

  useEffect(() => {
    if (viewMode === 'daily') {
      loadDailyAttendance(selectedClassId, selectedDate);
    } else {
      loadMonthlyRecap(selectedClassId, selectedMonth, selectedYear);
    }
  }, [selectedClassId, selectedDate, viewMode, selectedMonth, selectedYear, loadDailyAttendance, loadMonthlyRecap]);

  // Status Change in Daily Table
  const handleStatusChange = (studentId: number, status: AttendanceStatus) => {
    setCurrentRoster((prev) =>
      prev.map((item) => {
        if (item.student_id !== studentId) return item;
        return {
          ...item,
          status,
          late_minutes: status === 'T' ? (item.late_minutes || 10) : 0,
          late_type: status === 'T' ? (item.late_type || 'TP') : null,
        };
      })
    );
  };

  const handleNotesChange = (studentId: number, notes: string) => {
    setCurrentRoster((prev) =>
      prev.map((item) => (item.student_id === studentId ? { ...item, notes } : item))
    );
  };

  const handleLateChange = (studentId: number, minutes: number, type: 'TP' | 'TM') => {
    setCurrentRoster((prev) =>
      prev.map((item) => (item.student_id === studentId ? { ...item, late_minutes: minutes, late_type: type } : item))
    );
  };

  // Quick Action: Mark All as Present
  const handleMarkAllHadir = () => {
    setCurrentRoster((prev) =>
      prev.map((item) => ({
        ...item,
        status: 'H',
        late_minutes: 0,
        late_type: null,
      }))
    );
  };

  // Save Daily Batch
  const handleSaveBatch = async () => {
    if (!currentRoster.length) return;
    setSavingDaily(true);
    setSaveSuccessMsg(null);
    try {
      await saveAttendanceBatch({
        class_id: selectedClassId,
        date: selectedDate,
        roster: currentRoster.map((r) => ({
          student_id: r.student_id,
          status: r.status,
          late_minutes: r.late_minutes,
          late_type: r.late_type,
          notes: r.notes,
        })),
        trigger_auto_violation: true,
      });
      setSaveSuccessMsg('Data absensi kelas berhasil disimpan!');
      setTimeout(() => setSaveSuccessMsg(null), 4000);
    } catch (err: any) {
      alert('Gagal menyimpan absensi: ' + (err.message || 'Kesalahan server'));
    } finally {
      setSavingDaily(false);
    }
  };

  // Save Late Arrival (Guru Piket, Waka, Wali)
  const handleSaveLateArrival = async () => {
    if (!lateStudentId) return;
    setSavingLate(true);
    try {
      await recordLateArrival({
        student_id: lateStudentId,
        class_id: selectedClassId,
        date: selectedDate,
        late_minutes: lateMinutes,
        late_type: lateType,
        notes: lateNotes || undefined,
      });
      setIsLateModalOpen(false);
      setLateNotes('');
      setSaveSuccessMsg(`Keterlambatan (${lateType} - ${lateMinutes} mnt) berhasil dicatat ke absensi dan Buku Merah!`);
      setTimeout(() => setSaveSuccessMsg(null), 4000);
      loadDailyAttendance(selectedClassId, selectedDate);
    } catch (err: any) {
      alert('Gagal mencatat keterlambatan: ' + (err.message || 'Kesalahan server'));
    } finally {
      setSavingLate(false);
    }
  };

  // Role & Permission Checks
  const isAlreadySaved = Boolean(rosterData?.is_already_saved);
  const canEditOrInput = Boolean(rosterData?.can_edit || rosterData?.can_input);
  const isSekretaris = role === 'sekretaris';
  const isSekretarisLocked = isSekretaris && isAlreadySaved;
  const isGuruPiket = role === 'guru_piket';
  const isGuruMapel = role === 'guru';
  const canRecordLate = ['super_admin', 'admin', 'waka_kesiswaan', 'guru_piket', 'wali_kelas'].includes(role || '');
  const canBatchEdit = canEditOrInput && !isGuruPiket && !isGuruMapel && !isSekretarisLocked;

  // Calculate live counts in daily mode
  const liveCounts = {
    H: currentRoster.filter((r) => r.status === 'H').length,
    S: currentRoster.filter((r) => r.status === 'S').length,
    I: currentRoster.filter((r) => r.status === 'I').length,
    A: currentRoster.filter((r) => r.status === 'A').length,
    B: currentRoster.filter((r) => r.status === 'B').length,
    T: currentRoster.filter((r) => r.status === 'T').length,
  };

  const statusOptions: Array<{ key: AttendanceStatus; label: string; activeClass: string; badgeClass: string }> = [
    { key: 'H', label: 'H', activeClass: 'bg-emerald-600 text-white', badgeClass: 'text-emerald-700 bg-emerald-50 border-emerald-200' },
    { key: 'S', label: 'S', activeClass: 'bg-blue-600 text-white', badgeClass: 'text-blue-700 bg-blue-50 border-blue-200' },
    { key: 'I', label: 'I', activeClass: 'bg-amber-600 text-white', badgeClass: 'text-amber-700 bg-amber-50 border-amber-200' },
    { key: 'T', label: 'T', activeClass: 'bg-orange-600 text-white', badgeClass: 'text-orange-700 bg-orange-50 border-orange-200' },
    { key: 'A', label: 'A', activeClass: 'bg-rose-600 text-white', badgeClass: 'text-rose-700 bg-rose-50 border-rose-200' },
    { key: 'B', label: 'B', activeClass: 'bg-purple-600 text-white', badgeClass: 'text-purple-700 bg-purple-50 border-purple-200' },
  ];

  return (
    <div className="space-y-4">
      {/* 1. Control & Filter Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs flex flex-wrap items-center justify-between gap-3">
        {/* Left: Class & Date / Month Filter */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Class Select */}
          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
              Rombel Kelas
            </label>
            <select
              value={selectedClassId}
              onChange={(e) => setSelectedClassId(Number(e.target.value))}
              className="px-3 py-1.5 text-xs font-semibold bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500 cursor-pointer"
            >
              {classes.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.student_count} Siswa)
                </option>
              ))}
            </select>
          </div>

          {/* Mode-specific Filters */}
          {viewMode === 'daily' ? (
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                Tanggal Presensi
              </label>
              <div className="flex items-center gap-1.5">
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="px-2.5 py-1.5 text-xs font-semibold bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                />
                <button
                  type="button"
                  onClick={() => setSelectedDate(getTodayDateString())}
                  className="px-2 py-1.5 text-[11px] font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors cursor-pointer"
                  title="Pilih Hari Ini"
                >
                  Hari Ini
                </button>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                  Bulan
                </label>
                <select
                  value={selectedMonth}
                  onChange={(e) => setSelectedMonth(Number(e.target.value))}
                  className="px-2.5 py-1.5 text-xs font-semibold bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden cursor-pointer"
                >
                  {[
                    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
                    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
                  ].map((m, idx) => (
                    <option key={idx + 1} value={idx + 1}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                  Tahun
                </label>
                <select
                  value={selectedYear}
                  onChange={(e) => setSelectedYear(Number(e.target.value))}
                  className="px-2.5 py-1.5 text-xs font-semibold bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden cursor-pointer"
                >
                  {[2025, 2026, 2027].map((y) => (
                    <option key={y} value={y}>
                      {y}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}
        </div>

        {/* Right: View Mode Toggle */}
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg border border-slate-200">
          <button
            type="button"
            onClick={() => setViewMode('daily')}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
              viewMode === 'daily'
                ? 'bg-white text-blue-900 shadow-2xs font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Presensi Harian</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('monthly')}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
              viewMode === 'monthly'
                ? 'bg-white text-blue-900 shadow-2xs font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5" />
            <span>Rekap Bulanan</span>
          </button>
        </div>
      </div>

      {/* 2. Daily Mode View */}
      {viewMode === 'daily' && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden">
          {/* Action Header & Live Summary Counters */}
          <div className="p-3.5 border-b border-slate-200 bg-slate-50/50 flex flex-wrap items-center justify-between gap-3">
            {/* Live Count Pills */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-slate-700 mr-1">
                Total Siswa: {currentRoster.length}
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200">
                {liveCounts.H} Hadir
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-blue-800 border border-blue-200">
                {liveCounts.S} Sakit
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 border border-amber-200">
                {liveCounts.I} Izin
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-orange-100 text-orange-800 border border-orange-200">
                {liveCounts.T} Terlambat
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-100 text-rose-800 border border-rose-200">
                {liveCounts.A} Alpa
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-purple-100 text-purple-800 border border-purple-200">
                {liveCounts.B} Bolos
              </span>
            </div>

            {/* Quick Actions & Save Button */}
            <div className="flex items-center gap-2">
              {canRecordLate && (
                <button
                  type="button"
                  onClick={() => {
                    setLateStudentId(currentRoster.length > 0 ? currentRoster[0].student_id : null);
                    setIsLateModalOpen(true);
                  }}
                  className="px-3 py-1.5 text-xs font-bold rounded-lg bg-orange-600 hover:bg-orange-700 text-white shadow-xs transition-colors flex items-center gap-1.5 cursor-pointer"
                  title="Catat siswa terlambat masuk"
                >
                  <Clock className="w-3.5 h-3.5" />
                  <span>Catat Terlambat</span>
                </button>
              )}

              {canBatchEdit && (
                <button
                  type="button"
                  onClick={handleMarkAllHadir}
                  className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-600 hover:text-white border border-emerald-200 transition-colors flex items-center gap-1.5 cursor-pointer"
                  title="Set semua siswa berstatus Hadir"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Semua Hadir</span>
                </button>
              )}

              {canBatchEdit && (
                <button
                  type="button"
                  onClick={handleSaveBatch}
                  disabled={savingDaily}
                  className="px-4 py-1.5 text-xs font-bold rounded-lg bg-blue-600 hover:bg-blue-700 text-white shadow-xs transition-colors flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  {savingDaily ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Menyimpan...</span>
                    </>
                  ) : (
                    <>
                      <Save className="w-3.5 h-3.5" />
                      <span>Simpan Absensi</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </div>

          {/* Contextual Role Banner */}
          {isSekretarisLocked && (
            <div className="bg-amber-50 border-b border-amber-200 px-4 py-2 text-xs text-amber-900 flex items-center gap-2">
              <Lock className="w-3.5 h-3.5 text-amber-600 shrink-0" />
              <span>
                Absensi tanggal ini sudah tersimpan dan terkunci untuk akun Sekretaris.
              </span>
            </div>
          )}

          {/* Success Banner */}
          {saveSuccessMsg && (
            <div className="bg-emerald-50 border-b border-emerald-200 px-4 py-2 text-xs font-semibold text-emerald-800 flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-600" />
              <span>{saveSuccessMsg}</span>
            </div>
          )}

          {/* Table Roster */}
          {loadingDaily ? (
            <div className="py-20 text-center text-slate-500 text-xs">
              <Loader2 className="w-6 h-6 animate-spin mx-auto text-blue-600 mb-2" />
              Memuat data kehadiran kelas...
            </div>
          ) : currentRoster.length === 0 ? (
            <div className="py-16 text-center text-slate-400 text-xs">
              Tidak ada siswa aktif yang terdaftar di rombel kelas ini.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200">
                  <tr>
                    <th className="py-2.5 px-3 w-12 text-center">No</th>
                    <th className="py-2.5 px-3 w-24">NIS</th>
                    <th className="py-2.5 px-3">Nama Siswa</th>
                    <th className="py-2.5 px-3 w-12 text-center">L/P</th>
                    <th className="py-2.5 px-3 w-64 text-center">Status Kehadiran</th>
                    <th className="py-2.5 px-3 w-72">Keterangan / Terlambat</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {currentRoster.map((student, idx) => {
                    const isLate = student.status === 'T';
                    return (
                      <tr
                        key={student.student_id}
                        className={`hover:bg-slate-50/80 transition-colors ${
                          student.status === 'A'
                            ? 'bg-rose-50/20'
                            : student.status === 'T'
                            ? 'bg-orange-50/20'
                            : ''
                        }`}
                      >
                        <td className="py-2.5 px-3 text-center text-slate-500 font-mono">
                          {student.roll_number || idx + 1}
                        </td>
                        <td className="py-2.5 px-3 font-mono text-slate-600 text-[11px]">
                          {student.nis}
                        </td>
                        <td className="py-2.5 px-3 font-semibold text-slate-900">
                          {student.full_name}
                        </td>
                        <td className="py-2.5 px-3 text-center font-medium text-slate-500">
                          {student.gender || '-'}
                        </td>
                        <td className="py-2.5 px-3 text-center">
                          {/* 6 Quick Toggle Buttons */}
                          <div className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5 gap-0.5 shadow-2xs">
                            {statusOptions.map((opt) => {
                              const isActive = student.status === opt.key;
                              return (
                                <button
                                  key={opt.key}
                                  type="button"
                                  disabled={!canBatchEdit}
                                  onClick={() => handleStatusChange(student.student_id, opt.key)}
                                  className={`w-7 h-6 rounded-md font-bold text-xs transition-all ${
                                    !canBatchEdit ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'
                                  } ${
                                    isActive
                                      ? `${opt.activeClass} shadow-xs scale-105`
                                      : 'text-slate-600 hover:bg-slate-200/60'
                                  }`}
                                  title={`Status ${opt.label}`}
                                >
                                  {opt.label}
                                </button>
                              );
                            })}
                          </div>
                        </td>
                        <td className="py-2 px-3">
                          {isLate ? (
                            <div className="flex items-center gap-1.5">
                              <select
                                value={student.late_type || 'TP'}
                                disabled={!canBatchEdit}
                                onChange={(e) =>
                                  handleLateChange(student.student_id, student.late_minutes, e.target.value as any)
                                }
                                className="px-1.5 py-1 text-[11px] font-semibold bg-white border border-slate-200 rounded focus:outline-hidden cursor-pointer disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-500"
                              >
                                <option value="TP">TP (Pagi)</option>
                                <option value="TM">TM (Jam)</option>
                              </select>
                              <div className="flex items-center gap-1">
                                <input
                                  type="number"
                                  min={1}
                                  max={180}
                                  disabled={!canBatchEdit}
                                  value={student.late_minutes || 10}
                                  onChange={(e) =>
                                    handleLateChange(student.student_id, Number(e.target.value), student.late_type || 'TP')
                                  }
                                  className="w-14 px-1.5 py-1 text-[11px] font-mono font-bold bg-white border border-slate-200 rounded text-center disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-500"
                                />
                                <span className="text-[10px] text-slate-500">mnt</span>
                              </div>
                              <input
                                type="text"
                                placeholder="Alasan..."
                                disabled={!canBatchEdit}
                                value={student.notes || ''}
                                onChange={(e) => handleNotesChange(student.student_id, e.target.value)}
                                className="flex-1 px-2 py-1 text-[11px] bg-white border border-slate-200 rounded focus:outline-hidden disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-500"
                              />
                            </div>
                          ) : (
                            <input
                              type="text"
                              disabled={!canBatchEdit}
                              placeholder="Keterangan..."
                              value={student.notes || ''}
                              onChange={(e) => handleNotesChange(student.student_id, e.target.value)}
                              className="w-full px-2 py-1 text-[11px] bg-white border border-slate-200 rounded focus:outline-hidden placeholder:text-slate-300 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-500"
                            />
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* 3. Monthly Mode View */}
      {viewMode === 'monthly' && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden">
          <div className="p-3.5 border-b border-slate-200 flex items-center justify-between">
            <h3 className="font-bold text-xs text-slate-800">
              Rekap Kehadiran Bulan {selectedMonth} / {selectedYear}
            </h3>
            <div className="text-xs font-semibold text-slate-600">
              Total {monthlyRecap.length} Siswa
            </div>
          </div>

          {loadingMonthly ? (
            <div className="py-20 text-center text-slate-500 text-xs">
              <Loader2 className="w-6 h-6 animate-spin mx-auto text-blue-600 mb-2" />
              Menghitung rekap bulanan...
            </div>
          ) : monthlyRecap.length === 0 ? (
            <div className="py-16 text-center text-slate-400 text-xs">
              Belum ada data presensi pada periode bulan ini.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200">
                  <tr>
                    <th className="py-2.5 px-3 w-12 text-center">No</th>
                    <th className="py-2.5 px-3 w-24">NIS</th>
                    <th className="py-2.5 px-3">Nama Siswa</th>
                    <th className="py-2.5 px-3 text-center">Hadir (H)</th>
                    <th className="py-2.5 px-3 text-center">Sakit (S)</th>
                    <th className="py-2.5 px-3 text-center">Izin (I)</th>
                    <th className="py-2.5 px-3 text-center">Telat (T)</th>
                    <th className="py-2.5 px-3 text-center">Alpa (A)</th>
                    <th className="py-2.5 px-3 text-center">Bolos (B)</th>
                    <th className="py-2.5 px-3 text-center">Total Hari</th>
                    <th className="py-2.5 px-3 w-32 text-center">% Kehadiran</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {monthlyRecap.map((st, idx) => (
                    <tr key={st.student_id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-2.5 px-3 text-center text-slate-500 font-mono">
                        {st.roll_number || idx + 1}
                      </td>
                      <td className="py-2.5 px-3 font-mono text-slate-600 text-[11px]">
                        {st.nis}
                      </td>
                      <td className="py-2.5 px-3 font-semibold text-slate-900">
                        {st.full_name}
                      </td>
                      <td className="py-2.5 px-3 text-center font-bold text-emerald-700">
                        {st.hadir}
                      </td>
                      <td className="py-2.5 px-3 text-center text-blue-700">
                        {st.sakit}
                      </td>
                      <td className="py-2.5 px-3 text-center text-amber-700">
                        {st.izin}
                      </td>
                      <td className="py-2.5 px-3 text-center text-orange-700">
                        {st.terlambat}
                      </td>
                      <td className="py-2.5 px-3 text-center font-bold text-rose-700">
                        {st.alpa}
                      </td>
                      <td className="py-2.5 px-3 text-center text-purple-700">
                        {st.bolos}
                      </td>
                      <td className="py-2.5 px-3 text-center font-semibold text-slate-600">
                        {st.total_days}
                      </td>
                      <td className="py-2.5 px-3 text-center">
                        <div className="flex items-center gap-1.5 justify-center">
                          <div className="w-16 bg-slate-100 rounded-full h-2 overflow-hidden border border-slate-200">
                            <div
                              className={`h-full rounded-full ${
                                st.attendance_rate >= 90
                                  ? 'bg-emerald-500'
                                  : st.attendance_rate >= 75
                                  ? 'bg-amber-500'
                                  : 'bg-rose-500'
                              }`}
                              style={{ width: `${Math.min(100, st.attendance_rate)}%` }}
                            />
                          </div>
                          <span className="font-bold text-slate-800 text-[11px]">
                            {st.attendance_rate}%
                          </span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* 4. Modal: Catat Terlambat Siswa (Piket / Waka / Wali) */}
      {isLateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl border border-slate-200 overflow-hidden flex flex-col">
            <div className="p-4 bg-orange-600 text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-white" />
                <div>
                  <h3 className="font-bold text-sm">Catat Keterlambatan Siswa</h3>
                  <p className="text-[10px] text-orange-100">Guru Piket & Tata Tertib Siswa</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsLateModalOpen(false)}
                className="p-1 hover:bg-orange-700 rounded-lg transition-colors cursor-pointer"
              >
                <X className="w-4 h-4 text-white" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Nama Siswa <span className="text-rose-500">*</span>
                </label>
                <select
                  value={lateStudentId || ''}
                  onChange={(e) => setLateStudentId(Number(e.target.value))}
                  className="w-full px-3 py-2 text-xs font-semibold bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-orange-500 cursor-pointer"
                >
                  {currentRoster.map((st) => (
                    <option key={st.student_id} value={st.student_id}>
                      {st.roll_number ? `${st.roll_number}. ` : ''}{st.full_name} ({st.nis})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Jenis Keterlambatan <span className="text-rose-500">*</span>
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setLateType('TP')}
                    className={`p-2.5 rounded-lg border text-left cursor-pointer transition-all ${
                      lateType === 'TP'
                        ? 'border-orange-500 bg-orange-50/70 ring-2 ring-orange-400'
                        : 'border-slate-200 bg-slate-50 hover:bg-slate-100'
                    }`}
                  >
                    <div className="font-bold text-xs text-slate-800">TP (Pagi)</div>
                    <div className="text-[10px] text-slate-500 mt-0.5">
                      Terlambat masuk sekolah di jam pagi
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setLateType('TM')}
                    className={`p-2.5 rounded-lg border text-left cursor-pointer transition-all ${
                      lateType === 'TM'
                        ? 'border-orange-500 bg-orange-50/70 ring-2 ring-orange-400'
                        : 'border-slate-200 bg-slate-50 hover:bg-slate-100'
                    }`}
                  >
                    <div className="font-bold text-xs text-slate-800">TM (Jam Masuk)</div>
                    <div className="text-[10px] text-slate-500 mt-0.5">
                      Terlambat masuk kelas setelah istirahat
                    </div>
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Durasi Terlambat (Menit) <span className="text-rose-500">*</span>
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min={1}
                    max={180}
                    value={lateMinutes}
                    onChange={(e) => setLateMinutes(Number(e.target.value))}
                    className="w-24 px-3 py-2 text-xs font-mono font-bold bg-slate-50 border border-slate-200 rounded-lg text-center focus:outline-hidden focus:ring-2 focus:ring-orange-500"
                  />
                  <span className="text-xs text-slate-600">menit</span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Alasan / Catatan
                </label>
                <input
                  type="text"
                  placeholder="Contoh: Ban motor bocor, terjebak macet..."
                  value={lateNotes}
                  onChange={(e) => setLateNotes(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-orange-500"
                />
              </div>

              <div className="text-[11px] text-slate-500">
                Keterlambatan otomatis memperbarui presensi dan mencatat poin pelanggaran (-5).
              </div>
            </div>

            <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setIsLateModalOpen(false)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-800 rounded-lg hover:bg-slate-200 transition-colors cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleSaveLateArrival}
                disabled={savingLate || !lateStudentId}
                className="px-4 py-2 text-xs font-bold text-white bg-orange-600 hover:bg-orange-700 rounded-lg shadow-xs transition-colors flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                {savingLate ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Mencatat...</span>
                  </>
                ) : (
                  <>
                    <Save className="w-3.5 h-3.5" />
                    <span>Simpan Keterlambatan</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
