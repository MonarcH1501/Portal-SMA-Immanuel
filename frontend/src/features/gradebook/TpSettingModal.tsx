import React, { useState } from 'react';
import type { LearningObjective, Assignment } from '../../types/gradebook';
import {
  createLearningObjectiveApi,
  updateLearningObjectiveApi,
  deleteLearningObjectiveApi,
} from '../../services/gradebookService';
import {
  X,
  Plus,
  Trash2,
  Save,
  BookOpen,
  Layers,
  AlertCircle,
  CheckCircle2,
  Loader2,
  FileText,
} from 'lucide-react';

interface TpSettingModalProps {
  assignment: Assignment;
  learningObjectives: LearningObjective[];
  isOpen: boolean;
  onClose: () => void;
  onRefresh: () => void;
}

export const TpSettingModal: React.FC<TpSettingModalProps> = ({
  assignment,
  learningObjectives,
  isOpen,
  onClose,
  onRefresh,
}) => {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editForm, setEditForm] = useState<{
    code: string;
    short_name: string;
    material_scope: string;
    description: string;
  }>({ code: '', short_name: '', material_scope: '', description: '' });

  const [isAdding, setIsAdding] = useState(false);
  const [newForm, setNewForm] = useState({
    code: `TP 0${learningObjectives.length + 1}`,
    short_name: '',
    material_scope: '',
    description: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleStartEdit = (lo: LearningObjective) => {
    setEditingId(lo.id);
    setEditForm({
      code: lo.code,
      short_name: lo.short_name || '',
      material_scope: lo.material_scope || lo.short_name || '',
      description: lo.description || '',
    });
    setIsAdding(false);
    setError(null);
  };

  const handleSaveEdit = async (loId: number) => {
    if (!editForm.short_name.trim()) {
      setError('Judul materi / nama singkat TP wajib diisi.');
      return;
    }
    if (!editForm.description.trim()) {
      setError('Deskripsi capaian kompetensi TP wajib diisi untuk narasi rapor.');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      await updateLearningObjectiveApi(loId, {
        code: editForm.code,
        short_name: editForm.short_name,
        material_scope: editForm.material_scope || editForm.short_name,
        description: editForm.description,
      });

      setSuccessMsg('Tujuan Pembelajaran berhasil diperbarui!');
      setEditingId(null);
      onRefresh();
      setTimeout(() => setSuccessMsg(null), 3000);
    } catch (err: any) {
      setError(err.message || 'Gagal menyimpan perubahan TP');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateNew = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newForm.short_name.trim()) {
      setError('Judul materi / nama singkat TP wajib diisi.');
      return;
    }
    if (!newForm.description.trim()) {
      setError('Deskripsi capaian kompetensi TP wajib diisi.');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      await createLearningObjectiveApi(assignment.id, {
        code: newForm.code,
        short_name: newForm.short_name,
        material_scope: newForm.material_scope || newForm.short_name,
        description: newForm.description,
      });

      setSuccessMsg('TP baru berhasil ditambahkan!');
      setIsAdding(false);
      setNewForm({
        code: `TP 0${learningObjectives.length + 2}`,
        short_name: '',
        material_scope: '',
        description: '',
      });
      onRefresh();
      setTimeout(() => setSuccessMsg(null), 3000);
    } catch (err: any) {
      setError(err.message || 'Gagal menambahkan TP baru');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (loId: number, code: string) => {
    if (
      !window.confirm(
        `Yakin ingin menghapus ${code}? Nilai siswa yang terhubung dengan TP ini akan ikut terhapus.`
      )
    ) {
      return;
    }

    try {
      setLoading(true);
      setError(null);
      await deleteLearningObjectiveApi(loId);
      setSuccessMsg(`${code} berhasil dihapus.`);
      if (editingId === loId) setEditingId(null);
      onRefresh();
      setTimeout(() => setSuccessMsg(null), 3000);
    } catch (err: any) {
      setError(err.message || 'Gagal menghapus TP');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-3xl w-full max-h-[90vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-gradient-to-r from-blue-50/50 to-indigo-50/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-md shadow-blue-500/20">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-800">
                Atur Poin Tujuan Pembelajaran (TP)
              </h2>
              <p className="text-xs text-slate-500">
                {assignment.subject_name} • Kelas {assignment.class_name} • Guru Mapel: {assignment.teacher_name}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Alerts */}
        <div className="px-5 pt-3">
          {error && (
            <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 rounded-xl text-xs flex items-center gap-2 mb-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}
          {successMsg && (
            <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-xl text-xs flex items-center gap-2 mb-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}
        </div>

        {/* Body Content */}
        <div className="p-5 overflow-y-auto flex-1 space-y-4">
          <div className="flex items-center justify-between pb-2">
            <div>
              <span className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                Daftar TP Mapel Ini ({learningObjectives.length} Tujuan Pembelajaran)
              </span>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Guru Mapel mengisi judul materi dan kalimat capaian kompetensi untuk rapor.
              </p>
            </div>
            {!isAdding && (
              <button
                type="button"
                onClick={() => {
                  setIsAdding(true);
                  setEditingId(null);
                  setError(null);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold shadow-xs transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Tambah TP Baru
              </button>
            )}
          </div>

          {/* Form Tambah TP Baru */}
          {isAdding && (
            <form
              onSubmit={handleCreateNew}
              className="p-4 rounded-xl bg-blue-50/70 border border-blue-200 space-y-3 animate-in fade-in duration-150"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 font-bold text-xs text-blue-900">
                  <Plus className="w-4 h-4 text-blue-600" />
                  Tambah Tujuan Pembelajaran Baru
                </div>
                <button
                  type="button"
                  onClick={() => setIsAdding(false)}
                  className="text-xs text-slate-500 hover:text-slate-700 font-medium cursor-pointer"
                >
                  Batal
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Kode TP
                  </label>
                  <input
                    type="text"
                    value={newForm.code}
                    onChange={(e) => setNewForm({ ...newForm, code: e.target.value })}
                    placeholder="Contoh: TP 01"
                    className="w-full text-xs px-3 py-2 border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Judul Singkat / Materi Pokok *
                  </label>
                  <input
                    type="text"
                    value={newForm.short_name}
                    onChange={(e) => setNewForm({ ...newForm, short_name: e.target.value })}
                    placeholder="Contoh: Eksponen dan Logaritma"
                    className="w-full text-xs px-3 py-2 border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  Lingkup Materi
                </label>
                <input
                  type="text"
                  value={newForm.material_scope}
                  onChange={(e) => setNewForm({ ...newForm, material_scope: e.target.value })}
                  placeholder="Contoh: Bilangan Berpangkat dan Sifat Operasi"
                  className="w-full text-xs px-3 py-2 border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  Deskripsi Capaian Kompetensi (Masuk ke e-Rapor) *
                </label>
                <textarea
                  value={newForm.description}
                  onChange={(e) => setNewForm({ ...newForm, description: e.target.value })}
                  rows={2}
                  placeholder="Contoh: Menganalisis konsep eksponen dan logaritma dalam memecahkan masalah kontekstual."
                  className="w-full text-xs px-3 py-2 border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  required
                />
              </div>

              <div className="flex justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setIsAdding(false)}
                  className="px-3 py-1.5 bg-white border border-slate-300 text-slate-700 rounded-lg text-xs font-semibold hover:bg-slate-50 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold shadow-xs disabled:opacity-50 cursor-pointer"
                >
                  {loading ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Save className="w-3.5 h-3.5" />
                  )}
                  Simpan TP Baru
                </button>
              </div>
            </form>
          )}

          {/* List TPs */}
          <div className="space-y-3">
            {learningObjectives.length === 0 && !isAdding && (
              <div className="text-center py-8 px-4 border-2 border-dashed border-slate-200 rounded-xl">
                <BookOpen className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                <p className="text-xs font-semibold text-slate-600">
                  Belum ada Tujuan Pembelajaran yang diatur untuk mapel ini.
                </p>
                <p className="text-[11px] text-slate-400 mt-1">
                  Klik tombol &quot;Tambah TP Baru&quot; di atas untuk mulai memasukkan poin materi dan capaian.
                </p>
              </div>
            )}

            {learningObjectives.map((lo) => {
              const isEditing = editingId === lo.id;

              if (isEditing) {
                return (
                  <div
                    key={lo.id}
                    className="p-4 rounded-xl bg-amber-50/70 border border-amber-200 space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 font-bold text-xs text-amber-900">
                        <FileText className="w-4 h-4 text-amber-600" />
                        Edit {lo.code}
                      </div>
                      <button
                        type="button"
                        onClick={() => setEditingId(null)}
                        className="text-xs text-slate-500 hover:text-slate-700 font-medium cursor-pointer"
                      >
                        Batal
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                          Kode TP
                        </label>
                        <input
                          type="text"
                          value={editForm.code}
                          onChange={(e) => setEditForm({ ...editForm, code: e.target.value })}
                          className="w-full text-xs px-3 py-2 border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                          Judul Singkat / Materi Pokok *
                        </label>
                        <input
                          type="text"
                          value={editForm.short_name}
                          onChange={(e) =>
                            setEditForm({ ...editForm, short_name: e.target.value })
                          }
                          className="w-full text-xs px-3 py-2 border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                        Lingkup Materi
                      </label>
                      <input
                        type="text"
                        value={editForm.material_scope}
                        onChange={(e) =>
                          setEditForm({ ...editForm, material_scope: e.target.value })
                        }
                        className="w-full text-xs px-3 py-2 border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                        Deskripsi Capaian Kompetensi (e-Rapor) *
                      </label>
                      <textarea
                        value={editForm.description}
                        onChange={(e) =>
                          setEditForm({ ...editForm, description: e.target.value })
                        }
                        rows={2}
                        className="w-full text-xs px-3 py-2 border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-amber-500 resize-none"
                        required
                      />
                    </div>

                    <div className="flex justify-end gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => setEditingId(null)}
                        className="px-3 py-1.5 bg-white border border-slate-300 text-slate-700 rounded-lg text-xs font-semibold hover:bg-slate-50 cursor-pointer"
                      >
                        Batal
                      </button>
                      <button
                        type="button"
                        disabled={loading}
                        onClick={() => handleSaveEdit(lo.id)}
                        className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-amber-600 hover:bg-amber-700 text-white rounded-lg text-xs font-semibold shadow-xs disabled:opacity-50 cursor-pointer"
                      >
                        {loading ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          <Save className="w-3.5 h-3.5" />
                        )}
                        Simpan Perubahan
                      </button>
                    </div>
                  </div>
                );
              }

              return (
                <div
                  key={lo.id}
                  className="p-3.5 rounded-xl border border-slate-200 bg-white hover:border-blue-200 transition-colors flex items-start justify-between gap-3 shadow-2xs"
                >
                  <div className="flex items-start gap-3">
                    <span className="px-2 py-1 bg-blue-100 text-blue-700 font-bold text-xs rounded-md shrink-0">
                      {lo.code}
                    </span>
                    <div>
                      <div className="font-semibold text-xs text-slate-800 flex items-center gap-2">
                        <span>{lo.short_name}</span>
                        {lo.material_scope && lo.material_scope !== lo.short_name && (
                          <span className="text-[11px] text-slate-400 font-normal">
                            ({lo.material_scope})
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
                        {lo.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleStartEdit(lo)}
                      className="px-2.5 py-1 text-xs text-blue-600 hover:bg-blue-50 rounded-md font-medium transition-colors cursor-pointer"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(lo.id, lo.code)}
                      className="p-1 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-md transition-colors cursor-pointer"
                      title="Hapus TP"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
          <span className="text-[11px] text-slate-400">
            Perubahan TP langsung diterapkan pada tab penilaian dan deskripsi narasi e-Rapor.
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-xl text-xs font-semibold shadow-xs transition-colors cursor-pointer"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};

export default TpSettingModal;
