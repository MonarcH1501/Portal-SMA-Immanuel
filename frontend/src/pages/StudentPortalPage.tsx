import React, { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { fetchStudentDashboard, type StudentDashboardData } from '../services/studentService';
import { ChangePasswordModal } from '../components/ChangePasswordModal';
import { RaporMiniCard } from '../components/RaporMiniCard';
import logoImg from '../assets/logo.png';
import {
  BookOpen,
  ShieldCheck,
  FileText,
  Printer,
  KeyRound,
  LogOut,
  RefreshCw,
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

export const StudentPortalPage: React.FC = () => {
  const { currentUser, logout } = useAuth();

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  const [data, setData] = useState<StudentDashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'akademik' | 'sikap' | 'rapor'>('akademik');
  const [changePasswordOpen, setChangePasswordOpen] = useState(false);
  const [expandedSubjectId, setExpandedSubjectId] = useState<number | null>(null);

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await fetchStudentDashboard();
      setData(res);
    } catch (err: any) {
      setError(err?.message || 'Gagal memuat data portal siswa.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const toggleSubjectExpand = (id: number) => {
    setExpandedSubjectId(expandedSubjectId === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans print:bg-white print:min-h-0">
      {/* 1. Header Bar */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30 print:hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 p-1 flex items-center justify-center shrink-0 shadow-2xs">
              <img src={logoImg} alt="Logo SKI" className="w-full h-full object-contain" />
            </div>
            <div className="leading-tight truncate">
              <h1 className="text-xs font-bold text-slate-900 truncate">Portal Siswa SKI</h1>
              <p className="text-[10px] text-slate-500 truncate">SMA Kristen Immanuel Pontianak</p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setChangePasswordOpen(true)}
              className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:text-blue-900 bg-slate-100 hover:bg-slate-200 rounded border border-slate-200 transition-colors cursor-pointer"
              title="Ganti Kata Sandi"
            >
              <KeyRound className="w-3.5 h-3.5 text-slate-500" />
              <span className="hidden sm:inline">Ganti Kata Sandi</span>
            </button>
            <button
              type="button"
              onClick={logout}
              className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-rose-700 hover:text-white bg-rose-50 hover:bg-rose-600 rounded border border-rose-200 transition-colors cursor-pointer"
              title="Keluar"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Keluar</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="max-w-5xl mx-auto p-4 sm:p-6 space-y-4 print:p-0 print:space-y-0">
        {loading && (
          <div className="p-12 text-center text-slate-500 text-xs flex flex-col items-center justify-center gap-2">
            <RefreshCw className="w-5 h-5 animate-spin text-blue-600" />
            <span>Memuat data akademik siswa...</span>
          </div>
        )}

        {error && (
          <div className="p-4 bg-rose-50 border border-rose-200 rounded-lg text-rose-800 text-xs flex items-center justify-between">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
              <span>{error}</span>
            </div>
            <button
              type="button"
              onClick={loadData}
              className="px-2.5 py-1 bg-rose-600 text-white font-semibold rounded text-xs hover:bg-rose-700 cursor-pointer"
            >
              Coba Lagi
            </button>
          </div>
        )}

        {data && (
          <>
            {/* 2. Student Identity Card */}
            <div className="bg-white border border-slate-200 rounded-lg p-4 shadow-2xs print:hidden">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="text-base font-bold text-slate-900">{data.student.name}</h2>
                    <span className="text-[11px] font-semibold bg-blue-100 text-blue-800 px-2 py-0.5 rounded border border-blue-200">
                      Kelas {data.student.class_name}
                    </span>
                  </div>
                  <div className="mt-1 flex items-center gap-4 text-xs text-slate-600 flex-wrap">
                    <span>NIS: <strong>{data.student.nis}</strong></span>
                    <span>NISN: <strong>{data.student.nisn || '-'}</strong></span>
                    {data.student.email && (
                      <span>Email: <strong className="text-blue-700">{data.student.email}</strong></span>
                    )}
                    <span>Wali Kelas: <strong>{data.student.homeroom_teacher || '-'}</strong></span>
                    <span>Tahun Ajaran: <strong>{data.student.academic_year}</strong></span>
                  </div>
                </div>

                <div className="flex sm:flex-col items-baseline sm:items-end justify-between sm:justify-center border-t sm:border-t-0 pt-2 sm:pt-0 border-slate-100">
                  <span className="text-[11px] text-slate-500 font-medium">Rata-rata Nilai</span>
                  <span className="text-xl font-extrabold text-blue-700">
                    {data.academic_summary.average_score ?? '-'}
                  </span>
                </div>
              </div>
            </div>

            {/* 3. Navigation Tabs */}
            <div className="flex items-center gap-1 border-b border-slate-200 bg-white px-2 rounded-t-lg print:hidden overflow-x-auto scrollbar-none">
              <button
                type="button"
                onClick={() => setActiveTab('akademik')}
                className={`flex items-center gap-1.5 py-2.5 px-3.5 text-xs font-semibold border-b-2 transition-colors cursor-pointer shrink-0 ${
                  activeTab === 'akademik'
                    ? 'border-blue-600 text-blue-700'
                    : 'border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Nilai Akademik</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('sikap')}
                className={`flex items-center gap-1.5 py-2.5 px-3.5 text-xs font-semibold border-b-2 transition-colors cursor-pointer shrink-0 ${
                  activeTab === 'sikap'
                    ? 'border-blue-600 text-blue-700'
                    : 'border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Sikap & Kehadiran</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('rapor')}
                className={`flex items-center gap-1.5 py-2.5 px-3.5 text-xs font-semibold border-b-2 transition-colors cursor-pointer shrink-0 ${
                  activeTab === 'rapor'
                    ? 'border-blue-600 text-blue-700'
                    : 'border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Rapor Mini (PTS)</span>
              </button>
            </div>

            {/* 4. Tab 1: Nilai Akademik */}
            {activeTab === 'akademik' && (
              <div className="space-y-4 print:hidden">
                {/* KPI Cards */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="bg-white border border-slate-200 rounded-lg p-3 shadow-2xs">
                    <span className="text-[11px] text-slate-500 font-medium block">Rata-rata Nilai</span>
                    <span className="text-lg font-bold text-slate-900">
                      {data.academic_summary.average_score ?? '-'}
                    </span>
                  </div>
                  <div className="bg-white border border-slate-200 rounded-lg p-3 shadow-2xs">
                    <span className="text-[11px] text-slate-500 font-medium block">Total Mata Pelajaran</span>
                    <span className="text-lg font-bold text-slate-900">
                      {data.academic_summary.total_subjects} Mapel
                    </span>
                  </div>
                  <div className="bg-white border border-slate-200 rounded-lg p-3 shadow-2xs">
                    <span className="text-[11px] text-slate-500 font-medium block">Tuntas KKTP</span>
                    <span className="text-lg font-bold text-emerald-700">
                      {data.academic_summary.passed_subjects} Mapel
                    </span>
                  </div>
                  <div className="bg-white border border-slate-200 rounded-lg p-3 shadow-2xs">
                    <span className="text-[11px] text-slate-500 font-medium block">Perlu Peningkatan</span>
                    <span className="text-lg font-bold text-amber-700">
                      {data.academic_summary.need_improvement_subjects} Mapel
                    </span>
                  </div>
                </div>

                {/* Table of Subjects */}
                <div className="bg-white border border-slate-200 rounded-lg shadow-2xs overflow-hidden">
                  <div className="px-4 py-3 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
                    <h3 className="text-xs font-bold text-slate-900">Daftar Nilai Pelajaran</h3>
                    <span className="text-[11px] text-slate-500">Klik baris untuk rincian TP</span>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="border-b border-slate-200 bg-slate-100/75 text-slate-700 font-semibold text-[11px]">
                          <th className="py-2.5 px-3 w-10 text-center">No</th>
                          <th className="py-2.5 px-3">Mata Pelajaran</th>
                          <th className="py-2.5 px-3 hidden md:table-cell">Guru Pengampu</th>
                          <th className="py-2.5 px-2.5 text-center w-14">KKTP</th>
                          <th className="py-2.5 px-2.5 text-center w-16">Nilai</th>
                          <th className="py-2.5 px-2 text-center w-14">Predikat</th>
                          <th className="py-2.5 px-3 hidden sm:table-cell">Capaian Belajar</th>
                          <th className="py-2.5 px-2 text-center w-10"></th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {data.subjects.map((sub, idx) => {
                          const isExpanded = expandedSubjectId === sub.assignment_id;
                          return (
                            <React.Fragment key={sub.assignment_id}>
                              <tr
                                onClick={() => toggleSubjectExpand(sub.assignment_id)}
                                className="hover:bg-blue-50/50 cursor-pointer transition-colors"
                              >
                                <td className="py-2.5 px-3 text-center text-slate-400 font-mono text-[11px]">
                                  {idx + 1}
                                </td>
                                <td className="py-2.5 px-3 font-semibold text-slate-900">
                                  <div>{sub.subject_name}</div>
                                  <div className="text-[10px] text-slate-500 md:hidden">{sub.teacher_name}</div>
                                </td>
                                <td className="py-2.5 px-3 text-slate-600 hidden md:table-cell">
                                  {sub.teacher_name}
                                </td>
                                <td className="py-2.5 px-2.5 text-center font-mono text-slate-600">
                                  {sub.kktp}
                                </td>
                                <td className="py-2.5 px-2.5 text-center font-bold">
                                  {sub.final_score !== null ? (
                                    <span
                                      className={
                                        sub.is_passed
                                          ? 'text-slate-900'
                                          : 'text-rose-700 font-extrabold'
                                      }
                                    >
                                      {sub.final_score}
                                    </span>
                                  ) : (
                                    <span className="text-slate-400 font-normal">-</span>
                                  )}
                                </td>
                                <td className="py-2.5 px-2 text-center">
                                  {sub.final_predicate ? (
                                    <span
                                      className={`inline-block px-1.5 py-0.2 rounded font-bold text-[10px] ${
                                        sub.final_predicate === 'A'
                                          ? 'bg-emerald-100 text-emerald-800'
                                          : sub.final_predicate === 'B'
                                          ? 'bg-blue-100 text-blue-800'
                                          : sub.final_predicate === 'C'
                                          ? 'bg-amber-100 text-amber-800'
                                          : 'bg-rose-100 text-rose-800'
                                      }`}
                                    >
                                      {sub.final_predicate}
                                    </span>
                                  ) : (
                                    <span className="text-slate-400">-</span>
                                  )}
                                </td>
                                <td className="py-2.5 px-3 text-[11px] text-slate-600 hidden sm:table-cell leading-snug">
                                  {sub.narrative || '-'}
                                </td>
                                <td className="py-2.5 px-2 text-center text-slate-400">
                                  {isExpanded ? (
                                    <ChevronUp className="w-4 h-4 mx-auto" />
                                  ) : (
                                    <ChevronDown className="w-4 h-4 mx-auto" />
                                  )}
                                </td>
                              </tr>

                              {/* Expanded TP scores row */}
                              {isExpanded && (
                                <tr className="bg-slate-50/80">
                                  <td colSpan={8} className="p-3 pl-10">
                                    <div className="space-y-2">
                                      <div className="text-[11px] font-bold text-slate-700">
                                        Rincian Nilai Capaian Kompetensi (TP)
                                      </div>
                                      {sub.tp_scores && sub.tp_scores.length > 0 ? (
                                        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                                          {sub.tp_scores.map((tp, tpIdx) => (
                                            <div
                                              key={tpIdx}
                                              className="bg-white border border-slate-200 rounded p-2 text-center shadow-2xs"
                                            >
                                              <span className="text-[10px] text-slate-500 font-semibold block truncate">
                                                {tp.code}: {tp.name}
                                              </span>
                                              <span className="text-sm font-bold text-slate-900">
                                                {tp.score !== null ? tp.score : '-'}
                                              </span>
                                              {tp.predicate && (
                                                <span className="text-[9px] ml-1 font-bold text-blue-700">
                                                  ({tp.predicate})
                                                </span>
                                              )}
                                            </div>
                                          ))}
                                        </div>
                                      ) : (
                                        <div className="text-xs text-slate-500 italic">
                                          Belum ada rincian TP untuk mata pelajaran ini.
                                        </div>
                                      )}
                                      {sub.narrative && (
                                        <div className="sm:hidden text-xs text-slate-700 mt-2 p-2 bg-white rounded border border-slate-200">
                                          <strong>Catatan Guru:</strong> {sub.narrative}
                                        </div>
                                      )}
                                    </div>
                                  </td>
                                </tr>
                              )}
                            </React.Fragment>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* 5. Tab 2: Sikap & Kehadiran */}
            {activeTab === 'sikap' && (
              <div className="space-y-4 print:hidden">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Attendance Summary */}
                  <div className="bg-white border border-slate-200 rounded-lg p-4 shadow-2xs space-y-3">
                    <h3 className="text-xs font-bold text-slate-900 border-b border-slate-100 pb-2">
                      Rekapitulasi Kehadiran
                    </h3>
                    <div className="grid grid-cols-3 gap-2 text-center">
                      <div className="p-2.5 bg-blue-50 border border-blue-100 rounded">
                        <span className="text-[11px] text-blue-800 font-medium block">Sakit</span>
                        <span className="text-base font-extrabold text-blue-900">
                          {data.conduct_and_attendance.attendance.sakit} Hari
                        </span>
                      </div>
                      <div className="p-2.5 bg-amber-50 border border-amber-100 rounded">
                        <span className="text-[11px] text-amber-800 font-medium block">Izin</span>
                        <span className="text-base font-extrabold text-amber-900">
                          {data.conduct_and_attendance.attendance.izin} Hari
                        </span>
                      </div>
                      <div className="p-2.5 bg-rose-50 border border-rose-100 rounded">
                        <span className="text-[11px] text-rose-800 font-medium block">Alpa</span>
                        <span className="text-base font-extrabold text-rose-900">
                          {data.conduct_and_attendance.attendance.alpa} Hari
                        </span>
                      </div>
                    </div>
                    <div className="text-xs text-slate-600 pt-1">
                      Total Hari Tidak Hadir:{' '}
                      <strong>{data.conduct_and_attendance.attendance.total_absent} hari</strong>
                    </div>
                  </div>

                  {/* Conduct Summary */}
                  <div className="bg-white border border-slate-200 rounded-lg p-4 shadow-2xs space-y-3">
                    <h3 className="text-xs font-bold text-slate-900 border-b border-slate-100 pb-2">
                      Catatan Sikap & Ketertiban
                    </h3>
                    <div className="flex items-center justify-between p-3 bg-slate-50 border border-slate-200 rounded">
                      <div>
                        <span className="text-[11px] text-slate-500 block">Predikat Sikap</span>
                        <span className="text-sm font-bold text-slate-900">
                          {data.conduct_and_attendance.conduct.predicate}
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="text-[11px] text-slate-500 block">Poin Pembinaan</span>
                        <span className="text-sm font-bold text-slate-900">
                          {data.conduct_and_attendance.conduct.total_points} Poin
                        </span>
                      </div>
                    </div>

                    {data.conduct_and_attendance.conduct.total_points === 0 ? (
                      <div className="p-3 bg-emerald-50 border border-emerald-200 rounded flex items-center gap-2 text-xs text-emerald-800 font-medium">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>Sikap Terpuji. Tidak ada catatan pelanggaran tata tertib.</span>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <span className="text-[11px] font-bold text-slate-700 block">
                          Daftar Catatan Kedisiplinan:
                        </span>
                        <div className="space-y-1.5 max-h-48 overflow-y-auto">
                          {data.conduct_and_attendance.conduct.violations.map((v) => (
                            <div
                              key={v.id}
                              className="p-2 border border-slate-200 rounded text-xs flex items-center justify-between bg-slate-50"
                            >
                              <div>
                                <div className="font-semibold text-slate-900">{v.violation_name}</div>
                                <div className="text-[10px] text-slate-500">{v.date}</div>
                              </div>
                              <span className="font-bold text-rose-700 text-xs">+{v.points} Poin</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* 6. Tab 3: Rapor Mini (PTS) */}
            {activeTab === 'rapor' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between bg-white p-3 border border-slate-200 rounded-lg shadow-2xs print:hidden">
                  <div className="text-xs text-slate-700">
                    <strong>Rapor Penilaian Tengah Semester (PTS)</strong> siap dicetak atau disimpan sebagai PDF.
                  </div>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-700 hover:bg-blue-800 text-white rounded text-xs font-semibold shadow-xs transition-colors cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>Cetak Rapor Mini</span>
                  </button>
                </div>

                {data.rapor_mini.student && data.rapor_mini.class ? (
                  <div className="bg-white border border-slate-200 rounded-lg p-4 sm:p-6 shadow-xs print:border-none print:shadow-none print:p-0">
                    <RaporMiniCard
                      classInfo={data.rapor_mini.class}
                      student={data.rapor_mini.student}
                    />
                  </div>
                ) : (
                  <div className="p-8 text-center text-slate-500 text-xs bg-white rounded-lg border border-slate-200 print:hidden">
                    Data Rapor Mini belum diterbitkan untuk kelas ini.
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </div>

      {/* Change Password Modal */}
      <ChangePasswordModal
        isOpen={changePasswordOpen}
        onClose={() => setChangePasswordOpen(false)}
      />
    </div>
  );
};

export default StudentPortalPage;
