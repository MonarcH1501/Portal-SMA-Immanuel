import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  X,
  BookOpen,
  GraduationCap,
  Save,
  CheckCircle2,
  AlertCircle,
  Search,
  ArrowRight,
  UserPlus,
} from 'lucide-react';
import {
  fetchClassCurriculum,
  syncClassSubjects,
  batchAssignClassTeachers,
  type ClassCurriculumData,
} from '../../services/academicService';

interface ClassCurriculumModalProps {
  isOpen: boolean;
  onClose: () => void;
  classId: number;
  className: string;
  classLevel?: string;
  onRefresh?: () => void;
  onOpenStudents?: (classId: number, className: string) => void;
}

// 8 Mapel Umum / Wajib SMA Kurikulum Merdeka
const COMMON_SUBJECT_CODES = [
  'PAK',
  'PKN',
  'BIND',
  'MAT',
  'SEJ',
  'PJOK',
  'SBK',
  'BING',
];

export const ClassCurriculumModal: React.FC<ClassCurriculumModalProps> = ({
  isOpen,
  onClose,
  classId,
  className,
  classLevel,
  onRefresh,
  onOpenStudents,
}) => {
  const [activeTab, setActiveTab] = useState<'subjects' | 'teachers'>('subjects');
  const [data, setData] = useState<ClassCurriculumData | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Step 1: Selected subject IDs
  const [selectedSubjectIds, setSelectedSubjectIds] = useState<number[]>([]);
  const [subjectSearch, setSubjectSearch] = useState('');

  // Step 2: Teacher assignments state: subjectId -> { teacher_id: number | null, kktp: number }
  const [teacherAssignments, setTeacherAssignments] = useState<
    Record<number, { teacher_id: number | null; kktp: number }>
  >({});

  const loadCurriculum = useCallback(async () => {
    try {
      setLoading(true);
      setMessage(null);
      const res = await fetchClassCurriculum(classId);
      setData(res);
      setSelectedSubjectIds(res.assigned_subject_ids);

      const map: Record<number, { teacher_id: number | null; kktp: number }> = {};
      res.assignments.forEach((a) => {
        map[a.subject_id] = {
          teacher_id: a.teacher_id,
          kktp: a.kktp || a.default_kktp || 70,
        };
      });
      setTeacherAssignments(map);
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message || 'Gagal memuat kurikulum kelas' });
    } finally {
      setLoading(false);
    }
  }, [classId]);

  useEffect(() => {
    if (isOpen) {
      loadCurriculum();
    }
  }, [isOpen, loadCurriculum]);

  const showMsg = (type: 'success' | 'error', text: string) => {
    setMessage({ type, text });
    setTimeout(() => setMessage(null), 3500);
  };

  const toggleSubject = (subId: number) => {
    setSelectedSubjectIds((prev) =>
      prev.includes(subId) ? prev.filter((id) => id !== subId) : [...prev, subId]
    );
  };

  const handleSelectCommonSubjects = () => {
    if (!data) return;
    const commonIds = data.all_subjects
      .filter((s) => COMMON_SUBJECT_CODES.includes(s.code))
      .map((s) => s.id);
    setSelectedSubjectIds((prev) => Array.from(new Set([...prev, ...commonIds])));
    showMsg('success', '8 Mapel Wajib berhasil ditambahkan.');
  };

  const handleSelectAllSubjects = () => {
    if (!data) return;
    setSelectedSubjectIds(data.all_subjects.map((s) => s.id));
    showMsg('success', 'Seluruh 16 mapel berhasil dipilih.');
  };

  const handleClearSubjects = () => {
    setSelectedSubjectIds([]);
  };

  const handleSaveSubjects = async (goToTeachers: boolean = false) => {
    try {
      setSubmitting(true);
      setMessage(null);
      const res = await syncClassSubjects(classId, selectedSubjectIds);
      showMsg('success', res.message || 'Mata pelajaran berhasil disimpan.');
      await loadCurriculum();
      if (onRefresh) onRefresh();
      if (goToTeachers) {
        setActiveTab('teachers');
      }
    } catch (err: any) {
      showMsg('error', err.message || 'Gagal menyimpan mata pelajaran.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleSaveTeachers = async () => {
    if (!data) return;
    try {
      setSubmitting(true);
      setMessage(null);
      const payload = Object.entries(teacherAssignments).map(([subIdStr, val]) => ({
        subject_id: Number(subIdStr),
        teacher_id: val.teacher_id,
        kktp: val.kktp,
      }));

      const res = await batchAssignClassTeachers(classId, payload);
      showMsg('success', res.message || 'Penugasan guru berhasil disimpan.');
      await loadCurriculum();
      if (onRefresh) onRefresh();
    } catch (err: any) {
      showMsg('error', err.message || 'Gagal menyimpan penugasan guru.');
    } finally {
      setSubmitting(false);
    }
  };

  const filteredAllSubjects = useMemo(() => {
    if (!data) return [];
    if (!subjectSearch.trim()) return data.all_subjects;
    const q = subjectSearch.toLowerCase();
    return data.all_subjects.filter(
      (s) => s.name.toLowerCase().includes(q) || s.code.toLowerCase().includes(q)
    );
  }, [data, subjectSearch]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50">
      <div className="bg-white border border-slate-300 max-w-3xl w-full flex flex-col max-h-[90vh] shadow-xl">
        {/* Header (Clean, Flat, IBM Carbon Style) */}
        <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between shrink-0 bg-white">
          <div className="flex items-center gap-2.5">
            <h2 className="text-sm font-bold text-slate-900">
              Kurikulum Kelas: {className}
            </h2>
            {classLevel && (
              <span className="px-2 py-0.5 bg-slate-100 text-slate-700 text-[11px] font-semibold border border-slate-200">
                Tingkat {classLevel}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Navigation Tabs */}
        <div className="px-5 border-b border-slate-200 flex items-center justify-between shrink-0 bg-slate-50">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setActiveTab('subjects')}
              className={`py-2.5 text-xs font-semibold border-b-2 transition-colors cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'subjects'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Mata Pelajaran ({selectedSubjectIds.length})</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('teachers')}
              className={`py-2.5 text-xs font-semibold border-b-2 transition-colors cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'teachers'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Guru Pengampu ({data?.assignments.length || 0})</span>
            </button>
          </div>

          {onOpenStudents && (
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenStudents(classId, className);
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 text-xs font-medium transition-colors cursor-pointer"
            >
              <UserPlus className="w-3.5 h-3.5 text-slate-600" />
              <span>Data Siswa Rombel</span>
            </button>
          )}
        </div>

        {/* Status Notification */}
        {message && (
          <div
            className={`mx-5 mt-3 p-2.5 text-xs font-medium flex items-center gap-2 border shrink-0 ${
              message.type === 'success'
                ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                : 'bg-rose-50 text-rose-800 border-rose-300'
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

        {/* Content Area */}
        {loading ? (
          <div className="p-12 text-center text-xs font-semibold text-slate-500">
            Memuat kurikulum kelas...
          </div>
        ) : !data ? (
          <div className="p-12 text-center text-xs font-semibold text-rose-500">
            Gagal memuat data kurikulum.
          </div>
        ) : (
          <div className="flex-1 overflow-hidden flex flex-col">
            {/* STEP 1: PILIH MAPEL KELAS */}
            {activeTab === 'subjects' && (
              <div className="p-5 flex-1 flex flex-col min-h-0 overflow-hidden space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3 shrink-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-semibold text-slate-700">Pilih Cepat:</span>
                    <button
                      type="button"
                      onClick={handleSelectCommonSubjects}
                      className="px-2.5 py-1 bg-white hover:bg-slate-50 text-slate-700 text-xs font-medium border border-slate-300 transition-colors cursor-pointer"
                    >
                      + Mapel Wajib
                    </button>
                    <button
                      type="button"
                      onClick={handleSelectAllSubjects}
                      className="px-2.5 py-1 bg-white hover:bg-slate-50 text-slate-700 text-xs font-medium border border-slate-300 transition-colors cursor-pointer"
                    >
                      Pilih Semua
                    </button>
                    <button
                      type="button"
                      onClick={handleClearSubjects}
                      className="px-2.5 py-1 text-slate-500 hover:text-slate-800 text-xs font-medium transition-colors cursor-pointer"
                    >
                      Kosongkan
                    </button>
                  </div>

                  {/* Search Bar */}
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Cari mapel..."
                      value={subjectSearch}
                      onChange={(e) => setSubjectSearch(e.target.value)}
                      className="pl-7 pr-3 py-1 bg-white border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-blue-600 w-48"
                    />
                  </div>
                </div>

                {/* Subjects Grid */}
                <div className="flex-1 overflow-y-auto border border-slate-200 p-3 bg-slate-50">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {filteredAllSubjects.map((sub) => {
                      const isChecked = selectedSubjectIds.includes(sub.id);
                      const isCommon = COMMON_SUBJECT_CODES.includes(sub.code);

                      return (
                        <div
                          key={sub.id}
                          onClick={() => toggleSubject(sub.id)}
                          className={`p-2.5 border transition-colors cursor-pointer flex items-center justify-between ${
                            isChecked
                              ? 'bg-blue-50/50 border-blue-300'
                              : 'bg-white border-slate-200 hover:bg-slate-50 opacity-70'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => {}}
                              className="w-4 h-4 text-blue-600 border-slate-300 rounded-none focus:ring-blue-500 cursor-pointer"
                            />
                            <div>
                              <div className="font-semibold text-xs text-slate-900 flex items-center gap-1.5">
                                <span>{sub.name}</span>
                                <span className="font-mono text-[10px] text-blue-700 bg-blue-50 px-1 font-bold">
                                  {sub.code}
                                </span>
                              </div>
                              <div className="text-[10px] text-slate-500 mt-0.5">
                                KKTP: {sub.default_kktp} {isCommon && '• Wajib'}
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Footer Actions */}
                <div className="pt-2 flex items-center justify-between border-t border-slate-200 shrink-0">
                  <div className="text-xs text-slate-600">
                    Terpilih: <strong className="font-semibold text-slate-900">{selectedSubjectIds.length}</strong> mapel
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={submitting}
                      onClick={() => handleSaveSubjects(false)}
                      className="px-3.5 py-1.5 bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 text-xs font-semibold transition-colors cursor-pointer"
                    >
                      {submitting ? 'Menyimpan...' : 'Simpan Mapel'}
                    </button>

                    <button
                      type="button"
                      disabled={submitting}
                      onClick={() => handleSaveSubjects(true)}
                      className="flex items-center gap-1.5 px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors cursor-pointer"
                    >
                      <span>Simpan & Lanjut ke Guru</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 2: PLOT GURU PENGAMPU */}
            {activeTab === 'teachers' && (
              <div className="p-5 flex-1 flex flex-col min-h-0 overflow-hidden space-y-3">
                <div className="flex items-center justify-between shrink-0">
                  <div className="text-xs font-semibold text-slate-700">
                    Plotting Guru Pengampu
                  </div>

                  <button
                    type="button"
                    disabled={submitting || data.assignments.length === 0}
                    onClick={handleSaveTeachers}
                    className="flex items-center gap-1.5 px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>{submitting ? 'Menyimpan...' : 'Simpan Penugasan'}</span>
                  </button>
                </div>

                {/* Assignments Table */}
                <div className="flex-1 overflow-y-auto border border-slate-200">
                  {data.assignments.length === 0 ? (
                    <div className="py-12 text-center text-xs text-slate-400 italic">
                      Belum ada mata pelajaran yang dipilih. Silakan kembali ke tab Mata Pelajaran.
                    </div>
                  ) : (
                    <table className="w-full text-left text-xs border-collapse">
                      <thead className="bg-slate-50 text-slate-700 border-b border-slate-200 font-semibold sticky top-0 z-10">
                        <tr>
                          <th className="py-2 px-3 w-10 text-center">No</th>
                          <th className="py-2 px-3 w-16">Kode</th>
                          <th className="py-2 px-3">Mata Pelajaran</th>
                          <th className="py-2 px-3 min-w-[240px]">Guru Pengampu</th>
                          <th className="py-2 px-3 w-20 text-center">KKTP</th>
                          <th className="py-2 px-3 w-24 text-center">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-slate-700">
                        {data.assignments.map((a, idx) => {
                          const currentTeacherId = teacherAssignments[a.subject_id]?.teacher_id ?? a.teacher_id;
                          const currentKktp = teacherAssignments[a.subject_id]?.kktp ?? a.kktp ?? 70;
                          const hasTeacher = Boolean(currentTeacherId);

                          return (
                            <tr key={a.subject_id} className="hover:bg-slate-50 transition-colors">
                              <td className="py-2 px-3 text-center text-slate-400 font-mono">{idx + 1}</td>
                              <td className="py-2 px-3 font-mono font-bold text-blue-700">{a.subject_code}</td>
                              <td className="py-2 px-3 font-semibold text-slate-900">{a.subject_name}</td>
                              <td className="py-2 px-3">
                                <select
                                  value={currentTeacherId || ''}
                                  onChange={(e) => {
                                    const val = e.target.value === '' ? null : Number(e.target.value);
                                    setTeacherAssignments((prev) => ({
                                      ...prev,
                                      [a.subject_id]: {
                                        teacher_id: val,
                                        kktp: currentKktp,
                                      },
                                    }));
                                  }}
                                  className={`w-full px-2 py-1 border text-xs font-medium cursor-pointer ${
                                    hasTeacher
                                      ? 'bg-white border-slate-300 text-slate-900 focus:outline-none focus:border-blue-600'
                                      : 'bg-amber-50/40 border-amber-300 text-amber-900 focus:outline-none focus:border-amber-600'
                                  }`}
                                >
                                  <option value="">-- Pilih Guru --</option>
                                  {data.all_teachers.map((t) => (
                                    <option key={t.id} value={t.id}>
                                      {t.name} {t.nip ? `(${t.nip})` : ''}
                                    </option>
                                  ))}
                                </select>
                              </td>
                              <td className="py-2 px-3 text-center">
                                <input
                                  type="number"
                                  min="50"
                                  max="100"
                                  value={currentKktp}
                                  onChange={(e) => {
                                    const val = Number(e.target.value);
                                    setTeacherAssignments((prev) => ({
                                      ...prev,
                                      [a.subject_id]: {
                                        teacher_id: currentTeacherId,
                                        kktp: val,
                                      },
                                    }));
                                  }}
                                  className="w-14 px-1.5 py-1 text-center border border-slate-300 text-xs font-mono font-semibold text-slate-900 focus:outline-none focus:border-blue-600"
                                />
                              </td>
                              <td className="py-2 px-3 text-center">
                                {hasTeacher ? (
                                  <span className="inline-block px-1.5 py-0.5 bg-emerald-50 text-emerald-700 font-semibold text-[10px] border border-emerald-200">
                                    Aktif
                                  </span>
                                ) : (
                                  <span className="inline-block px-1.5 py-0.5 bg-amber-50 text-amber-700 font-semibold text-[10px] border border-amber-200">
                                    Kosong
                                  </span>
                                )}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  )}
                </div>

                {/* Footer Action */}
                <div className="pt-2 flex items-center justify-between border-t border-slate-200 shrink-0">
                  <button
                    type="button"
                    onClick={() => setActiveTab('subjects')}
                    className="px-3 py-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
                  >
                    ← Kembali ke Mapel
                  </button>

                  <button
                    type="button"
                    disabled={submitting || data.assignments.length === 0}
                    onClick={handleSaveTeachers}
                    className="px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>{submitting ? 'Menyimpan...' : 'Simpan Penugasan'}</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
