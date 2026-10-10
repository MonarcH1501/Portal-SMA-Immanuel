import React, { useState } from 'react';
import {
  Search,
  Edit2,
  Trash2,
  RefreshCw,
  RotateCcw,
  UserMinus,
  Archive,
  Users,
  AlertTriangle,
} from 'lucide-react';
import type { MasterStudent, MasterClass } from '../../services/masterService';
import { StudentModal } from './StudentModal';
import { Pagination } from '../../components/Pagination';

interface StudentsTabProps {
  students: MasterStudent[];
  classes: MasterClass[];
  loading: boolean;
  search: string;
  classFilter: number | undefined;
  trashedFilter: boolean;
  trashedCount?: number;
  userRole?: string;
  totalStudents?: number;
  currentPage?: number;
  pageSize?: number;
  onPageChange?: (page: number) => void;
  onPageSizeChange?: (size: number) => void;
  onSearchChange: (val: string) => void;
  onClassFilterChange: (classId: number | undefined) => void;
  onTrashedFilterChange: (trashed: boolean) => void;
  onSaveStudent: (id: number, form: any) => Promise<void>;
  onDeleteStudent: (id: number) => Promise<void>;
  onRestoreStudent?: (id: number) => Promise<void>;
  onForceDeleteStudent?: (id: number) => Promise<void>;
  onRemoveFromClass?: (classId: number, studentId: number) => Promise<void>;
}

