import React from 'react';
import {
  ArrowRight,
  CheckSquare,
  Square,
  BookOpen,
  Send,
} from 'lucide-react';

interface ElectivesTabProps {
  xClasses: any[];
  xiClasses: any[];
  electivesSourceId: number;
  onSourceClassChange: (classId: number) => void;
  sourceStudents: any[];
  loadingStudents: boolean;
  selectedStudentIds: number[];
  onToggleStudent: (id: number) => void;
  onToggleSelectAll: () => void;
  studentTargetMap: Record<number, number>;
  onStudentTargetChange: (studentId: number, targetClassId: number) => void;
  batchTargetClassId: number;
  onBatchTargetClassIdChange: (classId: number) => void;
  onApplyBatchTarget: () => void;
  distributionBreakdown: Record<number, number>;
  onSubmitElectives: () => void;
  isSubmitting: boolean;
  onOpenCurriculumModal: (classObj: any) => void;
}

export const ElectivesTab: React.FC<ElectivesTabProps> = ({
  xClasses,
  xiClasses,
  electivesSourceId,
  onSourceClassChange,
  sourceStudents,
  loadingStudents,
  selectedStudentIds,
  onToggleStudent,
  onToggleSelectAll,
  studentTargetMap,
  onStudentTargetChange,
  batchTargetClassId,
  onBatchTargetClassIdChange,
  onApplyBatchTarget,
  distributionBreakdown,
  onSubmitElectives,
  isSubmitting,
  onOpenCurriculumModal,
}) => {
  return (
    <div className="space-y-4">
      {/* 1. Target Classes Summary Cards */}
      <div className="bg-white border border-slate-200 p-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-200 mb-3">
          <span className="text-xs font-semibold text-slate-800 uppercase tracking-wider">
            Daftar Kelas XI
          </span>
          <span className="text-xs text-slate-500">
            {xiClasses.length} Kelas
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3">
          {xiClasses.map((xi) => (
            <div
              key={xi.id}
              className="bg-slate-50 border border-slate-200 p-3 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900 text-sm">
                    Kelas {xi.name}
                  </span>
                  <span className="font-mono text-xs text-slate-600 font-semibold">
                    {xi.student_count} Siswa
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onOpenCurriculumModal(xi)}
                className="mt-3 flex items-center justify-center gap-1.5 w-full py-1.5 bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 text-xs font-medium transition-colors cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5 text-slate-500" />
                <span>Mapel & Guru</span>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Source Class Selector & Actions Toolbar */}
      <div className="bg-white border border-slate-200 p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-3 border-b border-slate-200">
          <div className="flex flex-wrap items-center gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-slate-600 uppercase tracking-wide mb-1">
                Pilih Kelas X Asal
              </label>
              <select
                value={electivesSourceId}
                onChange={(e) => onSourceClassChange(Number(e.target.value))}
                className="px-3 py-1.5 bg-white border border-slate-300 text-xs font-semibold text-slate-900 focus:outline-none focus:border-blue-600 cursor-pointer"
              >
                {xClasses.map((c) => (
                  <option key={c.id} value={c.id}>
                    Kelas {c.name} ({c.student_count} Siswa)
                  </option>
                ))}
              </select>
            </div>

            <div className="self-end pb-1 text-slate-400">
              <ArrowRight className="w-4 h-4" />
            </div>

            {/* Quick Bulk Assign Bar */}
            <div className="bg-slate-50 p-2 border border-slate-200 flex items-center gap-2">
              <div>
                <label className="block text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-0.5">
                  Pindahkan Terpilih Ke
                </label>
                <select
                  value={batchTargetClassId}
                  onChange={(e) => onBatchTargetClassIdChange(Number(e.target.value))}
                  className="px-2.5 py-1 bg-white border border-slate-300 text-xs font-semibold text-slate-800 focus:outline-none cursor-pointer"
                >
                  {xiClasses.map((xi) => (
                    <option key={xi.id} value={xi.id}>
                      Kelas {xi.name}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                onClick={onApplyBatchTarget}
                className="self-end px-3 py-1.5 bg-slate-800 hover:bg-slate-900 text-white text-xs font-medium transition-colors cursor-pointer"
              >
                Terapkan ({selectedStudentIds.length})
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="button"
            onClick={onSubmitElectives}
            disabled={isSubmitting || sourceStudents.length === 0}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-xs font-semibold transition-colors cursor-pointer self-end"
          >
            <Send className="w-3.5 h-3.5" />
            <span>
              {isSubmitting
                ? 'Menyimpan...'
                : `Simpan Penempatan (${selectedStudentIds.length} Siswa)`}
            </span>
          </button>
        </div>

        {/* Target Class Distribution Badges */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-slate-500">Distribusi Target:</span>
          {xiClasses.map((xi) => {
            const count = distributionBreakdown[xi.id] || 0;
            return (
              <span
                key={xi.id}
                className={`px-2.5 py-0.5 text-xs font-semibold border ${
                  count > 0
                    ? 'bg-blue-50 text-blue-900 border-blue-200'
                    : 'bg-slate-50 text-slate-400 border-slate-200'
                }`}
              >
                Kelas {xi.name}: <strong className="font-mono">{count}</strong>
              </span>
            );
          })}
        </div>

        {/* Student Table */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs pb-1">
            <button
              type="button"
              onClick={onToggleSelectAll}
              className="flex items-center gap-1.5 font-medium text-slate-700 hover:text-blue-600 transition-colors cursor-pointer"
            >
              {selectedStudentIds.length === sourceStudents.length && sourceStudents.length > 0 ? (
                <CheckSquare className="w-4 h-4 text-blue-600" />
              ) : (
                <Square className="w-4 h-4 text-slate-400" />
              )}
              <span>Pilih Semua ({sourceStudents.length} Siswa)</span>
            </button>

            <span className="text-slate-500">
              Terpilih <strong>{selectedStudentIds.length}</strong> dari {sourceStudents.length} siswa
            </span>
          </div>

          <div className="border border-slate-200 overflow-hidden">
            {loadingStudents ? (
              <div className="py-12 text-center text-xs text-slate-500 font-medium">
                Memuat data siswa kelas asal...
              </div>
            ) : sourceStudents.length === 0 ? (
              <div className="py-12 text-center text-xs text-slate-400 italic">
                Tidak ada siswa terdaftar di kelas ini.
              </div>
            ) : (
              <table className="w-full text-left text-xs border-collapse">
                <thead className="bg-slate-50 text-slate-700 font-semibold border-b border-slate-200">
                  <tr>
                    <th className="px-3 py-2 w-10 text-center">Pilih</th>
                    <th className="px-3 py-2 w-12 text-center">No</th>
                    <th className="px-4 py-2">Nama Siswa</th>
                    <th className="px-3 py-2">NIS / NISN</th>
                    <th className="px-3 py-2 text-center">L/P</th>
                    <th className="px-4 py-2 min-w-[280px]">Kelas XI Tujuan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {sourceStudents.map((st) => {
                    const isChecked = selectedStudentIds.includes(st.id);
                    const currentTarget = studentTargetMap[st.id];

                    return (
                      <tr
                        key={st.id}
                        className={`transition-colors ${
                          isChecked ? 'bg-blue-50/30 hover:bg-blue-50/60' : 'bg-white opacity-60 hover:bg-slate-50'
                        }`}
                      >
                        <td className="px-3 py-2 text-center">
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => onToggleStudent(st.id)}
                            className="w-4 h-4 text-blue-600 border-slate-300 rounded-none focus:ring-blue-500 cursor-pointer"
                          />
                        </td>
                        <td className="px-3 py-2 text-center text-slate-400 font-mono">
                          {st.roll_number}
                        </td>
                        <td className="px-4 py-2 font-semibold text-slate-900">
                          {st.full_name}
                        </td>
                        <td className="px-3 py-2 text-slate-500 font-mono text-[11px]">
                          {st.nis}
                        </td>
                        <td className="px-3 py-2 text-center font-semibold text-slate-600">
                          {st.gender}
                        </td>
                        <td className="px-4 py-2">
                          <select
                            value={currentTarget || ''}
                            onChange={(e) => onStudentTargetChange(st.id, Number(e.target.value))}
                            className="w-full px-2.5 py-1.5 bg-white border border-slate-300 text-xs font-medium text-slate-900 focus:outline-none focus:border-blue-600 cursor-pointer"
                          >
                            {xiClasses.map((xi) => (
                              <option key={xi.id} value={xi.id}>
                                Kelas {xi.name}
                              </option>
                            ))}
                          </select>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
