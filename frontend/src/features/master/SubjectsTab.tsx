import React, { useState } from 'react';
import { Search, Plus, Edit2, Trash2 } from 'lucide-react';
import type { MasterSubject } from '../../services/masterService';
import { SubjectModal } from './SubjectModal';
import { usePagination } from '../../hooks/usePagination';
import { Pagination } from '../../components/Pagination';

interface SubjectsTabProps {
  subjects: MasterSubject[];
  onSaveSubject: (id: number | null, form: any) => Promise<void>;
  onDeleteSubject: (id: number) => Promise<void>;
}

export const SubjectsTab: React.FC<SubjectsTabProps> = ({
  subjects,
  onSaveSubject,
  onDeleteSubject,
}) => {
  const [subjectSearch, setSubjectSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<MasterSubject | null>(null);

  const filteredSubjects = subjects.filter(
    (s) =>
      s.name.toLowerCase().includes(subjectSearch.toLowerCase()) ||
      s.code.toLowerCase().includes(subjectSearch.toLowerCase())
  );

  const {
    currentPage,
    pageSize,
    totalItems,
    paginatedData: paginatedSubjects,
    setCurrentPage,
    setPageSize,
  } = usePagination({
    data: filteredSubjects,
    initialPageSize: 10,
  });

  const handleOpenAdd = () => {
    setEditingItem(null);
    setModalOpen(true);
  };

  const handleOpenEdit = (subject: MasterSubject) => {
    setEditingItem(subject);
    setModalOpen(true);
  };

  const handleSave = async (form: any) => {
    await onSaveSubject(editingItem ? editingItem.id : null, form);
    setModalOpen(false);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
      <div className="p-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3 bg-slate-50/50">
        <div className="relative flex-1 max-w-xs">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari kode atau nama mapel..."
            value={subjectSearch}
            onChange={(e) => setSubjectSearch(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 bg-white border border-slate-200 rounded-md text-xs text-slate-900 placeholder:text-slate-400 focus:outline-hidden focus:border-blue-500"
          />
        </div>

        <button
          type="button"
          onClick={handleOpenAdd}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-md text-xs font-semibold shadow-xs transition-colors cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Tambah Mata Pelajaran</span>
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead className="bg-slate-50 text-slate-700 border-b border-slate-200 font-semibold">
            <tr>
              <th className="py-2.5 px-4 w-12 text-center">No</th>
              <th className="py-2.5 px-4 w-28">Kode Mapel</th>
              <th className="py-2.5 px-4">Nama Mata Pelajaran</th>
              <th className="py-2.5 px-4 text-center w-28">Default KKM</th>
              <th className="py-2.5 px-4 text-center w-36">Total Plotting</th>
              <th className="py-2.5 px-4 text-center w-28">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-700">
            {paginatedSubjects.map((s, idx) => (
              <tr key={s.id} className="hover:bg-slate-50 transition-colors">
                <td className="py-2.5 px-4 text-center font-mono text-slate-400">
                  {(currentPage - 1) * pageSize + idx + 1}
                </td>
                <td className="py-2.5 px-4 font-mono font-bold text-blue-900">{s.code}</td>
                <td className="py-2.5 px-4 font-semibold text-slate-900">{s.name}</td>
                <td className="py-2.5 px-4 text-center font-mono font-bold text-slate-800">
                  <span className="px-2 py-0.5 bg-slate-100 rounded border border-slate-200">
                    {s.default_kktp}
                  </span>
                </td>
                <td className="py-2.5 px-4 text-center">
                  <span className="text-slate-600 font-medium">
                    {s.total_assignments} Kelas
                  </span>
                </td>
                <td className="py-2.5 px-4 text-center">
                  <div className="flex items-center justify-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleOpenEdit(s)}
                      className="p-1 text-slate-400 hover:text-blue-700 hover:bg-blue-50 rounded transition-colors cursor-pointer"
                      title="Edit Mapel"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteSubject(s.id)}
                      className="p-1 text-slate-400 hover:text-rose-700 hover:bg-rose-50 rounded transition-colors cursor-pointer"
                      title="Hapus Mapel"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <Pagination
          currentPage={currentPage}
          totalItems={totalItems}
          pageSize={pageSize}
          onPageChange={setCurrentPage}
          onPageSizeChange={setPageSize}
          itemLabel="mata pelajaran"
        />
      </div>

      <SubjectModal
        isOpen={modalOpen}
        editingItem={editingItem}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
      />
    </div>
  );
};
