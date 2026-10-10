import React from 'react';
import type { Assignment } from '../../types/gradebook';
import {
  Users,
  BookOpen,
  GraduationCap,
} from 'lucide-react';
import { usePagination } from '../../hooks/usePagination';
import { Pagination } from '../../components/Pagination';

interface TeacherDashboardProps {
  assignments: Assignment[];
  viewMode: 'table' | 'grid';
  onOpenGradebook: (assignmentId: number) => void;
  onOpenLegger: (classId: number) => void;
}

export const TeacherDashboard: React.FC<TeacherDashboardProps> = ({
  assignments,
  viewMode,
  onOpenGradebook,
  onOpenLegger,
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
                <th className="py-2.5 px-3 w-40 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {paginatedAssignments.map((item, index) => (
                <tr key={item.id} className="hover:bg-blue-50/30 transition-colors">
                  <td className="py-2 px-3 text-center text-slate-400 font-mono">
                    {(currentPage - 1) * pageSize + index + 1}
                  </td>
                  <td className="py-2 px-3 font-medium text-slate-600">Tingkat {item.class_level}</td>
                  <td className="py-2 px-3">
                    <span className="px-2 py-0.5 bg-blue-700 text-white font-bold text-[11px] rounded">
                      Kelas {item.class_name}
                    </span>
                  </td>
                  <td className="py-2 px-3 font-bold text-slate-900">{item.subject_name}</td>
                  <td className="py-2 px-3 font-mono text-blue-700 font-semibold text-[11px]">{item.subject_code}</td>
                  <td className="py-2 px-3 text-center font-bold text-blue-900">{item.kktp}</td>
                  <td className="py-2 px-3 text-center text-slate-600">42</td>
                  <td className="py-2 px-3 text-center">
                    <div className="flex items-center justify-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onOpenGradebook(item.id)}
                        className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded text-[11px] font-semibold transition-colors cursor-pointer shadow-xs"
                      >
                        Isi Nilai
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenLegger(item.class_id)}
                        className="px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded text-[11px] font-medium transition-colors cursor-pointer border border-slate-200"
                        title="Buka Legger Rapor"
                      >
                        Legger
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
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
        <h4 className="font-bold text-slate-700 text-sm">Belum Ada Mata Pelajaran yang Diampu</h4>
        <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
          Akun Anda telah terdaftar di Master Data Guru. Penugasan kelas dan mata pelajaran akan diatur oleh Tim Kurikulum.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
      {assignments.map((item) => (
        <div
          key={item.id}
          className="bg-white rounded-xl border border-slate-200 hover:border-blue-400 hover:shadow-xs transition-all p-4 flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100">
              <div className="flex items-center gap-1.5">
                <span className="px-2 py-0.5 bg-blue-700 text-white font-bold text-xs rounded-md">
                  Kelas {item.class_name}
                </span>
                <span className="text-[11px] text-slate-500 font-medium">{item.class_unit}</span>
              </div>
              <span className="text-xs font-mono font-semibold px-2 py-0.5 bg-blue-50 text-blue-700 rounded-md border border-blue-200">
                {item.subject_code}
              </span>
            </div>
            <h4 className="font-bold text-sm text-slate-900 line-clamp-1" title={item.subject_name}>
              {item.subject_name}
            </h4>
            <div className="flex items-center gap-3 mt-3 text-xs text-slate-600">
              <div className="flex items-center gap-1">
                <Users className="w-3.5 h-3.5 text-slate-400" />
                <span>42 Siswa</span>
              </div>
              <span className="text-slate-300">•</span>
              <div>
                KKM: <span className="font-bold text-blue-800">{item.kktp}</span>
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
              <span>Isi Nilai Siswa</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenLegger(item.class_id)}
              title="Lihat Legger Rapor Kelas"
              className="py-2 px-2.5 bg-slate-100 hover:bg-blue-50 hover:text-blue-700 text-slate-700 rounded-lg text-xs font-semibold transition-colors cursor-pointer border border-slate-200"
            >
              <GraduationCap className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};
