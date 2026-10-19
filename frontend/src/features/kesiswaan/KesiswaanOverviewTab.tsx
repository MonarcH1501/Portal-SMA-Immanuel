import React from 'react';
import type { KesiswaanOverviewData } from '../../types/kesiswaan';
import {
  Users,
  CheckCircle2,
  AlertTriangle,
  Clock,
  TrendingUp,
  UserX,
  HeartPulse,
} from 'lucide-react';

interface KesiswaanOverviewTabProps {
  data: KesiswaanOverviewData;
  onOpenClassAttendance: (classId: number) => void;
  onOpenViolationsTab: () => void;
}

export const KesiswaanOverviewTab: React.FC<KesiswaanOverviewTabProps> = ({
  data,
  onOpenClassAttendance,
  onOpenViolationsTab,
}) => {
  const { stats, classes, top_violations, date, academic_year } = data;

  const getPointsBadge = (points: number) => {
    if (points >= 50) {
      return { bg: 'bg-rose-100 text-rose-800 border-rose-300', text: 'Panggilan Ortu & SP' };
    }
    if (points >= 30) {
      return { bg: 'bg-amber-100 text-amber-800 border-amber-300', text: 'Konseling Guru BK' };
    }
    if (points >= 15) {
      return { bg: 'bg-blue-100 text-blue-800 border-blue-300', text: 'Peringatan Wali Kelas' };
    }
    return { bg: 'bg-slate-100 text-slate-700 border-slate-200', text: 'Pembinaan Ringan' };
  };

  return (
    <div className="space-y-4">
      {/* 1. Header Banner */}
      <div className="bg-slate-900 text-white rounded-xl p-4 border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-white">
            Ringkasan Presensi & Ketertiban
          </h2>
          <p className="text-xs text-blue-200 mt-0.5">
            T.A. {academic_year} - {date}
          </p>
        </div>

        <div className="flex items-center gap-3 bg-white/10 backdrop-blur-xs px-3.5 py-2 rounded-lg border border-white/15">
          <TrendingUp className="w-6 h-6 text-emerald-400 shrink-0" />
          <div>
            <div className="text-[11px] text-blue-200 font-medium">Kehadiran Hari Ini</div>
            <div className="text-xl font-black text-white">{stats.attendance_rate}%</div>
          </div>
        </div>
      </div>

      {/* 2. Key Metrics Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between text-slate-500 mb-1">
            <span className="text-[11px] font-semibold">Total Siswa</span>
            <Users className="w-4 h-4 text-slate-400" />
          </div>
          <div className="text-xl font-bold text-slate-900">{stats.total_students}</div>
        </div>

        <div className="bg-white p-3 rounded-xl border border-emerald-200 bg-emerald-50/20 shadow-2xs">
          <div className="flex items-center justify-between text-emerald-700 mb-1">
            <span className="text-[11px] font-semibold">Hadir</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-xl font-bold text-emerald-700">{stats.hadir}</div>
        </div>

        <div className="bg-white p-3 rounded-xl border border-blue-200 bg-blue-50/20 shadow-2xs">
          <div className="flex items-center justify-between text-blue-700 mb-1">
            <span className="text-[11px] font-semibold">Sakit & Izin</span>
            <HeartPulse className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-xl font-bold text-blue-700">{stats.sakit + stats.izin}</div>
        </div>

        <div className="bg-white p-3 rounded-xl border border-amber-200 bg-amber-50/20 shadow-2xs">
          <div className="flex items-center justify-between text-amber-700 mb-1">
            <span className="text-[11px] font-semibold">Terlambat</span>
            <Clock className="w-4 h-4 text-amber-600" />
          </div>
          <div className="text-xl font-bold text-amber-700">{stats.terlambat}</div>
        </div>

        <div className="bg-white p-3 rounded-xl border border-rose-200 bg-rose-50/20 shadow-2xs">
          <div className="flex items-center justify-between text-rose-700 mb-1">
            <span className="text-[11px] font-semibold">Alpa / Bolos</span>
            <UserX className="w-4 h-4 text-rose-600" />
          </div>
          <div className="text-xl font-bold text-rose-700">{stats.alpa + stats.bolos}</div>
        </div>

        <div className="bg-white p-3 rounded-xl border border-purple-200 bg-purple-50/20 shadow-2xs">
          <div className="flex items-center justify-between text-purple-700 mb-1">
            <span className="text-[11px] font-semibold">Pelanggaran Bulan Ini</span>
            <AlertTriangle className="w-4 h-4 text-purple-600" />
          </div>
          <div className="text-xl font-bold text-purple-700">{stats.violations_this_month}</div>
        </div>
      </div>

      {/* 3. Main Split View: Class Attendance Status & High-Point Students */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Left: Class Attendance Tracker (2 Columns) */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden">
          <div className="p-3.5 border-b border-slate-200 flex items-center justify-between">
            <h3 className="font-bold text-xs text-slate-800">Kehadiran Rombel Hari Ini</h3>
            <span className="text-xs font-semibold text-slate-500">
              {classes.length} Kelas
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
                <tr>
                  <th className="py-2.5 px-3">Kelas</th>
                  <th className="py-2.5 px-3">Wali Kelas</th>
                  <th className="py-2.5 px-3 text-center">Jml Siswa</th>
                  <th className="py-2.5 px-3 text-center">Status</th>
                  <th className="py-2.5 px-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {classes.map((cls) => {
                  const isRecorded = cls.recorded_today > 0;
                  return (
                    <tr key={cls.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-2 px-3 font-bold text-slate-900">
                        {cls.name}
                        <span className="ml-1 text-[10px] font-normal text-slate-400">({cls.level})</span>
                      </td>
                      <td className="py-2 px-3 text-slate-700 truncate max-w-[160px]">
                        {cls.homeroom_teacher_name || <span className="text-slate-400">-</span>}
                      </td>
                      <td className="py-2 px-3 text-center font-medium text-slate-600">
                        {cls.total_students}
                      </td>
                      <td className="py-2 px-3 text-center">
                        {isRecorded ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200">
                            <CheckCircle2 className="w-3 h-3" />
                            Lengkap ({cls.recorded_today})
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-100 text-amber-800 border border-amber-200">
                            <Clock className="w-3 h-3" />
                            Belum Diisi
                          </span>
                        )}
                      </td>
                      <td className="py-2 px-3 text-right">
                        <button
                          type="button"
                          onClick={() => onOpenClassAttendance(cls.id)}
                          className="px-2.5 py-1 text-[11px] font-semibold rounded bg-blue-50 text-blue-700 hover:bg-blue-600 hover:text-white transition-colors cursor-pointer"
                        >
                          Buka Absensi
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right: Students Needing Attention */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden flex flex-col">
          <div className="p-3.5 border-b border-slate-200 flex items-center justify-between">
            <h3 className="font-bold text-xs text-slate-800">Siswa Butuh Pembinaan</h3>
            <button
              type="button"
              onClick={onOpenViolationsTab}
              className="text-xs font-semibold text-blue-600 hover:text-blue-800 cursor-pointer"
            >
              Lihat Semua
            </button>
          </div>

          <div className="p-3 divide-y divide-slate-100 flex-1 overflow-y-auto max-h-[460px]">
            {top_violations.length === 0 ? (
              <div className="text-center py-10 text-slate-400 text-xs">
                Tidak ada data pelanggaran siswa.
              </div>
            ) : (
              top_violations.map((student, idx) => {
                const badge = getPointsBadge(Number(student.total_points));
                return (
                  <div key={student.student_id} className="py-2.5 flex items-start justify-between gap-3">
                    <div className="flex items-start gap-2 overflow-hidden">
                      <div className="w-5 h-5 rounded-full bg-slate-100 text-slate-700 font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </div>
                      <div className="overflow-hidden">
                        <div className="font-semibold text-xs text-slate-900 truncate" title={student.full_name}>
                          {student.full_name}
                        </div>
                        <div className="text-[11px] text-slate-500">
                          {student.nis} - Kelas {student.class_name}
                        </div>
                        <div className="mt-0.5">
                          <span className={`inline-block px-1.5 py-0.2 rounded text-[9px] font-semibold border ${badge.bg}`}>
                            {badge.text}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <div className="font-bold text-xs text-rose-600">
                        {student.total_points} Poin
                      </div>
                      <div className="text-[10px] text-slate-400">
                        {student.total_cases} Kejadian
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
