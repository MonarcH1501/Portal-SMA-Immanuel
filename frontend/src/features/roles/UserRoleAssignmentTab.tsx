import React, { useState } from 'react';
import type { MasterUser } from '../../services/masterService';
import type { RoleDefinition } from '../../services/roleService';
import {
  Search,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Users,
} from 'lucide-react';
import { usePagination } from '../../hooks/usePagination';
import { Pagination } from '../../components/Pagination';

interface UserRoleAssignmentTabProps {
  users: MasterUser[];
  roles: RoleDefinition[];
  onUpdateUserRole: (userId: number, role: string) => Promise<void>;
}

export const UserRoleAssignmentTab: React.FC<UserRoleAssignmentTabProps> = ({
  users,
  roles,
  onUpdateUserRole,
}) => {
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [updatingId, setUpdatingId] = useState<number | null>(null);
  const [msg, setMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const filteredUsers = users.filter((u) => {
    const matchesSearch =
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      (u.nip && u.nip.toLowerCase().includes(search.toLowerCase()));
    const matchesRole = roleFilter === 'all' || u.role === roleFilter;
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

  const handleChangeRole = async (user: MasterUser, newRole: string) => {
    if (user.role === newRole) return;
    if (
      !window.confirm(
        `Ubah peran akun "${user.name}" dari "${user.role}" menjadi "${newRole}"?`
      )
    ) {
      return;
    }

    try {
      setUpdatingId(user.id);
      setMsg(null);
      await onUpdateUserRole(user.id, newRole);
      setMsg({
        type: 'success',
        text: `Peran ${user.name} berhasil diubah menjadi ${newRole}!`,
      });
      setTimeout(() => setMsg(null), 3000);
    } catch (err: any) {
      setMsg({
        type: 'error',
        text: err.message || 'Gagal mengubah peran akun pengguna.',
      });
    } finally {
      setUpdatingId(null);
    }
  };

  const getRoleBadgeClass = (r: string) => {
    switch (r) {
      case 'super_admin':
      case 'admin':
        return 'bg-rose-50 text-rose-700 border-rose-200';
      case 'waka_kurikulum':
        return 'bg-indigo-50 text-indigo-700 border-indigo-200';
      case 'waka_kesiswaan':
        return 'bg-pink-50 text-pink-700 border-pink-200';
      case 'kurikulum':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'kepsek':
        return 'bg-purple-50 text-purple-700 border-purple-200';
      case 'wali_kelas':
        return 'bg-teal-50 text-teal-700 border-teal-200';
      case 'siswa':
        return 'bg-cyan-50 text-cyan-700 border-cyan-200';
      case 'guru_piket':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'sekretaris':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      default:
        return 'bg-amber-50 text-amber-700 border-amber-200';
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden space-y-0">
      {/* Search & Filter Toolbar */}
      <div className="p-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3 bg-slate-50/70">
        <div className="flex items-center gap-2 flex-1 max-w-md">
          <div className="relative flex-1">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Cari nama, NIP, atau email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 bg-white border border-slate-300 rounded-xl text-xs text-slate-900 placeholder:text-slate-400 focus:outline-hidden focus:border-blue-500"
            />
          </div>

          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="px-3 py-1.5 bg-white border border-slate-300 rounded-xl text-xs font-semibold text-slate-700 cursor-pointer focus:outline-hidden"
          >
            <option value="all">Semua Peran</option>
            {roles.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name}
              </option>
            ))}
          </select>
        </div>

        <span className="text-xs text-slate-500 font-medium">
          Menampilkan {filteredUsers.length} dari {users.length} Akun
        </span>
      </div>

      {/* Notification */}
      {msg && (
        <div className="p-3 bg-slate-50 border-b border-slate-100">
          <div
            className={`p-3 rounded-xl text-xs font-semibold flex items-center gap-2 border ${
              msg.type === 'success'
                ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                : 'bg-rose-50 text-rose-800 border-rose-200'
            }`}
          >
            {msg.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            )}
            <span>{msg.text}</span>
          </div>
        </div>
      )}

      {/* Users Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="bg-slate-100/80 border-b border-slate-200 text-slate-800 font-bold">
              <th className="py-3 px-4 w-12 text-center">No</th>
              <th className="py-3 px-4">Nama Lengkap & NIP</th>
              <th className="py-3 px-4">Email Login</th>
              <th className="py-3 px-4 text-center w-36">Peran Saat Ini</th>
              <th className="py-3 px-4 text-right w-56">Tetapkan Peran Baru</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-700">
            {filteredUsers.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="py-12 text-center text-slate-400 bg-slate-50/50"
                >
                  <Users className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                  <p className="font-semibold text-xs text-slate-600">
                    Tidak ditemukan pengguna yang sesuai dengan pencarian.
                  </p>
                </td>
              </tr>
            ) : (
              paginatedUsers.map((u, idx) => {
                const isUpdating = updatingId === u.id;
                return (
                  <tr
                    key={u.id}
                    className="hover:bg-blue-50/20 transition-colors"
                  >
                    <td className="py-2.5 px-4 text-center font-mono text-slate-400">
                      {(currentPage - 1) * pageSize + idx + 1}
                    </td>
                    <td className="py-2.5 px-4">
                      <div className="font-bold text-xs text-slate-900">
                        {u.name}
                      </div>
                      <div className="text-[11px] font-mono text-slate-400 mt-0.5">
                        {u.nip || 'NIP belum diisi'}
                      </div>
                    </td>
                    <td className="py-2.5 px-4 text-slate-600 font-mono text-[11px]">
                      {u.email}
                    </td>
                    <td className="py-2.5 px-4 text-center">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full font-bold text-[10px] border ${getRoleBadgeClass(
                          u.role
                        )}`}
                      >
                        {roles.find((r) => r.id === u.role)?.badge || u.role}
                      </span>
                    </td>
                    <td className="py-2.5 px-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        {isUpdating && (
                          <Loader2 className="w-3.5 h-3.5 text-blue-600 animate-spin" />
                        )}
                        <select
                          disabled={isUpdating}
                          value={u.role}
                          onChange={(e) => handleChangeRole(u, e.target.value)}
                          className="px-2.5 py-1 text-xs font-semibold rounded-lg border border-slate-300 bg-white text-slate-800 hover:border-blue-500 focus:outline-hidden focus:ring-2 focus:ring-blue-500/20 cursor-pointer transition-all"
                        >
                          {roles.map((r) => (
                            <option key={r.id} value={r.id}>
                              {r.name} ({r.badge})
                            </option>
                          ))}
                        </select>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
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
    </div>
  );
};

export default UserRoleAssignmentTab;
