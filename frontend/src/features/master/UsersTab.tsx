import React, { useState } from 'react';
import { Search, Plus, Edit2, Trash2 } from 'lucide-react';
import type { MasterUser } from '../../services/masterService';
import { UserModal } from './UserModal';
import { usePagination } from '../../hooks/usePagination';
import { Pagination } from '../../components/Pagination';

interface UsersTabProps {
  users: MasterUser[];
  onSaveUser: (id: number | null, form: any) => Promise<void>;
  onDeleteUser: (id: number) => Promise<void>;
}

export const UsersTab: React.FC<UsersTabProps> = ({
  users,
  onSaveUser,
  onDeleteUser,
}) => {
  const [userSearch, setUserSearch] = useState('');
  const [userRoleFilter, setUserRoleFilter] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<MasterUser | null>(null);

  const filteredUsers = users.filter((u) => {
    const matchesSearch =
      u.name.toLowerCase().includes(userSearch.toLowerCase()) ||
      u.email.toLowerCase().includes(userSearch.toLowerCase()) ||
      (u.nip && u.nip.toLowerCase().includes(userSearch.toLowerCase()));
    const matchesRole = userRoleFilter === 'all' || u.role === userRoleFilter;
    return matchesSearch && matchesRole;
  });

  const {
    currentPage,
    pageSize,
    totalItems,
    paginatedData: paginatedUsers,
    setCurrentPage,
    setPageSize,
  } = usePagination({
    data: filteredUsers,
    initialPageSize: 10,
  });

  const getRoleBadgeLabel = (role: string) => {
    switch (role) {
      case 'super_admin':
      case 'admin':
        return 'Super Admin';
      case 'waka_kurikulum':
        return 'Waka Kurikulum';
      case 'waka_kesiswaan':
        return 'Waka Kesiswaan';
      case 'kurikulum':
        return 'TU Admin';
      case 'kepsek':
        return 'Kepala Sekolah';
      case 'wali_kelas':
        return 'Wali Kelas';
      case 'siswa':
        return 'Siswa';
      case 'guru_piket':
        return 'Guru Piket';
      case 'sekretaris':
        return 'Sekretaris';
      case 'guru':
      default:
        return 'Guru Mapel';
    }
  };

  const handleOpenAdd = () => {
    setEditingItem(null);
    setModalOpen(true);
  };

  const handleOpenEdit = (user: MasterUser) => {
    setEditingItem(user);
    setModalOpen(true);
  };

  const handleSave = async (form: any) => {
    await onSaveUser(editingItem ? editingItem.id : null, form);
    setModalOpen(false);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
      <div className="p-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3 bg-slate-50/50">
        <div className="flex items-center gap-2 flex-1 max-w-md">
          <div className="relative flex-1">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Cari nama, NIP, atau email pengguna..."
              value={userSearch}
              onChange={(e) => setUserSearch(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 bg-white border border-slate-200 rounded-md text-xs text-slate-900 placeholder:text-slate-400 focus:outline-hidden focus:border-blue-500"
            />
          </div>

          <select
            value={userRoleFilter}
            onChange={(e) => setUserRoleFilter(e.target.value)}
            className="px-2.5 py-1.5 bg-white border border-slate-200 rounded-md text-xs font-medium text-slate-700 cursor-pointer focus:outline-hidden"
          >
            <option value="all">Semua Peran</option>
            <option value="super_admin">Super Admin</option>
            <option value="waka_kurikulum">Waka Kurikulum</option>
            <option value="waka_kesiswaan">Waka Kesiswaan</option>
            <option value="kurikulum">TU Admin</option>
            <option value="kepsek">Kepala Sekolah</option>
            <option value="wali_kelas">Wali Kelas</option>
            <option value="guru">Guru Mapel</option>
            <option value="siswa">Siswa</option>
            <option value="guru_piket">Guru Piket</option>
            <option value="sekretaris">Sekretaris</option>
          </select>
        </div>

        <button
          type="button"
          onClick={handleOpenAdd}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-md text-xs font-semibold shadow-xs transition-colors cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Tambah Pengguna</span>
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead className="bg-slate-50 text-slate-700 border-b border-slate-200 font-semibold">
            <tr>
              <th className="py-2.5 px-4 w-12 text-center">No</th>
              <th className="py-2.5 px-4">Nama Lengkap</th>
              <th className="py-2.5 px-4">Email Login</th>
              <th className="py-2.5 px-4">NIP / Kode Guru</th>
              <th className="py-2.5 px-4">Peran (Hak Akses)</th>
              <th className="py-2.5 px-4 text-center w-28">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-700">
            {paginatedUsers.map((u, idx) => (
              <tr key={u.id} className="hover:bg-slate-50 transition-colors">
                <td className="py-2.5 px-4 text-center font-mono text-slate-400">
                  {(currentPage - 1) * pageSize + idx + 1}
                </td>
                <td className="py-2.5 px-4 font-semibold text-slate-900">{u.name}</td>
                <td className="py-2.5 px-4 font-mono text-slate-600">{u.email}</td>
                <td className="py-2.5 px-4 font-mono text-slate-500">{u.nip || '-'}</td>
                <td className="py-2.5 px-4">
                  <span
                    className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                      u.role === 'super_admin' || u.role === 'admin'
                        ? 'bg-rose-100 text-rose-800 border border-rose-200'
                        : u.role === 'waka_kurikulum'
                        ? 'bg-indigo-100 text-indigo-800 border border-indigo-200'
                        : u.role === 'waka_kesiswaan'
                        ? 'bg-pink-100 text-pink-800 border border-pink-200'
                        : u.role === 'kurikulum'
                        ? 'bg-blue-100 text-blue-800 border border-blue-200'
                        : u.role === 'kepsek'
                        ? 'bg-purple-100 text-purple-800 border border-purple-200'
                        : u.role === 'wali_kelas'
                        ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                        : u.role === 'siswa'
                        ? 'bg-cyan-100 text-cyan-800 border border-cyan-200'
                        : u.role === 'guru_piket'
                        ? 'bg-amber-100 text-amber-800 border border-amber-200'
                        : u.role === 'sekretaris'
                        ? 'bg-teal-100 text-teal-800 border border-teal-200'
                        : 'bg-slate-100 text-slate-800 border border-slate-200'
                    }`}
                  >
                    {getRoleBadgeLabel(u.role)}
                  </span>
                </td>
                <td className="py-2.5 px-4 text-center">
                  <div className="flex items-center justify-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleOpenEdit(u)}
                      className="p-1 text-slate-400 hover:text-blue-700 hover:bg-blue-50 rounded transition-colors cursor-pointer"
                      title="Edit Pengguna"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteUser(u.id)}
                      className="p-1 text-slate-400 hover:text-rose-700 hover:bg-rose-50 rounded transition-colors cursor-pointer"
                      title="Hapus Pengguna"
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
          itemLabel="pengguna"
        />
      </div>

      <UserModal
        isOpen={modalOpen}
        editingItem={editingItem}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
      />
    </div>
  );
};
