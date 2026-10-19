import React from 'react';
import { Users2, X, LogOut } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

export const SwitchAccountModal: React.FC = () => {
  const { currentUser, users, isSwitchModalOpen, closeSwitchModal, switchUser, logout } = useAuth();

  if (!isSwitchModalOpen || !currentUser) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-2xs">
      <div className="bg-white rounded-lg max-w-md w-full p-5 shadow-lg border border-slate-300 space-y-3.5">
        <div className="flex items-center justify-between pb-2.5 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <Users2 className="w-4 h-4 text-slate-700" />
            <h3 className="text-sm font-semibold text-slate-900">
              Ganti Akun Pengujian
            </h3>
          </div>
          <button
            type="button"
            onClick={closeSwitchModal}
            className="p-1 text-slate-400 hover:text-slate-600 rounded cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-1.5 max-h-72 overflow-y-auto">
          {users.map((u) => {
            const isActive = u.id === currentUser.id;
            return (
              <button
                key={u.id}
                type="button"
                onClick={() => switchUser(u)}
                className={`w-full p-2.5 rounded-md text-left transition-all border flex items-center justify-between cursor-pointer ${
                  isActive
                    ? 'bg-blue-50/70 border-blue-300'
                    : 'bg-white border-slate-200 hover:bg-slate-50 hover:border-slate-300'
                }`}
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-xs text-slate-900">
                      {u.name}
                    </span>
                    <span className="text-[10px] px-1.5 py-0.2 bg-slate-100 text-slate-600 rounded border border-slate-200 uppercase font-bold">
                      {u.role === 'kurikulum'
                        ? 'TU Admin'
                        : u.role === 'waka_kurikulum'
                        ? 'Waka Kurikulum'
                        : u.role === 'waka_kesiswaan'
                        ? 'Waka Kesiswaan'
                        : u.role === 'guru_piket'
                        ? 'Guru Piket'
                        : u.role === 'sekretaris'
                        ? 'Sekretaris'
                        : u.role.replace('_', ' ')}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5">{u.email}</div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="pt-2 border-t border-slate-200 flex items-center justify-between">
          <button
            type="button"
            onClick={logout}
            className="flex items-center gap-1 text-xs text-slate-500 hover:text-rose-600 transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Keluar Akun</span>
          </button>

          <button
            type="button"
            onClick={closeSwitchModal}
            className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded text-xs font-medium transition-colors cursor-pointer border border-slate-200"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
