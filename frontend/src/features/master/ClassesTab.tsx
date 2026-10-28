import React, { useState, useMemo } from 'react';
import { Search, Plus, Edit2, Trash2, Users, BookOpen } from 'lucide-react';
import type { MasterClass, MasterUser } from '../../services/masterService';
import { ClassModal } from './ClassModal';
import { ClassStudentsModal } from '../gradebook/ClassStudentsModal';
import { ClassCurriculumModal } from '../academic/ClassCurriculumModal';
import { usePagination } from '../../hooks/usePagination';
import { Pagination } from '../../components/Pagination';
import { formatClassLevel, getLevelColorStyle } from '../../utils/classLevel';

interface ClassesTabProps {
  classes: MasterClass[];
  users: MasterUser[];
  onSaveClass: (id: number | null, form: any) => Promise<void>;
  onDeleteClass: (id: number) => Promise<void>;
  onRefresh?: () => void;
}

export const ClassesTab: React.FC<ClassesTabProps> = ({
  classes,
  users,
  onSaveClass,
  onDeleteClass,
  onRefresh,
}) => {
  const [classSearch, setClassSearch] = useState('');
  const [levelFilter, setLevelFilter] = useState<'all' | 'X' | 'XI' | 'XII'>('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<MasterClass | null>(null);
  
  // Student management modal state
  const [managingClass, setManagingClass] = useState<MasterClass | null>(null);
  // Curriculum (Mapel & Guru) modal state
  const [managingCurriculumClass, setManagingCurriculumClass] = useState<MasterClass | null>(null);

  const filteredClasses = useMemo(() => {
    return classes.filter((c) => {
      if (levelFilter !== 'all' && c.level !== levelFilter) {
        return false;
      }
      if (classSearch.trim()) {
        const q = classSearch.toLowerCase();
        const matchesName = c.name.toLowerCase().includes(q);
        const matchesLevel = c.level.toLowerCase().includes(q);
        const matchesJurusan = (c.jurusan || '').toLowerCase().includes(q);
        const matchesWali = (c.homeroom_teacher_name || '').toLowerCase().includes(q);
        return matchesName || matchesLevel || matchesJurusan || matchesWali;
      }
      return true;
    });
  }, [classes, levelFilter, classSearch]);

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

  const handleOpenAdd = () => {
    setEditingItem(null);
    setModalOpen(true);
  };

  const handleOpenEdit = (cls: MasterClass) => {
    setEditingItem(cls);
    setModalOpen(true);
  };

  const handleSave = async (form: any) => {
    await onSaveClass(editingItem ? editingItem.id : null, form);
    setModalOpen(false);
    if (onRefresh) onRefresh();
  };

  return (
    <div className="bg-white border border-slate-200 space-y-0">
      {/* Search and Filters Toolbar */}
      <div className="p-3.5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 bg-slate-50">
        <div className="flex flex-wrap items-center gap-2">
          {/* Level Filter Tabs */}
          <div className="flex items-center bg-white border border-slate-300">
            {(['all', 'X', 'XI', 'XII'] as const).map((lvl) => {
              const isActive = levelFilter === lvl;
              const activeClass =
                lvl === 'all'
                  ? 'bg-slate-800 text-white'
                  : lvl === 'X'
                  ? 'bg-blue-600 text-white'
                  : lvl === 'XI'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-purple-600 text-white';

              const hoverClass =
                lvl === 'all'
                  ? 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  : lvl === 'X'
                  ? 'text-blue-700 hover:bg-blue-50 hover:text-blue-900'
                  : lvl === 'XI'
                  ? 'text-emerald-700 hover:bg-emerald-50 hover:text-emerald-900'
                  : 'text-purple-700 hover:bg-purple-50 hover:text-purple-900';

              return (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setLevelFilter(lvl)}
                  className={`px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                    isActive ? activeClass : hoverClass
                  }`}
                >
                  {lvl === 'all' ? 'Semua' : `Kelas ${formatClassLevel(lvl)}`}
                </button>
              );
            })}
          </div>

          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Cari kelas, jurusan, wali..."
              value={classSearch}
              onChange={(e) => setClassSearch(e.target.value)}
              className="w-56 pl-7 pr-3 py-1 bg-white border border-slate-300 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-600"
            />
          </div>
        </div>

        <button
          type="button"
          onClick={handleOpenAdd}
          className="flex items-center gap-1.5 px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Tambah Kelas</span>
        </button>
      </div>

      {/* Classes Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead className="bg-slate-50 text-slate-700 border-b border-slate-200 font-bold uppercase tracking-wider text-[11px]">
            <tr>
              <th className="py-3 px-4 w-12 text-center">No</th>
              <th className="py-3 px-4">Nama Kelas</th>
              <th className="py-3 px-4 text-center w-24">Tingkat</th>
              <th className="py-3 px-4">Peminatan / Jurusan</th>
              <th className="py-3 px-4">Wali Kelas</th>
              <th className="py-3 px-4 text-center w-28">Jumlah Siswa</th>
              <th className="py-3 px-4 text-center w-36">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-700">
            {filteredClasses.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-8 text-center text-slate-400 font-medium italic">
                  Tidak ada kelas yang sesuai dengan pencarian atau filter.
                </td>
              </tr>
            ) : (
              paginatedClasses.map((c, idx) => (
                <tr key={c.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-3 px-4 text-center font-mono text-slate-400">
                    {(currentPage - 1) * pageSize + idx + 1}
                  </td>
                  <td className="py-3 px-4 font-black text-slate-900 text-sm">
                    Kelas {c.name}
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className={`px-2.5 py-0.5 rounded text-[11px] font-black border ${
                      getLevelColorStyle(c.level).badgeLight
                    }`}>
                      {formatClassLevel(c.level)}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="inline-block px-2.5 py-0.5 bg-slate-100 rounded text-slate-800 text-[11px] font-semibold border border-slate-200">
                      {c.jurusan || 'Umum / Kurnas'}
                    </span>
                  </td>
                  <td className="py-3 px-4 font-medium text-slate-800">
                    {c.homeroom_teacher_name ? (
                      <span className="font-semibold text-slate-900">{c.homeroom_teacher_name}</span>
                    ) : (
                      <span className="text-slate-400 italic font-normal">Belum diplot</span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-center font-mono font-bold text-slate-800 text-xs">
                    {c.total_students} Siswa
                  </td>
                  <td className="py-3 px-4 text-center">
                    <div className="flex items-center justify-center gap-1.5">
                      {/* Manage Curriculum & Teachers button */}
                      <button
                        type="button"
                        onClick={() => setManagingCurriculumClass(c)}
                        className="flex items-center gap-1 px-2.5 py-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-md font-bold text-[11px] transition-colors cursor-pointer border border-indigo-200"
                        title="Atur Mapel & Guru"
                      >
                        <BookOpen className="w-3 h-3" />
                        <span>Mapel</span>
                      </button>

                      {/* Manage Students button */}
                      <button
                        type="button"
                        onClick={() => setManagingClass(c)}
                        className="flex items-center gap-1 px-2.5 py-1 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-md font-bold text-[11px] transition-colors cursor-pointer border border-blue-200"
                        title="Data Siswa"
                      >
                        <Users className="w-3 h-3" />
                        <span>Siswa</span>
                      </button>

                      {/* Edit Class */}
                      <button
                        type="button"
                        onClick={() => handleOpenEdit(c)}
                        className="p-1.5 text-slate-500 hover:text-blue-700 hover:bg-blue-50 rounded-md transition-colors cursor-pointer"
                        title="Edit Data Kelas"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>

                      {/* Delete Class */}
                      <button
                        type="button"
                        onClick={() => onDeleteClass(c.id)}
                        className="p-1.5 text-slate-500 hover:text-rose-700 hover:bg-rose-50 rounded-md transition-colors cursor-pointer"
                        title="Hapus Kelas"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
        <Pagination
          currentPage={currentPage}
          totalItems={totalItems}
          pageSize={pageSize}
          onPageChange={setCurrentPage}
          onPageSizeChange={setPageSize}
          itemLabel="kelas"
        />
      </div>

      {/* Class Create/Edit Modal */}
      {modalOpen && (
        <ClassModal
          isOpen={true}
          editingItem={editingItem}
          users={users}
          onClose={() => setModalOpen(false)}
          onSave={handleSave}
        />
      )}

      {/* Class Curriculum (Pilih Mapel & Plot Guru) Modal */}
      {managingCurriculumClass && (
        <ClassCurriculumModal
          isOpen={true}
          onClose={() => setManagingCurriculumClass(null)}
          classId={managingCurriculumClass.id}
          className={managingCurriculumClass.name}
          classLevel={managingCurriculumClass.level}
          onRefresh={() => {
            if (onRefresh) onRefresh();
          }}
          onOpenStudents={(cid) => {
            const found = classes.find((cl) => cl.id === cid) || managingCurriculumClass;
            setManagingCurriculumClass(null);
            setManagingClass(found);
          }}
        />
      )}

      {/* Class Students Management Modal */}
      {managingClass && (
        <ClassStudentsModal
          isOpen={true}
          onClose={() => setManagingClass(null)}
          classId={managingClass.id}
          className={managingClass.name}
          onRefresh={() => {
            if (onRefresh) onRefresh();
          }}
        />
      )}
    </div>
  );
};