export const StudentsTab: React.FC<StudentsTabProps> = ({
  students,
  classes,
  loading,
  search,
  classFilter,
  trashedFilter,
  trashedCount = 0,
  userRole,
  totalStudents,
  currentPage = 1,
  pageSize = 10,
  onPageChange,
  onPageSizeChange,
  onSearchChange,
  onClassFilterChange,
  onTrashedFilterChange,
  onSaveStudent,
  onDeleteStudent,
  onRestoreStudent,
  onForceDeleteStudent,
  onRemoveFromClass,
}) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<MasterStudent | null>(null);

  const isAdmin = ['super_admin', 'admin', 'waka_kurikulum', 'kurikulum'].includes(userRole || '');

  const handleOpenEdit = (student: MasterStudent) => {
    setEditingItem(student);
    setModalOpen(true);
  };

  const handleSave = async (form: any) => {
    if (editingItem) {
      await onSaveStudent(editingItem.id, form);
      setModalOpen(false);
    }
  };

  const handleSoftDelete = async (st: MasterStudent) => {
    if (!isAdmin) {
      alert('Akses ditolak: Hanya Administrator yang berhak menghapus data master siswa. Anda hanya dapat mengeluarkan siswa dari kelas.');
      return;
    }
    const confirmed = confirm(
      `Apakah Anda yakin ingin menghapus data siswa "${st.full_name}"?\n\nData akan dipindahkan ke Tong Sampah (Soft Delete) dan dapat dipulihkan kapan saja oleh Admin.`
    );
    if (confirmed) {
      await onDeleteStudent(st.id);
    }
  };

  const handleRestore = async (st: MasterStudent) => {
    if (!onRestoreStudent) return;
    const confirmed = confirm(
      `Pulihkan data siswa "${st.full_name}" dari Tong Sampah kembali ke daftar siswa aktif?`
    );
    if (confirmed) {
      await onRestoreStudent(st.id);
    }
  };

  const handleForceDelete = async (st: MasterStudent) => {
    if (!onForceDeleteStudent) return;
    const confirmed = confirm(
      `PERINGATAN PERMANEN:\nApakah Anda yakin ingin menghapus siswa "${st.full_name}" secara PERMANEN dari basis data?\n\nData yang telah dihapus permanen TIDAK DAPAT dipulihkan lagi!`
    );
    if (confirmed) {
      await onForceDeleteStudent(st.id);
    }
  };

  const handleRemoveFromClassClick = async (st: MasterStudent) => {
    if (!onRemoveFromClass || !st.class_id) return;
    const confirmed = confirm(
      `Keluarkan siswa "${st.full_name}" dari Kelas ${st.class_name}?`
    );
    if (confirmed) {
      await onRemoveFromClass(st.class_id, st.id);
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs space-y-0">
      {/* View Mode Tabs (Aktif vs Tong Sampah) */}
      <div className="bg-slate-50 border-b border-slate-200 px-4 pt-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onTrashedFilterChange(false)}
            className={`flex items-center gap-1.5 px-3 py-2 text-xs font-bold rounded-t-lg border-t border-x transition-colors cursor-pointer ${
              !trashedFilter
                ? 'bg-white text-blue-800 border-slate-200 -mb-[1px]'
                : 'bg-transparent text-slate-500 hover:text-slate-700 border-transparent'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>Daftar Siswa Aktif</span>
          </button>

          <button
            type="button"
            onClick={() => onTrashedFilterChange(true)}
            className={`flex items-center gap-1.5 px-3 py-2 text-xs font-bold rounded-t-lg border-t border-x transition-colors cursor-pointer ${
              trashedFilter
                ? 'bg-white text-rose-800 border-slate-200 -mb-[1px]'
                : 'bg-transparent text-slate-500 hover:text-rose-700 border-transparent'
            }`}
          >
            <Archive className="w-3.5 h-3.5" />
            <span>Tong Sampah / Arsip Terhapus</span>
            {trashedCount > 0 && (
              <span className="ml-1 px-1.5 py-0.2 bg-rose-100 text-rose-800 border border-rose-300 rounded-full text-[10px] font-bold">
                {trashedCount}
              </span>
            )}
          </button>
        </div>

        {trashedFilter && (
          <div className="flex items-center gap-1.5 text-xs text-amber-800 bg-amber-50 px-2.5 py-1 rounded-md border border-amber-200">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
            <span className="text-[11px] font-medium">Mode Arsip: Siswa di bawah telah di-soft delete oleh Admin</span>
          </div>
        )}
      </div>

      {/* Filter and Search Bar */}
      <div className="p-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3 bg-white">
        <div className="flex items-center gap-2 flex-1 max-w-md">
          <div className="relative flex-1">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Cari siswa, NIS, atau NISN..."
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-md text-xs text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-hidden focus:border-blue-500"
            />
          </div>

          {!trashedFilter && (
            <select
              value={classFilter || ''}
              onChange={(e) => onClassFilterChange(e.target.value ? Number(e.target.value) : undefined)}
              className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-md text-xs font-medium text-slate-700 cursor-pointer focus:bg-white focus:outline-hidden"
            >
              <option value="">Semua Kelas</option>
              {classes.map((cls) => (
                <option key={cls.id} value={cls.id}>
                  Kelas {cls.name}
                </option>
              ))}
            </select>
          )}
        </div>

        <div className="text-xs text-slate-500 font-medium">
          Menampilkan <strong className="text-slate-800">{students.length}</strong> siswa
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        {loading ? (
          <div className="py-12 text-center text-xs text-slate-500 flex items-center justify-center gap-2">
            <RefreshCw className="w-4 h-4 animate-spin text-blue-600" />
            <span>Memuat data siswa...</span>
          </div>
        ) : (
          <table className="w-full text-left text-xs border-collapse">
            <thead className="bg-slate-50 text-slate-700 border-b border-slate-200 font-semibold">
              <tr>
                <th className="py-2.5 px-4 w-12 text-center">No</th>
                <th className="py-2.5 px-4 w-28">NIS</th>
                <th className="py-2.5 px-4 w-32">NISN</th>
                <th className="py-2.5 px-4">Nama Lengkap Siswa</th>
                <th className="py-2.5 px-4 text-center w-16">L/P</th>
                <th className="py-2.5 px-4 w-44">
                  {trashedFilter ? 'Status Arsip' : 'Kelas'}
                </th>
                <th className="py-2.5 px-4 text-center w-36">Aksi Tindakan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {students.map((st, idx) => (
                <tr key={st.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-2.5 px-4 text-center font-mono text-slate-400">
                    {(currentPage - 1) * pageSize + idx + 1}
                  </td>
                  <td className="py-2.5 px-4 font-mono text-slate-600">{st.nis}</td>
                  <td className="py-2.5 px-4 font-mono text-slate-500">{st.nisn}</td>
                  <td className="py-2.5 px-4 font-semibold text-slate-900">{st.full_name}</td>
                  <td className="py-2.5 px-4 text-center font-mono font-bold text-slate-600">{st.gender}</td>
                  <td className="py-2.5 px-4">
                    {trashedFilter ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-rose-50 text-rose-800 font-bold rounded border border-rose-200 text-[10px]">
                        Terhapus (Soft Delete)
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 bg-blue-50 text-blue-800 font-semibold rounded border border-blue-200">
                        {st.class_name ? `Kelas ${st.class_name}` : 'Belum Ada Kelas'}
                      </span>
                    )}
                  </td>
                  <td className="py-2.5 px-4 text-center">
                    <div className="flex items-center justify-center gap-1.5">
                      {!trashedFilter ? (
                        <>
                          {/* 1. Guru & Admin: Keluarkan Siswa dari Kelas (Hanya Unenroll) */}
                          {st.class_id && (
                            <button
                              type="button"
                              onClick={() => handleRemoveFromClassClick(st)}
                              className="p-1.5 text-slate-400 hover:text-amber-700 hover:bg-amber-50 rounded-md transition-colors cursor-pointer"
                              title="Keluarkan dari Kelas (Hanya menghapus dari kelas ini, data master siswa tetap aman)"
                            >
                              <UserMinus className="w-3.5 h-3.5" />
                            </button>
                          )}

                          {/* 2. Edit Siswa */}
                          <button
                            type="button"
                            onClick={() => handleOpenEdit(st)}
                            className="p-1.5 text-slate-400 hover:text-blue-700 hover:bg-blue-50 rounded-md transition-colors cursor-pointer"
                            title="Edit Data Siswa"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>

                          {/* 3. Soft Delete (Hanya Admin) */}
                          <button
                            type="button"
                            onClick={() => handleSoftDelete(st)}
                            disabled={!isAdmin}
                            className={`p-1.5 rounded-md transition-colors ${
                              isAdmin
                                ? 'text-slate-400 hover:text-rose-700 hover:bg-rose-50 cursor-pointer'
                                : 'text-slate-200 cursor-not-allowed'
                            }`}
                            title={
                              isAdmin
                                ? 'Hapus Siswa (Soft Delete ke Tong Sampah)'
                                : 'Hanya Admin yang berhak menghapus data master siswa. Guru hanya dapat mengeluarkan siswa dari kelas.'
                            }
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </>
                      ) : (
                        <>
                          {/* Trashed Actions (Hanya Admin) */}
                          {isAdmin && (
                            <>
                              <button
                                type="button"
                                onClick={() => handleRestore(st)}
                                className="flex items-center gap-1 px-2 py-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 rounded text-[11px] font-semibold transition-colors cursor-pointer"
                                title="Pulihkan Siswa dari Tong Sampah"
                              >
                                <RotateCcw className="w-3 h-3" />
                                <span>Pulihkan</span>
                              </button>

                              <button
                                type="button"
                                onClick={() => handleForceDelete(st)}
                                className="p-1 text-slate-400 hover:text-rose-700 hover:bg-rose-50 rounded transition-colors cursor-pointer"
                                title="Hapus Permanen dari Basis Data"
                              >
                                <Trash2 className="w-3.5 h-3.5 text-rose-600" />
                              </button>
                            </>
                          )}
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}

              {students.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-400">
                    {trashedFilter
                      ? 'Tong sampah kosong. Tidak ada data siswa yang di-soft delete.'
                      : 'Tidak ada data siswa yang sesuai dengan filter pencarian.'}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}

        {totalStudents !== undefined && onPageChange && (
          <Pagination
            currentPage={currentPage}
            totalItems={totalStudents}
            pageSize={pageSize}
            onPageChange={onPageChange}
            onPageSizeChange={onPageSizeChange}
            itemLabel="siswa"
          />
        )}
      </div>

      <StudentModal
        isOpen={modalOpen}
        editingItem={editingItem}
        classes={classes}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
      />
    </div>
  );
};
