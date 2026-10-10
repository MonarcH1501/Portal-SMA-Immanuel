import React, { useState } from 'react';
import type { SetupMasterData } from '../../services/academicService';
import { BookMarked, Plus, Trash2, Edit3, Save, X, Loader2 } from 'lucide-react';
import { usePagination } from '../../hooks/usePagination';
import { Pagination } from '../../components/Pagination';

interface SubjectSetupTabProps {
  data: SetupMasterData;
  onSubmit: (form: { code: string; name: string; default_kktp: number }) => Promise<void>;
  onDelete?: (id: number) => Promise<void>;
  onUpdate?: (id: number, form: { code: string; name: string; default_kktp: number }) => Promise<void>;
}

export const SubjectSetupTab: React.FC<SubjectSetupTabProps> = ({
  data,
  onSubmit,
  onDelete,
  onUpdate,
}) => {
  const [form, setForm] = useState({
    code: '',
    name: '',
    default_kktp: 70,
  });

  const [editingId, setEditingId] = useState<number | null>(null);
  const [editForm, setEditForm] = useState({
    code: '',
    name: '',
    default_kktp: 70,
  });

  const [loading, setLoading] = useState(false);

  const {
    currentPage,
    pageSize,
    totalItems,
    paginatedData: paginatedSubjects,
    setCurrentPage,
    setPageSize,
  } = usePagination({
    data: data.subjects,
    initialPageSize: 10,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.code.trim() || !form.name.trim()) return;

    try {
      setLoading(true);
      await onSubmit({
        code: form.code.trim().toUpperCase(),
        name: form.name.trim(),
        default_kktp: Number(form.default_kktp),
      });
      setForm({ code: '', name: '', default_kktp: 70 });
    } finally {
      setLoading(false);
    }
  };

  const handleStartEdit = (sub: { id: number; code: string; name: string; default_kktp: number }) => {
    setEditingId(sub.id);
    setEditForm({
      code: sub.code,
      name: sub.name,
      default_kktp: sub.default_kktp,
    });
  };

  const handleSaveEdit = async (id: number) => {
    if (!onUpdate) return;
    try {
      setLoading(true);
      await onUpdate(id, {
        code: editForm.code.trim().toUpperCase(),
        name: editForm.name.trim(),
        default_kktp: Number(editForm.default_kktp),
      });
      setEditingId(null);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number, name: string) => {
    if (!onDelete) return;
    if (!window.confirm(`Yakin ingin menghapus mata pelajaran "${name}"?`)) return;
    try {
      setLoading(true);
      await onDelete(id);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Form Tambah Mapel */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
        <div className="border-b border-slate-100 pb-3">
          <h3 className="text-sm font-bold text-slate-900">
            Tambah Mata Pelajaran Baru
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Pendaftaran mata pelajaran baru beserta KKM standar untuk plotting guru dan kelas.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Kode Mata Pelajaran *
            </label>
            <input
              type="text"
              required
              value={form.code}
              onChange={(e) => setForm({ ...form, code: e.target.value })}
              placeholder="Contoh: BIO, MAT, SEJ, PKN"
              className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs font-mono font-bold uppercase text-slate-900 focus:outline-hidden focus:border-blue-500"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Nama Mata Pelajaran *
            </label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Contoh: Biologi, Matematika Tingkat Lanjut"
              className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs font-semibold text-slate-900 focus:outline-hidden focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              KKM Standar Sekolah
            </label>
            <div className="flex items-center gap-2">
              <input
                type="number"
                min="50"
                max="100"
                required
                value={form.default_kktp}
                onChange={(e) => setForm({ ...form, default_kktp: Number(e.target.value) })}
                className="w-24 px-3 py-2 border border-slate-300 rounded-xl text-xs font-bold text-slate-900 text-center focus:outline-hidden focus:border-blue-500"
              />
              <button
                type="submit"
                disabled={loading}
                className="flex-1 flex items-center justify-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all disabled:opacity-50 cursor-pointer shadow-xs"
              >
                {loading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Plus className="w-3.5 h-3.5" />}
                <span>Tambah Mapel</span>
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Tabel Daftar Mata Pelajaran */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div className="flex items-center gap-2">
            <BookMarked className="w-4 h-4 text-blue-600" />
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
              Daftar Mata Pelajaran Aktif ({data.subjects.length} Mapel)
            </h3>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-700 font-semibold">
                <th className="py-2.5 px-4 w-12 text-center">No</th>
                <th className="py-2.5 px-4 w-28">Kode Mapel</th>
                <th className="py-2.5 px-4">Nama Mata Pelajaran</th>
                <th className="py-2.5 px-4 text-center w-28">KKM Standar</th>
                <th className="py-2.5 px-4 text-center w-36">Total Penugasan</th>
                <th className="py-2.5 px-4 text-right w-28">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {paginatedSubjects.map((sub, idx) => {
                const isEditing = editingId === sub.id;
                const assignedCount = data.assignments.filter((a) => a.subject_id === sub.id).length;

                if (isEditing) {
                  return (
                    <tr key={sub.id} className="bg-amber-50/50">
                      <td className="py-2.5 px-4 text-center font-mono text-slate-400">
                        {(currentPage - 1) * pageSize + idx + 1}
                      </td>
                      <td className="py-2.5 px-4">
                        <input
                          type="text"
                          value={editForm.code}
                          onChange={(e) => setEditForm({ ...editForm, code: e.target.value })}
                          className="w-20 px-2 py-1 text-xs border border-amber-300 rounded font-mono font-bold uppercase bg-white"
                        />
                      </td>
                      <td className="py-2.5 px-4">
                        <input
                          type="text"
                          value={editForm.name}
                          onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                          className="w-full px-2 py-1 text-xs border border-amber-300 rounded font-semibold bg-white"
                        />
                      </td>
                      <td className="py-2.5 px-4 text-center">
                        <input
                          type="number"
                          value={editForm.default_kktp}
                          onChange={(e) => setEditForm({ ...editForm, default_kktp: Number(e.target.value) })}
                          className="w-16 px-2 py-1 text-xs border border-amber-300 rounded text-center font-bold bg-white"
                        />
                      </td>
                      <td className="py-2.5 px-4 text-center font-medium text-slate-500">
                        {assignedCount} kelas
                      </td>
                      <td className="py-2.5 px-4 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            type="button"
                            onClick={() => handleSaveEdit(sub.id)}
                            className="p-1 text-emerald-600 hover:bg-emerald-50 rounded cursor-pointer"
                            title="Simpan"
                          >
                            <Save className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingId(null)}
                            className="p-1 text-slate-400 hover:bg-slate-100 rounded cursor-pointer"
                            title="Batal"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                }

                return (
                  <tr key={sub.id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-2.5 px-4 text-center font-mono text-slate-400">
                      {(currentPage - 1) * pageSize + idx + 1}
                    </td>
                    <td className="py-2.5 px-4">
                      <span className="px-2 py-0.5 rounded font-mono font-bold text-xs bg-slate-100 text-slate-800">
                        {sub.code}
                      </span>
                    </td>
                    <td className="py-2.5 px-4 font-semibold text-slate-900">{sub.name}</td>
                    <td className="py-2.5 px-4 text-center">
                      <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-blue-50 text-blue-700">
                        KKM {sub.default_kktp}
                      </span>
                    </td>
                    <td className="py-2.5 px-4 text-center text-slate-500">
                      {assignedCount > 0 ? (
                        <span className="text-emerald-700 font-semibold">{assignedCount} kelas aktif</span>
                      ) : (
                        <span className="text-slate-400 italic">Belum diplot</span>
                      )}
                    </td>
                    <td className="py-2.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          type="button"
                          onClick={() => handleStartEdit(sub)}
                          className="p-1 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors cursor-pointer"
                          title="Edit Mapel"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        {onDelete && assignedCount === 0 && (
                          <button
                            type="button"
                            onClick={() => handleDelete(sub.id, sub.name)}
                            className="p-1 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded transition-colors cursor-pointer"
                            title="Hapus Mapel"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <Pagination
          currentPage={currentPage}
          totalItems={totalItems}
          pageSize={pageSize}
          onPageChange={setCurrentPage}
          onPageSizeChange={setPageSize}
          itemLabel="mata pelajaran"
        />
      </div>
    </div>
  );
};

export default SubjectSetupTab;
