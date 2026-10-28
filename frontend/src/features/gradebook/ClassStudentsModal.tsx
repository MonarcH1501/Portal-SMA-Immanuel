import React, { useState, useEffect, useCallback } from 'react';
import {
  X,
  Users,
  UserPlus,
  UserMinus,
  Search,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  ShieldAlert,
  ArrowUpDown,
} from 'lucide-react';
import {
  fetchAvailableStudents,
  addStudentToClassApi,
  removeStudentFromClassApi,
  bulkRemoveStudentsFromClassApi,
  sortClassStudentsAlphabeticalApi,
  type AvailableStudentItem,
} from '../../services/gradebookService';
import { fetchClassStudentsForPromotion } from '../../services/academicService';

interface StudentInfo {
  id?: number;
  student_id?: number;
  full_name: string;
  nis: string;
  nisn: string;
  gender: string;
  roll_number?: number;
}

interface ClassStudentsModalProps {
  isOpen: boolean;
  onClose: () => void;
  classId: number;
  className: string;
  students?: StudentInfo[];
  onRefresh: () => void;
}

export const ClassStudentsModal: React.FC<ClassStudentsModalProps> = ({
  isOpen,
  onClose,
  classId,
  className,
  students,
  onRefresh,
}) => {
  const [internalStudents, setInternalStudents] = useState<StudentInfo[]>(students || []);
  const [, setLoadingInternal] = useState(false);
  const [activeTab, setActiveTab] = useState<'list' | 'add'>('list');
  const [addMode, setAddMode] = useState<'existing' | 'new'>('existing');
  const [searchEnrolled, setSearchEnrolled] = useState('');
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [sorting, setSorting] = useState(false);
  
  // Available students to enroll
  const [availableList, setAvailableList] = useState<AvailableStudentItem[]>([]);
  const [searchAvailable, setSearchAvailable] = useState('');
  const [loadingAvailable, setLoadingAvailable] = useState(false);
  const [transferFromOld, setTransferFromOld] = useState(true);

  // New student form
  const [newNis, setNewNis] = useState('');
  const [newNisn, setNewNisn] = useState('');
  const [newFullName, setNewFullName] = useState('');
  const [newGender, setNewGender] = useState<'L' | 'P'>('L');

  // Status
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const loadAvailable = useCallback(async (query?: string) => {
    try {
      setLoadingAvailable(true);
      const res = await fetchAvailableStudents(classId, query);
      setAvailableList(Array.isArray(res) ? res : []);
    } catch (err: any) {
      console.error('Gagal memuat siswa yang tersedia:', err);
      setAvailableList([]);
    } finally {
      setLoadingAvailable(false);
    }
  }, [classId]);

  const loadEnrolled = useCallback(async () => {
    try {
      setLoadingInternal(true);
      const res = await fetchClassStudentsForPromotion(classId);
      const sorted = (Array.isArray(res) ? res : []).sort((a, b) =>
        (a.full_name || '').localeCompare(b.full_name || '', 'id', { sensitivity: 'base' })
      );
      setInternalStudents(sorted);
    } catch (err: any) {
      console.error('Gagal memuat siswa terdaftar:', err);
    } finally {
      setLoadingInternal(false);
    }
  }, [classId]);

  useEffect(() => {
    if (isOpen) {
      if (!students || students.length === 0) {
        loadEnrolled();
      } else {
        const sorted = [...students].sort((a, b) =>
          (a.full_name || '').localeCompare(b.full_name || '', 'id', { sensitivity: 'base' })
        );
        setInternalStudents(sorted);
      }
    }
  }, [isOpen, students, loadEnrolled]);

  useEffect(() => {
    if (isOpen && activeTab === 'add' && addMode === 'existing') {
      loadAvailable(searchAvailable);
    }
  }, [isOpen, activeTab, addMode, searchAvailable, loadAvailable]);

  const showMsg = (type: 'success' | 'error', text: string) => {
    setMessage({ type, text });
    setTimeout(() => setMessage(null), 3500);
  };

  const handleRemove = async (st: StudentInfo) => {
    const studentId = st.student_id ?? st.id;
    if (!studentId) return;

    const confirmed = confirm(
      `Keluarkan siswa "${st.full_name}" dari Kelas ${className}?`
    );
    if (!confirmed) return;

    try {
      setSubmitting(true);
      const res = await removeStudentFromClassApi(classId, studentId);
      showMsg('success', res.message || `${st.full_name} berhasil dikeluarkan dari kelas.`);
      loadEnrolled();
      onRefresh();
    } catch (err: any) {
      showMsg('error', err.message || 'Gagal mengeluarkan siswa dari kelas.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleSelect = (id: number) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    const allFilteredIds = filteredEnrolled
      .map((s) => s.student_id ?? s.id)
      .filter((id): id is number => id !== undefined);

    const isAllSelected = allFilteredIds.length > 0 && allFilteredIds.every((id) => selectedIds.includes(id));
    if (isAllSelected) {
      setSelectedIds([]);
    } else {
      setSelectedIds(allFilteredIds);
    }
  };

  const handleBulkRemove = async () => {
    if (selectedIds.length === 0) return;

    const confirmed = confirm(
      `Apakah Anda yakin ingin mengeluarkan ${selectedIds.length} siswa terpilih dari Kelas ${className}?`
    );
    if (!confirmed) return;

    try {
      setSubmitting(true);
      const res = await bulkRemoveStudentsFromClassApi(classId, selectedIds);
      showMsg('success', res.message || `${selectedIds.length} siswa berhasil dikeluarkan dari kelas.`);
      setSelectedIds([]);
      loadEnrolled();
      onRefresh();
    } catch (err: any) {
      showMsg('error', err.message || 'Gagal mengeluarkan siswa terpilih.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleSortAlphabetical = async () => {
    try {
      setSorting(true);
      const res = await sortClassStudentsAlphabeticalApi(classId);
      showMsg('success', res.message || 'Nomor absen siswa berhasil dirapikan sesuai abjad.');
      loadEnrolled();
      onRefresh();
    } catch (err: any) {
      showMsg('error', err.message || 'Gagal merapikan urutan absen siswa.');
    } finally {
      setSorting(false);
    }
  };

  const handleEnrollExisting = async (st: AvailableStudentItem) => {
    try {
      setSubmitting(true);
      const res = await addStudentToClassApi(classId, {
        student_id: st.id,
        transfer: transferFromOld,
      });
      showMsg('success', res.message || `${st.full_name} berhasil dimasukkan ke Kelas ${className}!`);
      loadAvailable(searchAvailable);
      loadEnrolled();
      onRefresh();
    } catch (err: any) {
      showMsg('error', err.message || 'Gagal menambahkan siswa ke kelas.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleCreateNew = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNis.trim() || !newNisn.trim() || !newFullName.trim()) {
      showMsg('error', 'Semua kolom wajib diisi.');
      return;
    }

    try {
      setSubmitting(true);
      const res = await addStudentToClassApi(classId, {
        nis: newNis.trim(),
        nisn: newNisn.trim(),
        full_name: newFullName.trim(),
        gender: newGender,
      });
      showMsg('success', res.message || `Siswa baru berhasil didaftarkan ke Kelas ${className}!`);
      setNewNis('');
      setNewNisn('');
      setNewFullName('');
      setNewGender('L');
      setActiveTab('list');
      loadEnrolled();
      onRefresh();
    } catch (err: any) {
      showMsg('error', err.message || 'Gagal mendaftarkan siswa baru.');
    } finally {
      setSubmitting(false);
    }
  };

  if (!isOpen) return null;

  const safeInternal = Array.isArray(internalStudents) ? internalStudents : [];
  const safeAvailable = Array.isArray(availableList) ? availableList : [];

  const sortedEnrolled = [...safeInternal].sort((a, b) =>
    (a.full_name || '').localeCompare(b.full_name || '', 'id', { sensitivity: 'base' })
  );

  const filteredEnrolled = sortedEnrolled.filter(
    (s) =>
      (s.full_name || '').toLowerCase().includes(searchEnrolled.toLowerCase()) ||
      (s.nis || '').toLowerCase().includes(searchEnrolled.toLowerCase()) ||
      (s.nisn || '').toLowerCase().includes(searchEnrolled.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-2xs">
      <div className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-5 py-4 bg-slate-900 text-white flex items-center justify-between shrink-0">
          <div>
            <h3 className="text-base font-bold text-white">
              Siswa Kelas {className}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Nav */}
        <div className="px-5 pt-3 pb-2 border-b border-slate-200 bg-slate-50 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('list')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'list'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span>Siswa Aktif ({safeInternal.length})</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('add')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'add'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>Tambah Siswa ke Kelas</span>
            </button>
          </div>
        </div>

        {/* Notifications */}
        {message && (
          <div
            className={`mx-5 mt-3 p-3 rounded-xl text-xs font-semibold flex items-center gap-2 border shrink-0 ${
              message.type === 'success'
                ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                : 'bg-rose-50 text-rose-800 border-rose-200'
            }`}
          >
            {message.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            )}
            <span>{message.text}</span>
          </div>
        )}

        {/* Tab 1: Current Enrolled Students List */}
        {activeTab === 'list' && (
          <div className="p-5 flex-1 flex flex-col min-h-0 overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3 shrink-0">
              <div className="flex items-center gap-2 flex-1 max-w-md">
                <div className="relative flex-1">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Cari nama atau NIS siswa..."
                    value={searchEnrolled}
                    onChange={(e) => setSearchEnrolled(e.target.value)}
                    className="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-900 focus:bg-white focus:outline-hidden focus:border-blue-500"
                  />
                </div>
                <button
                  type="button"
                  disabled={submitting || sorting}
                  onClick={handleSortAlphabetical}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold bg-white text-slate-700 hover:bg-slate-100 hover:text-blue-700 border border-slate-200 rounded-lg cursor-pointer transition-colors shrink-0 disabled:opacity-50 shadow-2xs"
                  title="Urutkan nomor urut absen siswa sesuai abjad (A-Z)"
                >
                  <ArrowUpDown className={`w-3.5 h-3.5 ${sorting ? 'animate-spin text-blue-600' : ''}`} />
                  <span>Urutkan A-Z</span>
                </button>
              </div>

              <div className="flex items-center gap-2">
                {selectedIds.length > 0 && (
                  <div className="flex items-center gap-1.5 bg-rose-50 border border-rose-200 px-2.5 py-1 rounded-lg">
                    <span className="text-xs font-bold text-rose-800">
                      {selectedIds.length} dipilih
                    </span>
                    <button
                      type="button"
                      disabled={submitting}
                      onClick={handleBulkRemove}
                      className="inline-flex items-center gap-1 px-2 py-0.5 bg-rose-600 hover:bg-rose-700 text-white text-[11px] font-bold rounded cursor-pointer disabled:opacity-50 transition-colors shadow-2xs"
                    >
                      <UserMinus className="w-3 h-3" />
                      <span>Keluarkan</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedIds([])}
                      className="text-[11px] text-slate-500 hover:text-slate-800 cursor-pointer ml-0.5"
                    >
                      Batal
                    </button>
                  </div>
                )}
                <span className="text-xs text-slate-500">
                  Total: <strong>{filteredEnrolled.length}</strong> siswa
                </span>
              </div>
            </div>

            <div className="border border-slate-200 rounded-xl overflow-hidden flex-1 overflow-y-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead className="bg-slate-50 text-slate-700 border-b border-slate-200 font-semibold sticky top-0 z-10">
                  <tr>
                    <th className="py-2.5 px-3 w-8 text-center">
                      <input
                        type="checkbox"
                        checked={
                          filteredEnrolled.length > 0 &&
                          filteredEnrolled.every((s) => selectedIds.includes(s.student_id ?? s.id ?? 0))
                        }
                        onChange={handleSelectAll}
                        className="rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                        title="Pilih semua siswa"
                      />
                    </th>
                    <th className="py-2.5 px-3 w-10 text-center">No</th>
                    <th className="py-2.5 px-3 w-24">NIS</th>
                    <th className="py-2.5 px-3">Nama Siswa</th>
                    <th className="py-2.5 px-3 text-center w-14">L/P</th>
                    <th className="py-2.5 px-3 text-center w-28">Tindakan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {filteredEnrolled.map((st, idx) => {
                    const stId = st.student_id ?? st.id ?? 0;
                    const isSelected = selectedIds.includes(stId);
                    return (
                      <tr
                        key={st.id || st.student_id || idx}
                        className={`transition-colors ${isSelected ? 'bg-blue-50/60' : 'hover:bg-slate-50'}`}
                      >
                        <td className="py-2.5 px-3 text-center">
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => handleToggleSelect(stId)}
                            className="rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                          />
                        </td>
                        <td className="py-2.5 px-3 text-center text-slate-400 font-mono">{idx + 1}</td>
                        <td className="py-2.5 px-3 font-mono text-slate-600">{st.nis}</td>
                        <td className="py-2.5 px-3 font-semibold text-slate-900">{st.full_name}</td>
                        <td className="py-2.5 px-3 text-center font-mono font-bold text-slate-500">{st.gender}</td>
                        <td className="py-2.5 px-3 text-center">
                          <button
                            type="button"
                            disabled={submitting}
                            onClick={() => handleRemove(st)}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-semibold text-rose-700 hover:text-white bg-rose-50 hover:bg-rose-600 border border-rose-200 rounded-md transition-all cursor-pointer disabled:opacity-50"
                            title="Keluarkan siswa"
                          >
                            <UserMinus className="w-3 h-3" />
                            <span>Keluarkan</span>
                          </button>
                        </td>
                      </tr>
                    );
                  })}

                  {filteredEnrolled.length === 0 && (
                    <tr>
                      <td colSpan={6} className="py-10 text-center text-slate-400">
                        Tidak ada siswa yang sesuai pencarian.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="mt-3 p-2 bg-blue-50 border border-blue-200 rounded-lg text-blue-800 text-[11px] flex items-center gap-2 shrink-0">
              <ShieldAlert className="w-4 h-4 text-blue-600 shrink-0" />
              <span>Mengeluarkan siswa hanya membatalkan pendaftaran dari kelas ini.</span>
            </div>
          </div>
        )}

        {/* Tab 2: Add Student into Class */}
        {activeTab === 'add' && (
          <div className="p-5 flex-1 flex flex-col min-h-0 overflow-y-auto space-y-4">
            {/* Sub Mode Selection */}
            <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-xl">
              <button
                type="button"
                onClick={() => setAddMode('existing')}
                className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer text-center ${
                  addMode === 'existing'
                    ? 'bg-white text-blue-800 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Pilih Siswa Terdaftar
              </button>
              <button
                type="button"
                onClick={() => setAddMode('new')}
                className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer text-center ${
                  addMode === 'new'
                    ? 'bg-white text-blue-800 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Tambah Siswa Baru
              </button>
            </div>

            {/* Sub Mode A: Existing Students Directory */}
            {addMode === 'existing' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="relative flex-1">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Cari siswa sekolah (Nama/NIS)..."
                      value={searchAvailable}
                      onChange={(e) => setSearchAvailable(e.target.value)}
                      className="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-900 focus:bg-white focus:outline-hidden focus:border-blue-500"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => loadAvailable(searchAvailable)}
                    className="p-1.5 text-slate-500 hover:text-blue-700 hover:bg-blue-50 rounded-lg border border-slate-200 transition-colors cursor-pointer"
                    title="Segarkan data"
                  >
                    <RefreshCw className={`w-4 h-4 ${loadingAvailable ? 'animate-spin' : ''}`} />
                  </button>
                </div>

                <label className="flex items-center gap-2 text-xs text-slate-600 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={transferFromOld}
                    onChange={(e) => setTransferFromOld(e.target.checked)}
                    className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span>Pindahkan dari kelas sebelumnya jika sudah terdaftar di kelas lain</span>
                </label>

                <div className="border border-slate-200 rounded-xl overflow-hidden max-h-60 overflow-y-auto">
                  {loadingAvailable ? (
                    <div className="py-8 text-center text-xs text-slate-400 flex items-center justify-center gap-2">
                      <RefreshCw className="w-4 h-4 animate-spin text-blue-600" />
                      <span>Memuat daftar siswa...</span>
                    </div>
                  ) : safeAvailable.length === 0 ? (
                    <div className="py-8 text-center text-xs text-slate-400">
                      Tidak ada siswa lain yang tersedia atau cocok dengan pencarian.
                    </div>
                  ) : (
                    <table className="w-full text-left text-xs border-collapse">
                      <thead className="bg-slate-50 text-slate-700 border-b border-slate-200 font-semibold sticky top-0">
                        <tr>
                          <th className="py-2 px-3">NIS</th>
                          <th className="py-2 px-3">Nama Lengkap</th>
                          <th className="py-2 px-3">Status Saat Ini</th>
                          <th className="py-2 px-3 text-right">Tindakan</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-slate-700">
                        {safeAvailable.map((st) => (
                          <tr key={st.id} className="hover:bg-slate-50 transition-colors">
                            <td className="py-2 px-3 font-mono text-slate-500">{st.nis}</td>
                            <td className="py-2 px-3 font-semibold text-slate-900">{st.full_name}</td>
                            <td className="py-2 px-3 text-[11px] text-slate-500">
                              {st.current_class_name ? (
                                <span className="px-1.5 py-0.5 bg-amber-50 text-amber-800 border border-amber-200 rounded">
                                  Kelas {st.current_class_name}
                                </span>
                              ) : (
                                <span className="text-slate-400 italic">Belum ada kelas</span>
                              )}
                            </td>
                            <td className="py-2 px-3 text-right">
                              <button
                                type="button"
                                disabled={submitting}
                                onClick={() => handleEnrollExisting(st)}
                                className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-md shadow-xs transition-colors cursor-pointer disabled:opacity-50"
                              >
                                <UserPlus className="w-3 h-3" />
                                <span>Pilih</span>
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>
            )}

            {/* Sub Mode B: Register New Student Form */}
            {addMode === 'new' && (
              <form onSubmit={handleCreateNew} className="space-y-3 bg-slate-50 p-4 rounded-xl border border-slate-200">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Nomor Induk Siswa (NIS) *</label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: 2026101"
                      value={newNis}
                      onChange={(e) => setNewNis(e.target.value)}
                      className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-mono text-slate-900 focus:outline-hidden focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">NISN *</label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: 0081234567"
                      value={newNisn}
                      onChange={(e) => setNewNisn(e.target.value)}
                      className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-mono text-slate-900 focus:outline-hidden focus:border-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Nama Lengkap Siswa *</label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Jonathan Christian"
                    value={newFullName}
                    onChange={(e) => setNewFullName(e.target.value)}
                    className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-semibold text-slate-900 focus:outline-hidden focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Jenis Kelamin</label>
                  <div className="flex items-center gap-4">
                    <label className="flex items-center gap-1.5 text-xs text-slate-700 cursor-pointer">
                      <input
                        type="radio"
                        name="gender"
                        value="L"
                        checked={newGender === 'L'}
                        onChange={() => setNewGender('L')}
                        className="text-blue-600"
                      />
                      <span>Laki-laki (L)</span>
                    </label>
                    <label className="flex items-center gap-1.5 text-xs text-slate-700 cursor-pointer">
                      <input
                        type="radio"
                        name="gender"
                        value="P"
                        checked={newGender === 'P'}
                        onChange={() => setNewGender('P')}
                        className="text-blue-600"
                      />
                      <span>Perempuan (P)</span>
                    </label>
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-end">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all shadow-xs cursor-pointer disabled:opacity-50"
                  >
                    <UserPlus className="w-3.5 h-3.5" />
                    <span>Daftarkan Siswa</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* Footer */}
        <div className="px-5 py-3 border-t border-slate-200 bg-slate-50 flex items-center justify-end shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 text-xs font-semibold bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-lg transition-colors cursor-pointer"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
