import React, { useState, useEffect, useCallback } from 'react';
import type { ViolationRule, FollowUpAction } from '../../types/kesiswaan';
import {
  fetchViolations,
  fetchViolationRules,
  createViolation,
  deleteViolation,
  fetchStudentKesiswaanSummary,
  fetchAttendanceRoster,
  type ClassOption,
  type PaginatedViolations,
} from '../../services/kesiswaanService';
import {
  Plus,
  Search,
  Trash2,
  ShieldAlert,
  X,
  Loader2,
  BookOpen,
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

interface ViolationsTabProps {
  classes: ClassOption[];
  onOpenBukuMerah: () => void;
}

export const ViolationsTab: React.FC<ViolationsTabProps> = ({ classes, onOpenBukuMerah }) => {
  const { currentUser } = useAuth();
  const role = currentUser?.role;
  const canRecordViolation = role !== 'sekretaris';
  const canDeleteViolation = ['super_admin', 'admin', 'waka_kesiswaan'].includes(role || '');

  const [violationsData, setViolationsData] = useState<PaginatedViolations | null>(null);
  const [loading, setLoading] = useState(false);

  // Filters
  const [selectedClassId, setSelectedClassId] = useState<number | 'all'>(() =>
    classes.length === 1 ? classes[0].id : 'all'
  );
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  // Sync if classes array changes
  useEffect(() => {
    if (classes.length === 1 && selectedClassId !== classes[0].id) {
      setSelectedClassId(classes[0].id);
    }
  }, [classes, selectedClassId]);

  // Master Rules for Quick Picker
  const [rules, setRules] = useState<ViolationRule[]>([]);
  const [categories, setCategories] = useState<string[]>([]);

  // Modal State for Recording Violation
  const [isRecordModalOpen, setIsRecordModalOpen] = useState(false);
  const [savingViolation, setSavingViolation] = useState(false);

  // Form Fields
  const [formClassId, setFormClassId] = useState<number>(() => (classes.length > 0 ? classes[0].id : 1));
  const [formStudentList, setFormStudentList] = useState<any[]>([]);
  const [loadingStudents, setLoadingStudents] = useState(false);
  const getTodayDateString = (): string => {
    const d = new Date();
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const [formStudentId, setFormStudentId] = useState<number | null>(null);
  const [formDate, setFormDate] = useState<string>(() => getTodayDateString());
  const [formSelectedRuleId, setFormSelectedRuleId] = useState<number | null>(null);
  const [formCategory, setFormCategory] = useState<string>('Kedisiplinan');
  const [formRuleCode, setFormRuleCode] = useState<string>('');
  const [formViolationName, setFormViolationName] = useState<string>('');
  const [formPoints, setFormPoints] = useState<number>(5);
  const [formFollowUp, setFormFollowUp] = useState<FollowUpAction>('nasihat');
  const [formNotes, setFormNotes] = useState<string>('');
  const [formStatus, setFormStatus] = useState<'pending' | 'pembinaan' | 'selesai'>('selesai');

  // Student Detail Portfolio Modal
  const [selectedStudentSummary, setSelectedStudentSummary] = useState<any | null>(null);
  const [, setLoadingStudentSummary] = useState(false);

  // Load rules on mount
  useEffect(() => {
    fetchViolationRules().then((res) => {
      setRules(res.rules);
      setCategories(res.categories);
    }).catch(() => {});
  }, []);

  // Load violations list
  const loadViolations = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetchViolations({
        class_id: selectedClassId,
        category: selectedCategory,
        search: searchQuery,
        page: currentPage,
        per_page: 20,
      });
      setViolationsData(res);
    } catch (err: any) {
      console.error('Error fetching violations:', err);
    } finally {
      setLoading(false);
    }
  }, [selectedClassId, selectedCategory, searchQuery, currentPage]);

  useEffect(() => {
    loadViolations();
  }, [loadViolations]);

  // When class changes in form, load that class's students
  useEffect(() => {
    if (!formClassId || !isRecordModalOpen) return;
    setLoadingStudents(true);
    fetchAttendanceRoster(formClassId, formDate)
      .then((res) => {
        setFormStudentList(res.roster);
        if (res.roster.length > 0 && !formStudentId) {
          setFormStudentId(res.roster[0].student_id);
        }
      })
      .catch(() => {})
      .finally(() => setLoadingStudents(false));
  }, [formClassId, formDate, isRecordModalOpen]);

  // When rule changes in form, autofill details
  const handleRuleSelect = (ruleIdStr: string) => {
    if (!ruleIdStr) {
      setFormSelectedRuleId(null);
      return;
    }
    const rId = Number(ruleIdStr);
    const selected = rules.find((r) => r.id === rId);
    if (selected) {
      setFormSelectedRuleId(selected.id);
      setFormRuleCode(selected.code);
      setFormCategory(selected.category);
      setFormViolationName(selected.name);
      setFormPoints(selected.points);
    }
  };

  const handleOpenRecordModal = () => {
    setIsRecordModalOpen(true);
    const defaultCls = selectedClassId !== 'all' ? selectedClassId : (classes[0]?.id || 1);
    setFormClassId(defaultCls);
    setFormDate(getTodayDateString());
    setFormNotes('');
    setFormFollowUp('nasihat');
    setFormStatus('selesai');

    // Pick first rule as default if available
    if (rules.length > 0) {
      const first = rules[0];
      setFormSelectedRuleId(first.id);
      setFormRuleCode(first.code);
      setFormCategory(first.category);
      setFormViolationName(first.name);
      setFormPoints(first.points);
    }
  };

  const handleSubmitViolation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formStudentId) {
      alert('Silakan pilih siswa yang melanggar.');
      return;
    }
    if (!formViolationName.trim()) {
      alert('Nama / deskripsi pelanggaran wajib diisi.');
      return;
    }

    setSavingViolation(true);
    try {
      await createViolation({
        student_id: formStudentId,
        class_id: formClassId,
        date: formDate,
        violation_rule_id: formSelectedRuleId || undefined,
        violation_code: formRuleCode || undefined,
        violation_category: formCategory,
        violation_name: formViolationName,
        points: formPoints,
        follow_up: formFollowUp,
        notes: formNotes,
        status: formStatus,
      });

      setIsRecordModalOpen(false);
      loadViolations();
    } catch (err: any) {
      alert('Gagal mencatat pelanggaran: ' + (err.message || 'Kesalahan server'));
    } finally {
      setSavingViolation(false);
    }
  };

  const handleDeleteViolation = async (id: number) => {
    if (!window.confirm('Hapus catatan pelanggaran ini dari rekam jejak siswa?')) return;
    try {
      await deleteViolation(id);
      loadViolations();
    } catch (err: any) {
      alert('Gagal menghapus pelanggaran: ' + err.message);
    }
  };

  const handleViewStudentSummary = async (studentId: number) => {
    setLoadingStudentSummary(true);
    try {
      const res = await fetchStudentKesiswaanSummary(studentId);
      setSelectedStudentSummary(res);
    } catch (err: any) {
      alert('Gagal memuat rekam jejak siswa: ' + err.message);
    } finally {
      setLoadingStudentSummary(false);
    }
  };

  const getCategoryBadgeClass = (cat: string) => {
    switch (cat) {
      case 'Kedisiplinan':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'Kebersihan':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'Kejujuran':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Kesehatan':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'Sopan Santun':
        return 'bg-indigo-100 text-indigo-800 border-indigo-200';
      case 'Hubungan Sosial':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  const getFollowUpLabel = (act: FollowUpAction) => {
    switch (act) {
      case 'nasihat':
        return 'Nasihat & Pengarahan';
      case 'kerja_sosial':
        return 'Kerja Sosial';
      case 'guru_bk':
        return 'Bimbingan Guru BK';
      case 'panggilan_ortu':
        return 'Panggilan Orang Tua';
      case 'sp1':
        return 'Surat Peringatan 1 (SP 1)';
      case 'sp2':
        return 'Surat Peringatan 2 (SP 2)';
      case 'sp3':
        return 'Surat Peringatan 3 (SP 3)';
      default:
        return act;
    }
  };

  return (
    <div className="space-y-4">
      {/* 1. Header Action & Filter Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-bold text-sm text-slate-800 flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-rose-600" />
              <span>Log Pelanggaran Siswa</span>
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenBukuMerah}
              className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5 text-slate-500" />
              <span>Katalog Aturan</span>
            </button>

            {canRecordViolation && (
              <button
                type="button"
                onClick={handleOpenRecordModal}
                className="px-3.5 py-1.5 text-xs font-bold rounded-lg bg-rose-600 hover:bg-rose-700 text-white shadow-xs transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Catat Pelanggaran</span>
              </button>
            )}
          </div>
        </div>

        {/* Filters Row */}
        <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center gap-2.5">
          {/* Class Filter */}
          {classes.length > 1 && (
            <div className="flex items-center gap-1.5">
              <span className="text-[11px] font-bold text-slate-500 uppercase">Kelas:</span>
              <select
                value={selectedClassId}
                onChange={(e) => {
                  setSelectedClassId(e.target.value === 'all' ? 'all' : Number(e.target.value));
                  setCurrentPage(1);
                }}
                className="px-2.5 py-1 text-xs font-semibold bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden cursor-pointer"
              >
                <option value="all">Semua Kelas</option>
                {classes.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Category Filter */}
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] font-bold text-slate-500 uppercase">Kategori:</span>
            <select
              value={selectedCategory}
              onChange={(e) => {
                setSelectedCategory(e.target.value);
                setCurrentPage(1);
              }}
              className="px-2.5 py-1 text-xs font-semibold bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden cursor-pointer"
            >
              <option value="all">Semua Kategori</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Search Input */}
          <div className="flex-1 min-w-[200px] relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Cari siswa, NIS, atau jenis pelanggaran..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full pl-8 pr-3 py-1 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>

      {/* 2. Violations Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden">
        {loading ? (
          <div className="py-20 text-center text-slate-500 text-xs">
            <Loader2 className="w-6 h-6 animate-spin mx-auto text-blue-600 mb-2" />
            Memuat catatan pelanggaran siswa...
          </div>
        ) : !violationsData || violationsData.data.length === 0 ? (
          <div className="py-16 text-center text-slate-400 text-xs">
            Tidak ada catatan pelanggaran yang sesuai dengan filter.
          </div>
        ) : (
          <div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200">
                  <tr>
                    <th className="py-2.5 px-3 w-28">Tanggal</th>
                    <th className="py-2.5 px-3">Nama Siswa</th>
                    <th className="py-2.5 px-3 w-24">Kelas</th>
                    <th className="py-2.5 px-3 w-28">Kategori</th>
                    <th className="py-2.5 px-3">Pelanggaran</th>
                    <th className="py-2.5 px-3 w-16 text-center">Poin</th>
                    <th className="py-2.5 px-3 w-36">Tindak Lanjut</th>
                    <th className="py-2.5 px-3 w-20 text-center">Status</th>
                    <th className="py-2.5 px-3 w-16 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {violationsData.data.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-2.5 px-3 font-mono text-slate-600 text-[11px] whitespace-nowrap">
                        {item.date}
                      </td>
                      <td className="py-2.5 px-3">
                        <button
                          type="button"
                          onClick={() => handleViewStudentSummary(item.student_id)}
                          className="font-bold text-slate-900 hover:text-blue-600 text-left cursor-pointer transition-colors"
                        >
                          {item.student_name}
                        </button>
                        <div className="text-[10px] text-slate-400 font-mono">{item.nis}</div>
                      </td>
                      <td className="py-2.5 px-3 font-semibold text-slate-700">
                        {item.class_name}
                      </td>
                      <td className="py-2.5 px-3">
                        <span className={`inline-block px-1.5 py-0.5 rounded text-[10px] font-semibold border ${getCategoryBadgeClass(item.violation_category)}`}>
                          {item.violation_category}
                        </span>
                      </td>
                      <td className="py-2.5 px-3">
                        <div className="font-semibold text-slate-800">
                          {item.violation_code && (
                            <span className="font-mono text-slate-500 mr-1.5">[{item.violation_code}]</span>
                          )}
                          {item.violation_name}
                        </div>
                        {item.notes && (
                          <div className="text-[10px] text-slate-500 mt-0.5 italic">
                            Catatan: {item.notes}
                          </div>
                        )}
                      </td>
                      <td className="py-2.5 px-3 text-center">
                        <span className="font-black text-rose-600 bg-rose-50 border border-rose-200 px-2 py-0.5 rounded text-xs">
                          +{item.points}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 text-slate-700 text-[11px]">
                        <span className="font-semibold">{getFollowUpLabel(item.follow_up)}</span>
                      </td>
                      <td className="py-2.5 px-3 text-center">
                        <span
                          className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold border ${
                            item.status === 'selesai'
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                              : 'bg-amber-50 text-amber-700 border-amber-200'
                          }`}
                        >
                          {item.status === 'selesai' ? 'Selesai' : 'Proses'}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 text-right">
                        {canDeleteViolation ? (
                          <button
                            type="button"
                            onClick={() => handleDeleteViolation(item.id)}
                            className="p-1 text-slate-400 hover:text-rose-600 rounded transition-colors cursor-pointer"
                            title="Hapus Pelanggaran"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        ) : (
                          <span className="text-slate-300 text-[11px]">-</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination Controls */}
            {violationsData.last_page > 1 && (
              <div className="p-3 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
                <div>
                  Menampilkan halaman {violationsData.current_page} dari {violationsData.last_page} ({violationsData.total} catatan)
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={currentPage <= 1}
                    onClick={() => setCurrentPage((p) => p - 1)}
                    className="px-2.5 py-1 rounded bg-slate-100 hover:bg-slate-200 disabled:opacity-40 cursor-pointer font-semibold"
                  >
                    Sebelumnya
                  </button>
                  <button
                    type="button"
                    disabled={currentPage >= violationsData.last_page}
                    onClick={() => setCurrentPage((p) => p + 1)}
                    className="px-2.5 py-1 rounded bg-slate-100 hover:bg-slate-200 disabled:opacity-40 cursor-pointer font-semibold"
                  >
                    Berikutnya
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* 3. Modal: Catat Pelanggaran Siswa */}
      {isRecordModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
            <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-rose-400" />
                <h3 className="font-bold text-sm">Catat Pelanggaran Siswa</h3>
              </div>
              <button
                type="button"
                onClick={() => setIsRecordModalOpen(false)}
                className="text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmitViolation} className="p-4 space-y-3.5 overflow-y-auto flex-1">
              {/* Row 1: Kelas & Siswa */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Kelas <span className="text-rose-500">*</span>
                  </label>
                  <select
                    value={formClassId}
                    onChange={(e) => setFormClassId(Number(e.target.value))}
                    className="w-full px-2.5 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden"
                  >
                    {classes.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Tanggal Kejadian <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="date"
                    value={formDate}
                    onChange={(e) => setFormDate(e.target.value)}
                    className="w-full px-2.5 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden"
                  />
                </div>
              </div>

              {/* Pilih Siswa */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Pilih Siswa <span className="text-rose-500">*</span>
                </label>
                {loadingStudents ? (
                  <div className="text-xs text-slate-400 italic">Memuat daftar siswa...</div>
                ) : (
                  <select
                    value={formStudentId || ''}
                    onChange={(e) => setFormStudentId(Number(e.target.value))}
                    required
                    className="w-full px-2.5 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden"
                  >
                    <option value="" disabled>-- Pilih Siswa --</option>
                    {formStudentList.map((st) => (
                      <option key={st.student_id} value={st.student_id}>
                        {st.full_name} ({st.nis})
                      </option>
                    ))}
                  </select>
                )}
              </div>

              {/* Quick Pick Buku Merah Rule */}
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-2.5">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-bold text-slate-800">
                    Pilih Aturan dari Buku Merah (Otomatis Isi)
                  </label>
                  <span className="text-[10px] text-blue-600 font-semibold">50 Aturan Standar</span>
                </div>

                <select
                  value={formSelectedRuleId || ''}
                  onChange={(e) => handleRuleSelect(e.target.value)}
                  className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-300 rounded-lg focus:outline-hidden"
                >
                  <option value="">-- Pilih dari Buku Merah SMAK Immanuel --</option>
                  {rules.map((r) => (
                    <option key={r.id} value={r.id}>
                      [{r.code}] {r.name.slice(0, 50)}... ({r.points} Poin)
                    </option>
                  ))}
                </select>
              </div>

              {/* Form Rule Override / Details */}
              <div className="grid grid-cols-3 gap-2.5">
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">Kategori</label>
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value)}
                    className="w-full px-2 py-1 text-xs bg-slate-50 border border-slate-200 rounded-lg"
                  >
                    {categories.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">Kode Aturan</label>
                  <input
                    type="text"
                    value={formRuleCode}
                    onChange={(e) => setFormRuleCode(e.target.value)}
                    placeholder="Contoh: DISP-01"
                    className="w-full px-2 py-1 text-xs font-mono uppercase bg-slate-50 border border-slate-200 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">Bobot Poin</label>
                  <input
                    type="number"
                    min={1}
                    max={100}
                    value={formPoints}
                    onChange={(e) => setFormPoints(Number(e.target.value))}
                    required
                    className="w-full px-2 py-1 text-xs font-bold text-rose-600 bg-slate-50 border border-slate-200 rounded-lg text-center"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Deskripsi / Kasus Pelanggaran <span className="text-rose-500">*</span>
                </label>
                <textarea
                  rows={2}
                  value={formViolationName}
                  onChange={(e) => setFormViolationName(e.target.value)}
                  placeholder="Keterangan tindakan yang melanggar tata tertib..."
                  required
                  className="w-full px-2.5 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden"
                />
              </div>

              {/* Tindak Lanjut & Status */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Tindak Lanjut / Sanksi
                  </label>
                  <select
                    value={formFollowUp}
                    onChange={(e) => setFormFollowUp(e.target.value as any)}
                    className="w-full px-2.5 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden"
                  >
                    <option value="nasihat">Nasihat & Pengarahan</option>
                    <option value="kerja_sosial">Kerja Sosial Sekolah</option>
                    <option value="guru_bk">Konseling Guru BK</option>
                    <option value="panggilan_ortu">Panggilan Orang Tua</option>
                    <option value="sp1">Surat Peringatan 1 (SP 1)</option>
                    <option value="sp2">Surat Peringatan 2 (SP 2)</option>
                    <option value="sp3">Surat Peringatan 3 (SP 3)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Status Pembinaan
                  </label>
                  <select
                    value={formStatus}
                    onChange={(e) => setFormStatus(e.target.value as any)}
                    className="w-full px-2.5 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden"
                  >
                    <option value="selesai">Selesai (Ditindaklanjuti)</option>
                    <option value="pembinaan">Dalam Pembinaan Aktif</option>
                    <option value="pending">Menunggu Tindak Lanjut</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Catatan Tambahan Guru
                </label>
                <input
                  type="text"
                  placeholder="Catatan hasil pembinaan atau kronologi singkat..."
                  value={formNotes}
                  onChange={(e) => setFormNotes(e.target.value)}
                  className="w-full px-2.5 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden"
                />
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsRecordModalOpen(false)}
                  className="px-3.5 py-1.5 text-xs font-semibold rounded-lg text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={savingViolation}
                  className="px-4 py-1.5 text-xs font-bold rounded-lg bg-rose-600 hover:bg-rose-700 text-white shadow-xs transition-colors flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  {savingViolation ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Menyimpan...</span>
                    </>
                  ) : (
                    <span>Simpan Pelanggaran</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 4. Modal: Portfolio Rekam Jejak Sikap Siswa */}
      {selectedStudentSummary && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-xl w-full shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
            <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
              <div>
                <h3 className="font-bold text-base text-white">
                  {selectedStudentSummary.student.full_name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedStudentSummary(null)}
                className="text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 space-y-4 overflow-y-auto flex-1 text-xs">
              {/* Student Metadata Card */}
              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 flex items-center justify-between gap-3">
                <div>
                  <div className="text-[11px] text-slate-500 font-mono">
                    NIS: {selectedStudentSummary.student.nis} - Kelas {selectedStudentSummary.student.class_name}
                  </div>
                  <div className="text-xs font-semibold text-slate-700 mt-0.5">
                    Wali Kelas: {selectedStudentSummary.student.homeroom_teacher_name || '-'}
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-[10px] text-slate-500 uppercase font-semibold">Total Poin Sikap</div>
                  <div className="text-2xl font-black text-rose-600">
                    {selectedStudentSummary.total_points} Poin
                  </div>
                  <div className="mt-0.5">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-rose-100 text-rose-800 border border-rose-200">
                      {selectedStudentSummary.counseling_level}
                    </span>
                  </div>
                </div>
              </div>

              {/* Attendance Mini Counters */}
              <div>
                <h4 className="font-bold text-slate-700 mb-1.5">Statistik Kehadiran Semester Ini</h4>
                <div className="grid grid-cols-6 gap-2 text-center">
                  <div className="bg-emerald-50 border border-emerald-200 p-2 rounded-lg">
                    <div className="font-bold text-emerald-800 text-sm">{selectedStudentSummary.attendance.hadir}</div>
                    <div className="text-[10px] text-emerald-600">Hadir</div>
                  </div>
                  <div className="bg-blue-50 border border-blue-200 p-2 rounded-lg">
                    <div className="font-bold text-blue-800 text-sm">{selectedStudentSummary.attendance.sakit}</div>
                    <div className="text-[10px] text-blue-600">Sakit</div>
                  </div>
                  <div className="bg-amber-50 border border-amber-200 p-2 rounded-lg">
                    <div className="font-bold text-amber-800 text-sm">{selectedStudentSummary.attendance.izin}</div>
                    <div className="text-[10px] text-amber-600">Izin</div>
                  </div>
                  <div className="bg-orange-50 border border-orange-200 p-2 rounded-lg">
                    <div className="font-bold text-orange-800 text-sm">{selectedStudentSummary.attendance.terlambat}</div>
                    <div className="text-[10px] text-orange-600">Telat</div>
                  </div>
                  <div className="bg-rose-50 border border-rose-200 p-2 rounded-lg">
                    <div className="font-bold text-rose-800 text-sm">{selectedStudentSummary.attendance.alpa}</div>
                    <div className="text-[10px] text-rose-600">Alpa</div>
                  </div>
                  <div className="bg-purple-50 border border-purple-200 p-2 rounded-lg">
                    <div className="font-bold text-purple-800 text-sm">{selectedStudentSummary.attendance.bolos}</div>
                    <div className="text-[10px] text-purple-600">Bolos</div>
                  </div>
                </div>
              </div>

              {/* Violations Chronology */}
              <div>
                <h4 className="font-bold text-slate-700 mb-1.5">
                  Riwayat Pelanggaran
                </h4>
                {selectedStudentSummary.violations.length === 0 ? (
                  <div className="py-6 text-center text-slate-400 bg-slate-50 rounded-xl border border-slate-200">
                    Tidak ada catatan pelanggaran.
                  </div>
                ) : (
                  <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden">
                    {selectedStudentSummary.violations.map((v: any) => (
                      <div key={v.id} className="p-3 bg-white flex items-start justify-between gap-3">
                        <div>
                          <div className="font-bold text-slate-900">
                            {v.violation_name}
                          </div>
                          <div className="text-[10px] text-slate-500 mt-0.5">
                            {v.date} - Kategori {v.violation_category} - {getFollowUpLabel(v.follow_up)}
                          </div>
                          {v.notes && (
                            <div className="text-[10px] text-slate-600 italic mt-1">
                              {v.notes}
                            </div>
                          )}
                        </div>
                        <div className="font-black text-rose-600 shrink-0 text-sm">
                          +{v.points}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="p-3 bg-slate-50 border-t border-slate-200 text-right">
              <button
                type="button"
                onClick={() => setSelectedStudentSummary(null)}
                className="px-4 py-1.5 bg-slate-900 text-white rounded-lg text-xs font-bold cursor-pointer"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
