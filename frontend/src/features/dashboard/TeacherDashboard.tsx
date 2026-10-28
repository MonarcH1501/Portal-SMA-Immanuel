import React from 'react';
import type { Assignment } from '../../types/gradebook';
import {
  Users,
  BookOpen,
} from 'lucide-react';
import { usePagination } from '../../hooks/usePagination';
import { Pagination } from '../../components/Pagination';
import { formatClassLevel, formatClassName, getLevelColorStyle } from '../../utils/classLevel';

interface TeacherDashboardProps {
  assignments: Assignment[];
  viewMode: 'table' | 'grid';
  onOpenGradebook: (assignmentId: number) => void;
}

export const TeacherDashboard: React.FC<TeacherDashboardProps> = ({
  assignments,
  viewMode,
  onOpenGradebook,
}) => {
  const {
    currentPage,
    pageSize,
    totalItems,
    paginatedData: paginatedAssignments,
    setCurrentPage,
    setPageSize,
  } = usePagination({
    data: assignments,
    initialPageSize: 10,
  });

  if (viewMode === 'table') {
    return (
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-2xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-700 font-semibold">
                <th className="py-2.5 px-3 w-12 text-center">No</th>
                <th className="py-2.5 px-3 w-28">Tingkat</th>
                <th className="py-2.5 px-3 w-28">Kelas</th>
                <th className="py-2.5 px-3">Mata Pelajaran</th>
                <th className="py-2.5 px-3 w-24">Kode</th>
                <th className="py-2.5 px-3 w-20 text-center">KKM</th>
                <th className="py-2.5 px-3 w-24 text-center">Siswa</th>
                <th className="py-2.5 px-3 w-28 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {paginatedAssignments.map((item, index) => {
                const style = getLevelColorStyle(item.class_level);
                return (
                  <tr key={item.id} className={`${style.hoverRow} transition-colors`}>
                    <td className="py-2 px-3 text-center text-slate-400 font-mono">
                      {(currentPage - 1) * pageSize + index + 1}
                    </td>
                    <td className="py-2 px-3 font-semibold text-slate-700">
                      Tingkat {formatClassLevel(item.class_level)}
                    </td>
                    <td className="py-2 px-3">
                      <span className={`px-2 py-0.5 ${style.badge} font-bold text-[11px] rounded shadow-2xs`}>
                        Kelas {formatClassName(item.class_name)}
                      </span>
                    </td>
                    <td className="py-2 px-3 font-bold text-slate-900">{item.subject_name}</td>
                    <td className="py-2 px-3 font-mono font-semibold text-[11px]">
                      <span className={`px-1.5 py-0.5 rounded ${style.badgeLight}`}>
                        {item.subject_code}
                      </span>
                    </td>
                    <td className="py-2 px-3 text-center font-bold text-slate-900">{item.kktp}</td>
                    <td className="py-2 px-3 text-center text-slate-600 font-semibold">{item.total_students ?? 0}</td>
                    <td className="py-2 px-3 text-center">
                      <button
                        type="button"
                        onClick={() => onOpenGradebook(item.id)}
                        className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded text-[11px] font-semibold transition-colors cursor-pointer shadow-xs inline-flex items-center gap-1"
                      >
                        <BookOpen className="w-3 h-3" />
                        <span>Isi Nilai</span>
                      </button>
                    </td>
                  </tr>
                );
              })}
              {assignments.length === 0 && (
                <tr>
                  <td colSpan={8} className="py-8 text-center text-slate-500">
                    Tidak ada kelas yang ditemukan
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
          itemLabel="penugasan kelas"
        />
      </div>
    );
  }

  if (assignments.length === 0) {
    return (
      <div className="bg-white rounded-xl border border-slate-200 p-12 text-center shadow-2xs">
        <BookOpen className="w-10 h-10 text-slate-300 mx-auto mb-3" />
        <h4 className="font-bold text-slate-700 text-sm">Belum Ada Mapel</h4>
        <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
          Penugasan diatur oleh Kurikulum.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
      {assignments.map((item) => {
        const style = getLevelColorStyle(item.class_level);
        return (
          <div
            key={item.id}
            className={`bg-white rounded-xl border ${style.border} ${style.hoverCard} transition-all p-4 flex flex-col justify-between shadow-2xs`}
          >
            <div>
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100">
                <div className="flex items-center gap-1.5">
                  <span className={`px-2 py-0.5 ${style.badge} font-bold text-xs rounded-md shadow-2xs`}>
                    Kelas {formatClassName(item.class_name)}
                  </span>
                  <span className="text-[11px] text-slate-500 font-medium">{item.class_unit}</span>
                  <span className="text-[10px] text-slate-400">• Tingkat {formatClassLevel(item.class_level)}</span>
                </div>
                <span className={`text-xs font-mono font-semibold px-2 py-0.5 rounded-md ${style.badgeLight}`}>
                  {item.subject_code}
                </span>
              </div>
              <h4 className="font-bold text-sm text-slate-900 line-clamp-1" title={item.subject_name}>
                {item.subject_name}
              </h4>
              <div className="flex items-center gap-3 mt-3 text-xs text-slate-600">
                <div className="flex items-center gap-1">
                  <Users className="w-3.5 h-3.5 text-slate-400" />
                  <span>{item.total_students ?? 0} Siswa</span>
                </div>
                <div>
                  KKM: <span className="font-bold text-slate-800">{item.kktp}</span>
                </div>
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-2">
              <button
                type="button"
                onClick={() => onOpenGradebook(item.id)}
                className="flex-1 py-2 px-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Isi Nilai</span>
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};
