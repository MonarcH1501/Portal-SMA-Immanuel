import React, { useState, useMemo } from 'react';
import {
  Users,
  Search,
  CheckCircle2,
  AlertCircle,
  Save,
  ShieldAlert,
} from 'lucide-react';
import {
  updateHomeroomTeacherApi,
  batchUpdateHomeroomApi,
} from '../../services/academicService';
import { usePagination } from '../../hooks/usePagination';
import { Pagination } from '../../components/Pagination';
import { formatClassLevel, getLevelColorStyle } from '../../utils/classLevel';

interface HomeroomClassItem {
  id: number;
  name: string;
  level: string;
  unit: string;
  jurusan?: string;
  academic_year_id?: number;
  academic_year?: string;
  homeroom_teacher_id?: number | null;
  homeroom_teacher_name?: string | null;
  total_students?: number;
}

interface HomeroomTeacherItem {
  id: number;
  name: string;
  email: string;
  role: string;
  nip: string | null;
}

interface HomeroomAssignmentTabProps {
  classes: HomeroomClassItem[];
  teachers: HomeroomTeacherItem[];
  academicYears?: Array<{ id: number; code: string; semester: string; is_active: boolean }>;
  onRefresh: () => void;
}

export const HomeroomAssignmentTab: React.FC<HomeroomAssignmentTabProps> = ({
  classes,
  teachers,
  academicYears = [],
  onRefresh,
}) => {
  const [selectedYearId, setSelectedYearId] = useState<number | 'all'>('all');
  const [levelFilter, setLevelFilter] = useState<'all' | 'X' | 'XI' | 'XII'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Track local edits: classId -> teacherId | null
  const [localAssignments, setLocalAssignments] = useState<Record<number, number | null>>({});
  const [savingClassId, setSavingClassId] = useState<number | null>(null);
  const [isSavingAll, setIsSavingAll] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Initialize or get current teacher for class
  const getAssignedTeacherId = (c: HomeroomClassItem): number | null => {
    if (localAssignments[c.id] !== undefined) {
      return localAssignments[c.id];
    }
    return c.homeroom_teacher_id ?? null;
  };

  // Map of teacherId -> array of class names they are currently assigned to (across local state)
  const teacherAssignmentsMap = useMemo(() => {
    const map = new Map<number, string[]>();
    classes.forEach((c) => {
      const assignedId = getAssignedTeacherId(c);
      if (assignedId) {
        const currentList = map.get(assignedId) || [];
        currentList.push(c.name);
        map.set(assignedId, currentList);
      }
    });
    return map;
  }, [classes, localAssignments]);

  // Has unsaved changes
  const unsavedCount = useMemo(() => {
    return Object.keys(localAssignments).filter((classIdStr) => {
      const cid = Number(classIdStr);
      const original = classes.find((c) => c.id === cid)?.homeroom_teacher_id ?? null;
      return localAssignments[cid] !== original;
    }).length;
  }, [classes, localAssignments]);

  // Filtered classes
  const filteredClasses = useMemo(() => {
    return classes.filter((c) => {
      if (selectedYearId !== 'all' && c.academic_year_id !== selectedYearId) {
        return false;
      }
      if (levelFilter !== 'all' && c.level !== levelFilter) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const teacherName = (
          teachers.find((t) => t.id === getAssignedTeacherId(c))?.name ||
          c.homeroom_teacher_name ||
          ''
        ).toLowerCase();
        const className = c.name.toLowerCase();
        const jurusan = (c.jurusan || '').toLowerCase();
        return className.includes(q) || teacherName.includes(q) || jurusan.includes(q);
      }
      return true;
    });
  }, [classes, selectedYearId, levelFilter, searchQuery, localAssignments, teachers]);

  const {
    currentPage,
    pageSize,
    totalItems,
    paginatedData: paginatedClasses,
    setCurrentPage,
    setPageSize,
  } = usePagination({
    data: filteredClasses,
    initialPageSize: 10,
  });

  // Stats
  const stats = useMemo(() => {
    let assigned = 0;
    let unassigned = 0;
    classes.forEach((c) => {
      if (getAssignedTeacherId(c)) {
        assigned++;
      } else {
        unassigned++;
      }
    });
    return { total: classes.length, assigned, unassigned };
  }, [classes, localAssignments]);

  const handleSelectTeacher = (classId: number, teacherIdStr: string) => {
    const teacherId = teacherIdStr === '' ? null : Number(teacherIdStr);
    setLocalAssignments((prev) => ({
      ...prev,
      [classId]: teacherId,
    }));
  };

  const handleSaveSingle = async (classItem: HomeroomClassItem) => {
    const teacherId = getAssignedTeacherId(classItem);
    try {
      setSavingClassId(classItem.id);
      setStatusMsg(null);
      const res = await updateHomeroomTeacherApi(classItem.id, teacherId);
      setStatusMsg({ type: 'success', text: res.message || 'Wali kelas berhasil diperbarui.' });
      
      // Clean local edit for this class
      setLocalAssignments((prev) => {
        const copy = { ...prev };
        delete copy[classItem.id];
        return copy;
      });
      onRefresh();
    } catch (err: any) {
      setStatusMsg({ type: 'error', text: err.message || 'Gagal menyimpan wali kelas.' });
    } finally {
      setSavingClassId(null);
    }
  };

  const handleSaveAll = async () => {
    const changes: Array<{ class_id: number; homeroom_teacher_id: number | null }> = [];
    Object.keys(localAssignments).forEach((classIdStr) => {
      const cid = Number(classIdStr);
      const original = classes.find((c) => c.id === cid)?.homeroom_teacher_id ?? null;
      if (localAssignments[cid] !== original) {
        changes.push({
          class_id: cid,
          homeroom_teacher_id: localAssignments[cid],
        });
      }
    });

    if (changes.length === 0) return;

    try {
      setIsSavingAll(true);
      setStatusMsg(null);
      const res = await batchUpdateHomeroomApi(changes);
      setStatusMsg({ type: 'success', text: res.message || 'Semua perubahan wali kelas berhasil disimpan!' });
      setLocalAssignments({});
      onRefresh();
    } catch (err: any) {
      setStatusMsg({ type: 'error', text: err.message || 'Gagal menyimpan batch wali kelas.' });
    } finally {
      setIsSavingAll(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs flex items-center justify-between">
          <div>
            <div className="text-xs font-semibold text-slate-500">Total Rombel</div>
            <div className="text-2xl font-black text-slate-900 mt-0.5">{stats.total}</div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center font-bold">
            <Users className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs flex items-center justify-between">
          <div>
            <div className="text-xs font-semibold text-emerald-600">Terisi</div>
            <div className="text-2xl font-black text-emerald-700 mt-0.5">{stats.assigned}</div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs flex items-center justify-between">
          <div>
            <div className="text-xs font-semibold text-amber-600">Belum Diplot</div>
            <div className="text-2xl font-black text-amber-700 mt-0.5">{stats.unassigned}</div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
            <AlertCircle className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Status Alert */}
      {statusMsg && (
        <div
          className={`p-3.5 rounded-xl text-xs font-semibold flex items-center space-x-2 border ${
            statusMsg.type === 'success'
              ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
              : 'bg-rose-50 text-rose-800 border-rose-200'
          }`}
        >
          {statusMsg.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
          )}
          <span>{statusMsg.text}</span>
        </div>
      )}

      {/* Filter & Toolbar */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {/* Level Tabs */}
            <div className="flex items-center bg-slate-100 p-1 rounded-lg">
              {(['all', 'X', 'XI', 'XII'] as const).map((lvl) => {
                const isActive = levelFilter === lvl;
                const activeClass =
                  lvl === 'all'
                    ? 'bg-white text-slate-800 shadow-2xs'
                    : lvl === 'X'
                    ? 'bg-blue-600 text-white shadow-2xs'
                    : lvl === 'XI'
                    ? 'bg-emerald-600 text-white shadow-2xs'
                    : 'bg-purple-600 text-white shadow-2xs';

                const hoverClass =
                  lvl === 'all'
                    ? 'text-slate-600 hover:text-slate-900'
                    : lvl === 'X'
                    ? 'text-blue-700 hover:bg-blue-50'
                    : lvl === 'XI'
                    ? 'text-emerald-700 hover:bg-emerald-50'
                    : 'text-purple-700 hover:bg-purple-50';

                return (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setLevelFilter(lvl)}
                    className={`px-3 py-1 rounded-md text-xs font-bold transition-all cursor-pointer ${
                      isActive ? activeClass : hoverClass
                    }`}
                  >
                    {lvl === 'all' ? 'Semua Tingkat' : `Kelas ${formatClassLevel(lvl)}`}
                  </button>
                );
              })}
            </div>

            {/* Academic Year Filter */}
            {academicYears.length > 0 && (
              <select
                value={selectedYearId}
                onChange={(e) => setSelectedYearId(e.target.value === 'all' ? 'all' : Number(e.target.value))}
                className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 focus:outline-hidden focus:border-blue-500 cursor-pointer"
              >
                <option value="all">Semua T.A.</option>
                {academicYears.map((ay) => (
                  <option key={ay.id} value={ay.id}>
                    T.A. {ay.code} {ay.is_active ? '(Aktif)' : ''}
                  </option>
                ))}
              </select>
            )}

            {/* Search Box */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Cari kelas, wali kelas, peminatan..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-900 placeholder:text-slate-400 focus:outline-hidden focus:border-blue-500 w-56"
              />
            </div>
          </div>

          {/* Batch Save Action */}
          <div className="flex items-center gap-2">
            {unsavedCount > 0 && (
              <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200">
                {unsavedCount} Perubahan Belum Disimpan
              </span>
            )}
            <button
              type="button"
              onClick={handleSaveAll}
              disabled={unsavedCount === 0 || isSavingAll}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all shadow-xs cursor-pointer ${
                unsavedCount > 0
                  ? 'bg-blue-600 hover:bg-blue-700 text-white'
                  : 'bg-slate-100 text-slate-400 cursor-not-allowed'
              }`}
            >
              <Save className="w-3.5 h-3.5" />
              <span>{isSavingAll ? 'Menyimpan...' : 'Simpan Semua Perubahan'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Classes Table */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-2xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead className="bg-slate-50 text-slate-700 border-b border-slate-200 font-bold uppercase tracking-wider text-[11px]">
              <tr>
                <th className="py-3 px-4 w-12 text-center">No</th>
                <th className="py-3 px-4 w-28">Nama Kelas</th>
                <th className="py-3 px-4 w-20 text-center">Tingkat</th>
                <th className="py-3 px-4">Peminatan / Jurusan</th>
                <th className="py-3 px-4 text-center w-28">Jumlah Siswa</th>
                <th className="py-3 px-4 min-w-[280px]">Penugasan Wali Kelas</th>
                <th className="py-3 px-4 text-center w-28">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filteredClasses.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-slate-400 font-medium italic">
                    Tidak ada rombel kelas yang cocok dengan filter.
                  </td>
                </tr>
              ) : (
                paginatedClasses.map((c, idx) => {
                  const assignedTeacherId = getAssignedTeacherId(c);
                  const isModified = localAssignments[c.id] !== undefined && localAssignments[c.id] !== (c.homeroom_teacher_id ?? null);
                  const isSavingThis = savingClassId === c.id;

                  // Check if this teacher is assigned to other classes
                  const otherAssignments = assignedTeacherId
                    ? (teacherAssignmentsMap.get(assignedTeacherId) || []).filter((name) => name !== c.name)
                    : [];

                  return (
                    <tr
                      key={c.id}
                      className={`transition-colors ${
                        isModified ? 'bg-amber-50/40 hover:bg-amber-50/70' : 'hover:bg-slate-50'
                      }`}
                    >
                      <td className="py-3 px-4 text-center font-mono text-slate-400">
                        {(currentPage - 1) * pageSize + idx + 1}
                      </td>
                      <td className="py-3 px-4 font-black text-slate-900 text-sm">
                        Kelas {c.name}
                      </td>
                      <td className="py-3 px-4 text-center">
                        <span className={`px-2 py-0.5 rounded text-[11px] font-black border ${
                          getLevelColorStyle(c.level).badgeLight
                        }`}>
                          {formatClassLevel(c.level)}
                        </span>
                      </td>
                      <td className="py-3 px-4 font-medium text-slate-700">
                        <span className="inline-block px-2 py-0.5 bg-slate-100 rounded text-slate-800 text-[11px] font-semibold border border-slate-200">
                          {c.jurusan || 'Umum / Kurnas'}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-center font-bold text-slate-800 font-mono">
                        {c.total_students ?? 0} Siswa
                      </td>
                      <td className="py-3 px-4">
                        <div className="space-y-1.5">
                          <select
                            value={assignedTeacherId ?? ''}
                            onChange={(e) => handleSelectTeacher(c.id, e.target.value)}
                            className={`w-full px-2.5 py-1.5 border rounded-lg text-xs font-semibold focus:outline-hidden cursor-pointer ${
                              isModified
                                ? 'border-amber-400 bg-amber-50/60 text-slate-900 focus:border-amber-500'
                                : assignedTeacherId
                                ? 'border-slate-300 bg-white text-slate-900 focus:border-blue-500'
                                : 'border-dashed border-slate-300 bg-slate-50 text-slate-400 focus:border-blue-500'
                            }`}
                          >
                            <option value="">-- Belum Ditentukan (Kosong) --</option>
                            {teachers.map((t) => (
                              <option key={t.id} value={t.id}>
                                {t.name} {t.nip ? `(NIP: ${t.nip})` : ''}
                              </option>
                            ))}
                          </select>

                          {/* Warning if teacher assigned to multiple classes */}
                          {otherAssignments.length > 0 && (
                            <div className="flex items-center gap-1 text-[11px] font-bold text-amber-700 bg-amber-100/70 px-2 py-0.5 rounded border border-amber-300/60">
                              <ShieldAlert className="w-3 h-3 shrink-0" />
                              <span>Perhatian: Guru ini juga diplot di Kelas {otherAssignments.join(', ')}</span>
                            </div>
                          )}

                          {isModified && (
                            <div className="text-[10px] font-bold text-amber-700 flex items-center gap-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 inline-block animate-pulse"></span>
                              <span>Perubahan belum disimpan</span>
                            </div>
                          )}
                        </div>
                      </td>
                      <td className="py-3 px-4 text-center">
                        <button
                          type="button"
                          onClick={() => handleSaveSingle(c)}
                          disabled={!isModified || isSavingThis}
                          className={`flex items-center justify-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold transition-all shadow-2xs w-full cursor-pointer ${
                            isModified
                              ? 'bg-blue-600 hover:bg-blue-700 text-white'
                              : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                          }`}
                        >
                          <Save className="w-3 h-3" />
                          <span>{isSavingThis ? '...' : 'Simpan'}</span>
                        </button>
                      </td>
                    </tr>
                  );
                })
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
          itemLabel="kelas"
        />
      </div>
    </div>
  );
};
