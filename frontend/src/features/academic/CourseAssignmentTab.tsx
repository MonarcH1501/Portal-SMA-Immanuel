import React, { useState } from 'react';
import type { SetupMasterData } from '../../services/academicService';
import { BookOpen, Trash2 } from 'lucide-react';
import { usePagination } from '../../hooks/usePagination';
import { Pagination } from '../../components/Pagination';

interface CourseAssignmentTabProps {
  data: SetupMasterData;
  onSubmit: (form: {
    teacher_id: number;
    subject_id: number;
    class_id: number;
    kktp: number;
  }) => Promise<void>;
  onDelete: (id: number) => Promise<void>;
}

export const CourseAssignmentTab: React.FC<CourseAssignmentTabProps> = ({
  data,
  onSubmit,
  onDelete,
}) => {
  const [form, setForm] = useState({
    teacher_id: data.teachers[0]?.id || 1,
    subject_id: data.subjects[0]?.id || 1,
    class_id: data.classes[0]?.id || 1,
    kktp: 70,
  });

  const {
    currentPage,
    pageSize,
    totalItems,
    paginatedData: paginatedAssignments,
    setCurrentPage,
    setPageSize,
  } = usePagination({
    data: data.assignments,
    initialPageSize: 10,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit(form);
  };

  return (
    <div className="space-y-6">
      {/* Form Plotting */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
        <div className="border-b border-slate-100 pb-3">
          <h3 className="text-sm font-bold text-slate-900">Form Plotting Penugasan Guru Baru</h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Petakan guru mapel untuk setiap mata pelajaran di masing-masing kelas dan tentukan KKM dasarnya.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Guru Mapel</label>
            <select
              value={form.teacher_id}
              onChange={(e) => setForm({ ...form, teacher_id: Number(e.target.value) })}
              className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs text-slate-900 font-semibold focus:outline-hidden focus:border-blue-500"
            >
              {data.teachers.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Mata Pelajaran</label>
            <select
              value={form.subject_id}
              onChange={(e) => {
                const subId = Number(e.target.value);
                const sub = data.subjects.find((s) => s.id === subId);
                setForm({
                  ...form,
                  subject_id: subId,
                  kktp: sub?.default_kktp || 70,
                });
              }}
              className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs text-slate-900 font-semibold focus:outline-hidden focus:border-blue-500"
            >
              {data.subjects.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.code})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Target Kelas</label>
            <select
              value={form.class_id}
              onChange={(e) => setForm({ ...form, class_id: Number(e.target.value) })}
              className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs text-slate-900 font-semibold focus:outline-hidden focus:border-blue-500"
            >
              {data.classes.map((c) => (
                <option key={c.id} value={c.id}>
                  Kelas {c.name} ({c.level} - {c.unit})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Standar KKM</label>
            <input
              type="number"
              min="50"
              max="100"
              required
              value={form.kktp}
              onChange={(e) => setForm({ ...form, kktp: Number(e.target.value) })}
              className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs font-bold font-mono text-slate-900 focus:outline-hidden focus:border-blue-500"
            />
          </div>

          <div className="flex items-end">
            <button
              type="submit"
              className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all shadow-xs cursor-pointer flex items-center justify-center space-x-1.5"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Plotting Penugasan</span>
            </button>
          </div>
        </form>
      </div>

      {/* Tabel Penugasan Aktif */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div>
            <h3 className="text-xs font-bold text-slate-900">Daftar Plotting Mengajar Aktif Sekolah</h3>
            <p className="text-[11px] text-slate-500">
              Total {data.assignments.length} penugasan mata pelajaran di seluruh kelas
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-700 font-semibold">
                <th className="py-2.5 px-4 w-12 text-center">No</th>
                <th className="py-2.5 px-4">Kelas</th>
                <th className="py-2.5 px-4">Mata Pelajaran</th>
                <th className="py-2.5 px-4">Guru Mapel</th>
                <th className="py-2.5 px-4 text-center w-20">KKM</th>
                <th className="py-2.5 px-4 text-center w-20">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {paginatedAssignments.map((a, idx) => (
                <tr key={a.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-2.5 px-4 text-center font-mono text-slate-400">
                    {(currentPage - 1) * pageSize + idx + 1}
                  </td>
                  <td className="py-2.5 px-4">
                    <span className="px-2 py-0.5 bg-blue-50 text-blue-800 font-bold rounded border border-blue-200">
                      Kelas {a.class_name}
                    </span>
                  </td>
                  <td className="py-2.5 px-4">
                    <div className="font-semibold text-slate-900">{a.subject_name}</div>
                    <div className="text-[10px] text-blue-700 font-mono">{a.subject_code}</div>
                  </td>
                  <td className="py-2.5 px-4 font-medium text-slate-800">{a.teacher_name}</td>
                  <td className="py-2.5 px-4 text-center font-mono font-bold text-slate-900">{a.kktp}</td>
                  <td className="py-2.5 px-4 text-center">
                    <button
                      type="button"
                      onClick={() => onDelete(a.id)}
                      className="p-1 text-slate-400 hover:text-rose-600 rounded transition-colors cursor-pointer"
                      title="Hapus Penugasan"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
              {data.assignments.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-slate-400">
                    Belum ada penugasan guru yang diplot.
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
          itemLabel="penugasan"
        />
      </div>
    </div>
  );
};
