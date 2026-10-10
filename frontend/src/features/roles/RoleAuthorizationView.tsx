import React, { useState, useEffect, useCallback } from 'react';
import {
  fetchRoleMatrix,
  updateRoleMatrix,
  resetRoleMatrix,
  updateUserRoleApi,
  type RoleMatrixData,
} from '../../services/roleService';
import { fetchMasterOverview, type MasterOverviewData } from '../../services/masterService';
import { RoleCardsOverview } from './RoleCardsOverview';
import { PermissionMatrixTab } from './PermissionMatrixTab';
import { UserRoleAssignmentTab } from './UserRoleAssignmentTab';
import {
  KeyRound,
  ShieldCheck,
  Users2,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const RoleAuthorizationView: React.FC = () => {
  const { currentUser } = useAuth();
  const [data, setData] = useState<RoleMatrixData | null>(null);
  const [masterData, setMasterData] = useState<MasterOverviewData | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'matrix' | 'users'>('matrix');
  const [toast, setToast] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const loadAll = useCallback(async () => {
    try {
      setLoading(true);
      const [roleRes, masterRes] = await Promise.all([
        fetchRoleMatrix(),
        fetchMasterOverview(),
      ]);
      setData(roleRes);
      setMasterData(masterRes);
    } catch (err: any) {
      setToast({
        type: 'error',
        message: err.message || 'Gagal memuat matriks otorisasi role.',
      });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const showToast = (type: 'success' | 'error', message: string) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 3500);
  };

  const handleSaveMatrix = async (
    newMatrix: Record<string, Record<string, boolean>>
  ) => {
    try {
      await updateRoleMatrix(newMatrix);
      setData((prev) => (prev ? { ...prev, matrix: newMatrix } : null));
      showToast('success', 'Matriks hak akses peran berhasil disimpan ke sistem!');
    } catch (err: any) {
      showToast('error', err.message || 'Gagal menyimpan perubahan matriks.');
    }
  };

  const handleResetDefault = async () => {
    try {
      const res = await resetRoleMatrix();
      if (res.data?.matrix) {
        setData((prev) => (prev ? { ...prev, matrix: res.data.matrix } : null));
      } else {
        await loadAll();
      }
      showToast('success', 'Matriks hak akses berhasil dikembalikan ke standar awal.');
    } catch (err: any) {
      showToast('error', err.message || 'Gagal mereset matriks.');
    }
  };

  const handleUpdateUserRole = async (userId: number, role: string) => {
    await updateUserRoleApi(userId, role);
    await loadAll();
  };

  if (currentUser && !['super_admin', 'admin'].includes(currentUser.role)) {
    return (
      <div className="bg-white border border-slate-200 rounded-2xl p-8 max-w-lg mx-auto text-center space-y-4 my-12 shadow-xs">
        <div className="w-14 h-14 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center mx-auto border border-amber-200">
          <KeyRound className="w-7 h-7" />
        </div>
        <div>
          <h2 className="text-base font-bold text-slate-800">
            Akses Khusus Super Admin
          </h2>
          <p className="text-xs text-slate-500 mt-1 leading-relaxed">
            Halaman konfigurasi otorisasi peran dan matriks hak akses hanya dapat diakses oleh Super Administrator IT.
          </p>
        </div>
      </div>
    );
  }

  if (loading && !data) {
    return (
      <div className="flex flex-col items-center justify-center py-24 space-y-3">
        <RefreshCw className="w-8 h-8 text-blue-600 animate-spin" />
        <p className="text-sm font-semibold text-slate-700">
          Memuat Sistem Otorisasi & Hak Akses Role...
        </p>
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="space-y-5">
      {/* 1. Header Banner */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-blue-700 uppercase tracking-wider">
              <KeyRound className="w-4 h-4 text-blue-600" />
              <span>Sistem Role-Based Access Control (RBAC)</span>
            </div>
            <h1 className="text-xl font-black text-slate-900 mt-1">
              Pusat Otorisasi & Manajemen Hak Akses Peran
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Kelola matriks kewenangan per fitur untuk setiap peran pengguna dan tetapkan penugasan akun secara terpusat.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Proteksi Berlapis Aktif</span>
            </span>
          </div>
        </div>

        {/* 2. Visual Role Overview Cards */}
        <div className="mt-5">
          <RoleCardsOverview roles={data.roles} />
        </div>

        {/* 3. Sub Tabs */}
        <div className="flex items-center gap-2 border-t border-slate-200 mt-5 pt-4">
          <button
            type="button"
            onClick={() => setActiveTab('matrix')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'matrix'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            <KeyRound className="w-4 h-4" />
            <span>1. Matriks Hak Akses Peran</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('users')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'users'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            <Users2 className="w-4 h-4" />
            <span>2. Atur Peran Akun Pengguna</span>
          </button>
        </div>
      </div>

      {/* Toast Notification */}
      {toast && (
        <div
          className={`p-4 rounded-xl text-xs font-semibold flex items-center gap-2.5 border ${
            toast.type === 'success'
              ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
              : 'bg-rose-50 text-rose-800 border-rose-200'
          }`}
        >
          {toast.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
          )}
          <span>{toast.message}</span>
        </div>
      )}

      {/* 4. Tab Content */}
      {activeTab === 'matrix' && (
        <PermissionMatrixTab
          roles={data.roles}
          permissionGroups={data.permission_groups}
          matrix={data.matrix}
          onSaveMatrix={handleSaveMatrix}
          onResetDefault={handleResetDefault}
        />
      )}

      {activeTab === 'users' && masterData && (
        <UserRoleAssignmentTab
          users={masterData.users}
          roles={data.roles}
          onUpdateUserRole={handleUpdateUserRole}
        />
      )}
    </div>
  );
};

export default RoleAuthorizationView;
