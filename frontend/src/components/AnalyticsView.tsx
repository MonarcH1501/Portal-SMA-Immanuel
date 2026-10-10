import React from 'react';
import type { TpAnalyticsItem, StudentRow } from '../types/gradebook';
import {
  TrendingUp,
  AlertTriangle,
  Award,
  Users,
  CheckCircle,
} from 'lucide-react';

interface AnalyticsViewProps {
  analytics: TpAnalyticsItem[];
  students: StudentRow[];
  kktp: number;
}

export const AnalyticsView: React.FC<AnalyticsViewProps> = ({
  analytics,
  students,
  kktp,
}) => {
  const totalStudents = students.length;

  // Overall passing students
  const passedStudents = students.filter(
    (st) => st.rapor_score !== null && st.rapor_score >= kktp
  );
  const remedialNeeded = students.filter(
    (st) => st.rapor_score !== null && st.rapor_score < kktp
  );

  const averageClassScore =
    students.length > 0
      ? (
          students.reduce((acc, st) => acc + (st.rapor_score || 0), 0) /
          students.filter((st) => st.rapor_score !== null).length
        ).toFixed(1)
      : '0';

  const overallPassRate =
    totalStudents > 0
      ? Math.round((passedStudents.length / totalStudents) * 100)
      : 0;

  return (
    <div className="space-y-4">
      {/* KPI Cards - Clean & Direct */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-white p-4 rounded-lg border border-slate-200">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-medium">Total Siswa</span>
            <Users className="w-4 h-4 text-slate-400" />
          </div>
          <div className="text-2xl font-bold text-slate-900 mt-1">{totalStudents}</div>
          <div className="text-[11px] text-slate-500 mt-0.5">Peserta Didik Aktif</div>
        </div>

        <div className="bg-white p-4 rounded-lg border border-slate-200">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-medium">Rata-Rata Kelas</span>
            <TrendingUp className="w-4 h-4 text-slate-400" />
          </div>
          <div className="text-2xl font-bold text-slate-900 mt-1">{averageClassScore}</div>
          <div className="text-[11px] text-slate-500 mt-0.5">Skala Standar 0 - 100</div>
        </div>

        <div className="bg-white p-4 rounded-lg border border-slate-200">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-medium">Tingkat Ketuntasan</span>
            <Award className="w-4 h-4 text-slate-400" />
          </div>
          <div className="text-2xl font-bold text-slate-900 mt-1">{overallPassRate}%</div>
          <div className="text-[11px] text-slate-500 mt-0.5">{passedStudents.length} siswa ≥ KKM</div>
        </div>

        <div className="bg-white p-4 rounded-lg border border-slate-200">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-medium">Perlu Remedial</span>
            <AlertTriangle className="w-4 h-4 text-rose-500" />
          </div>
          <div className={`text-2xl font-bold mt-1 ${remedialNeeded.length > 0 ? 'text-rose-600' : 'text-slate-900'}`}>
            {remedialNeeded.length}
          </div>
          <div className="text-[11px] text-slate-500 mt-0.5">Siswa di bawah KKM ({kktp})</div>
        </div>
      </div>

      {/* Per TP Breakdown */}
      <div className="bg-white rounded-lg border border-slate-200 p-5 space-y-4">
        <div className="border-b border-slate-100 pb-3">
          <h3 className="text-sm font-semibold text-slate-900">
            Ketercapaian per Tujuan Pembelajaran (TP)
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Evaluasi ketuntasan materi terhadap standar KKM ({kktp})
          </p>
        </div>

        <div className="space-y-3">
          {analytics.map((tp) => (
            <div
              key={tp.tp_id}
              className="p-3.5 rounded-lg border border-slate-200 bg-slate-50/50 space-y-2.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="px-1.5 py-0.5 bg-slate-200 text-slate-800 font-mono font-medium text-xs rounded">
                    {tp.code}
                  </span>
                  <span className="font-semibold text-slate-900 text-xs">
                    {tp.short_name || tp.description}
                  </span>
                </div>
                <div className="flex items-center gap-3 text-xs">
                  <span className="text-slate-700 flex items-center gap-1 font-medium">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-600 inline" />
                    Tuntas: {tp.passed_count} ({tp.pass_percentage}%)
                  </span>
                  {tp.failed_count > 0 && (
                    <span className="text-rose-700 flex items-center gap-1 font-medium">
                      <AlertTriangle className="w-3.5 h-3.5 text-rose-500 inline" />
                      Remedial: {tp.failed_count}
                    </span>
                  )}
                </div>
              </div>

              {/* Progress bar */}
              <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden flex">
                <div
                  className="bg-slate-800 h-full transition-all duration-300"
                  style={{ width: `${tp.pass_percentage}%` }}
                />
                <div
                  className="bg-rose-400 h-full transition-all duration-300"
                  style={{ width: `${100 - tp.pass_percentage}%` }}
                />
              </div>

              <div className="text-[11px] text-slate-500">
                {tp.description}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
