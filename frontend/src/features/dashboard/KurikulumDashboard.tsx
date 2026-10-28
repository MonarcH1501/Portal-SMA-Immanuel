import React from 'react';
import type { ClassSummary } from './types';
import {
  BarChart3,
  TrendingUp,
  CheckCircle2,
  Clock,
  AlertCircle,
  Layers,
  GraduationCap,
} from 'lucide-react';
import { usePagination } from '../../hooks/usePagination';
import { Pagination } from '../../components/Pagination';
import { formatClassLevel, formatClassName, getLevelColorStyle } from '../../utils/classLevel';

interface KurikulumDashboardProps {
  levelStats: { X: number; XI: number; XII: number };
  subjectDistribution: { total: number; complete: number; inProgress: number; pending: number };
  overallCompletion: number;
  classSummaries: ClassSummary[];
  onSelectClassModal: (summary: ClassSummary) => void;
  onOpenLegger: (classId: number) => void;
  canViewLegger?: (summary: ClassSummary) => boolean;
}

export const KurikulumDashboard: React.FC<KurikulumDashboardProps> = ({
  levelStats,
  subjectDistribution,
  overallCompletion,
  classSummaries,
  onSelectClassModal,
  onOpenLegger,
  canViewLegger,
}) => {
  const {
    currentPage,
    pageSize,
    totalItems,
    paginatedData: paginatedClassSummaries,
    setCurrentPage,
    setPageSize,
  } = usePagination({
    data: classSummaries,
    initialPageSize: 10,
  });

  const countX = classSummaries.filter((c) => c.class_level === 'X').length || 6;
  const countXI = classSummaries.filter((c) => c.class_level === 'XI').length || 5;
  const countXII = classSummaries.filter((c) => c.class_level === 'XII').length || 5;

  return (
    <div className="space-y-4">
      {/* 1. GRAFIK VISUAL PROGRES SEKOLAH */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Grafik A: Progres Nilai per Jenjang Kelas (7 Kolom) */}
        <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-5 space-y-4 shadow-2xs">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-blue-600" />
                <span>Keterisian Nilai Jenjang</span>
              </h3>
            </div>
            <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-md border border-blue-200">
              Total {classSummaries.length} Kelas
            </span>
          </div>

          {/* Horizontal Bar Chart per Tingkat */}
          <div className="space-y-3.5 pt-1">
            {/* Tingkat 10 */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-800">Kelas 10 ({countX} Kelas)</span>
                <span className="font-mono font-bold text-blue-900">{Math.min(100, Math.max(0, levelStats.X))}% Selesai</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden border border-slate-200">
                <div
                  className="h-full bg-blue-600 transition-all duration-500 rounded-full"
                  style={{ width: `${Math.min(100, Math.max(levelStats.X, 4))}%` }}
                />
              </div>
            </div>

            {/* Tingkat 11 */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-800">Kelas 11 ({countXI} Kelas)</span>
                <span className="font-mono font-bold text-emerald-900">{Math.min(100, Math.max(0, levelStats.XI))}% Selesai</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden border border-slate-200">
                <div
                  className="h-full bg-emerald-600 transition-all duration-500 rounded-full"
                  style={{ width: `${Math.min(100, Math.max(levelStats.XI, 4))}%` }}
                />
              </div>
            </div>

            {/* Tingkat 12 */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-800">Kelas 12 ({countXII} Kelas)</span>
                <span className="font-mono font-bold text-purple-900">{Math.min(100, Math.max(0, levelStats.XII))}% Selesai</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden border border-slate-200">
                <div
                  className="h-full bg-purple-600 transition-all duration-500 rounded-full"
                  style={{ width: `${Math.min(100, Math.max(levelStats.XII, 4))}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Grafik B: Ringkasan Status Kesiapan Nilai Seluruh Mapel (5 Kolom) */}
        <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-5 space-y-4 shadow-2xs flex flex-col justify-between">
          <div className="border-b border-slate-100 pb-3">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-blue-600" />
              <span>Status Kesiapan Nilai Rapor</span>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              {subjectDistribution.total} total penugasan
            </p>
          </div>

          {/* Visual Segments */}
          <div className="grid grid-cols-3 gap-2">
            <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-center">
              <div className="text-lg font-black text-emerald-800">{subjectDistribution.complete}</div>
              <div className="text-[10px] font-bold text-emerald-700 uppercase mt-0.5">Lengkap</div>
            </div>

            <div className="p-3 rounded-lg bg-blue-50 border border-blue-200 text-center">
              <div className="text-lg font-black text-blue-800">{subjectDistribution.inProgress}</div>
              <div className="text-[10px] font-bold text-blue-700 uppercase mt-0.5">Sedang Diisi</div>
            </div>

            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-center">
              <div className="text-lg font-black text-slate-700">{subjectDistribution.pending}</div>
              <div className="text-[10px] font-bold text-slate-500 uppercase mt-0.5">Belum Ada</div>
            </div>
          </div>

          {/* Quick Status Pill */}
          <div className="p-3 rounded-lg bg-blue-50/50 border border-blue-100 flex items-center justify-between text-xs">
            <span className="text-slate-600 font-medium">Ketuntasan Nilai Rata-rata Sekolah:</span>
            <strong className="text-blue-900 font-bold">
              {overallCompletion}%
            </strong>
          </div>
        </div>
      </div>

      {/* 2. TABEL 16 KELAS */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-2xs">
        <div className="p-3.5 border-b border-slate-200 bg-slate-50/60 flex items-center justify-between">
          <div>
            <h3 className="font-bold text-slate-900 text-sm">
              Daftar Kelas
            </h3>
          </div>
          <span className="text-xs font-semibold text-slate-600">
            Menampilkan {classSummaries.length} Kelas
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-700 font-semibold">
                <th className="py-2.5 px-3 w-12 text-center">No</th>
                <th className="py-2.5 px-3 w-28">Tingkat</th>
                <th className="py-2.5 px-3 w-32">Nama Kelas</th>
                <th className="py-2.5 px-3 w-24 text-center">Siswa</th>
                <th className="py-2.5 px-3 min-w-[200px]">Keterisian Nilai Mapel</th>
                <th className="py-2.5 px-3 w-28 text-center">Rata-Rata Kelas</th>
                <th className="py-2.5 px-3 w-32 text-center">Status Rapor</th>
                <th className="py-2.5 px-3 w-48 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {paginatedClassSummaries.map((c, index) => {
                const style = getLevelColorStyle(c.class_level);
                return (
                  <tr key={c.class_id} className={`${style.hoverRow} transition-colors`}>
                    <td className="py-3 px-3 text-center text-slate-400 font-mono">
                      {(currentPage - 1) * pageSize + index + 1}
                    </td>
                    <td className="py-3 px-3 font-semibold text-slate-700">Tingkat {formatClassLevel(c.class_level)}</td>
                    <td className="py-3 px-3">
                      <span className={`px-2.5 py-1 ${style.badge} font-bold text-xs rounded-md shadow-2xs`}>
                        Kelas {formatClassName(c.class_name)}
                      </span>
                    </td>
                  <td className="py-3 px-3 text-center font-semibold text-slate-800">
                    {c.total_students} Siswa
                  </td>
                  <td className="py-3 px-3">
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-semibold text-slate-700">
                          {c.completed_subjects} dari {c.total_subjects} Mapel Lengkap
                        </span>
                        <span className="font-mono font-bold text-blue-900">{Math.min(100, Math.max(0, c.avg_progress))}%</span>
                      </div>
                      <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden border border-slate-200">
                        <div
                          className={`h-full rounded-full transition-all duration-300 ${
                            c.avg_progress >= 100
                              ? 'bg-emerald-600'
                              : c.avg_progress > 0
                              ? 'bg-blue-600'
                              : 'bg-slate-300'
                          }`}
                          style={{ width: `${Math.min(100, Math.max(0, c.avg_progress))}%` }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-3 text-center font-mono font-bold text-slate-800">
                    {c.avg_score !== null ? c.avg_score : '-'}
                  </td>
                  <td className="py-3 px-3 text-center">
                    {c.status === 'Lengkap' ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        <span>Siap Cetak</span>
                      </span>
                    ) : c.status === 'Dalam Proses' ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-blue-800 border border-blue-200">
                        <Clock className="w-3 h-3 text-blue-600" />
                        <span>Dalam Proses</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-600 border border-slate-200">
                        <AlertCircle className="w-3 h-3 text-slate-400" />
                        <span>Belum Ada Nilai</span>
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-3 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        type="button"
                        onClick={() => onSelectClassModal(c)}
                        className="px-2.5 py-1 bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-200 rounded-md text-[11px] font-semibold transition-colors cursor-pointer flex items-center gap-1"
                        title="Daftar Mapel"
                      >
                        <Layers className="w-3 h-3 text-blue-600" />
                        <span>Cek Mapel ({c.total_subjects})</span>
                      </button>
                      {(!canViewLegger || canViewLegger(c)) && (
                        <button
                          type="button"
                          onClick={() => onOpenLegger(c.class_id)}
                          className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-md text-[11px] font-semibold transition-colors cursor-pointer border border-slate-200 flex items-center gap-1"
                          title="Buka Legger"
                        >
                          <GraduationCap className="w-3 h-3" />
                          <span>Legger</span>
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}

              {classSummaries.length === 0 && (
                <tr>
                  <td colSpan={8} className="py-10 text-center text-slate-400">
                    Tidak ada kelas yang sesuai dengan filter pencarian.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <Pagination
          currentPage={currentPage}
          totalItems={totalItems}
          pageSize={pageSize}
          onPageChange={setCurrentPage}
          onPageSizeChange={setPageSize}
          itemLabel="kelas"
        />
      </div>
    </div>
  );
};
