import React, { useState } from 'react';
import type {
  RoleDefinition,
  PermissionGroup,
} from '../../services/roleService';
import {
  Save,
  RotateCcw,
  Search,
  Check,
  Lock,
  Loader2,
  Sparkles,
} from 'lucide-react';

interface PermissionMatrixTabProps {
  roles: RoleDefinition[];
  permissionGroups: PermissionGroup[];
  matrix: Record<string, Record<string, boolean>>;
  onSaveMatrix: (newMatrix: Record<string, Record<string, boolean>>) => Promise<void>;
  onResetDefault: () => Promise<void>;
}

export const PermissionMatrixTab: React.FC<PermissionMatrixTabProps> = ({
  roles,
  permissionGroups,
  matrix: initialMatrix,
  onSaveMatrix,
  onResetDefault,
}) => {
  const [currentMatrix, setCurrentMatrix] =
    useState<Record<string, Record<string, boolean>>>(initialMatrix);
  const [searchFilter, setSearchFilter] = useState('');
  const [saving, setSaving] = useState(false);
  const [resetting, setResetting] = useState(false);

  // Sync with prop when prop changes
  React.useEffect(() => {
    setCurrentMatrix(initialMatrix);
  }, [initialMatrix]);

  const handleToggle = (roleId: string, permKey: string) => {
    // Super Admin has irrevocable permissions
    if (roleId === 'super_admin') return;

    setCurrentMatrix((prev) => {
      const rolePerms = prev[roleId] || {};
      const currentVal = Boolean(rolePerms[permKey]);
      return {
        ...prev,
        [roleId]: {
          ...rolePerms,
          [permKey]: !currentVal,
        },
      };
    });
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      await onSaveMatrix(currentMatrix);
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    if (
      !window.confirm(
        'Yakin ingin mengembalikan seluruh matriks hak akses ke standar bawaan sistem?'
      )
    )
      return;
    try {
      setResetting(true);
      await onResetDefault();
    } finally {
      setResetting(false);
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden space-y-0">
      {/* Action Toolbar */}
      <div className="p-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3 bg-slate-50/70">
        <div className="flex items-center gap-2 flex-1 max-w-sm">
          <div className="relative w-full">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Cari fitur / izin akses..."
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 bg-white border border-slate-300 rounded-xl text-xs text-slate-900 placeholder:text-slate-400 focus:outline-hidden focus:border-blue-500"
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={resetting || saving}
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-300 hover:bg-slate-100 text-slate-700 rounded-xl text-xs font-semibold shadow-2xs transition-all disabled:opacity-50 cursor-pointer"
          >
            {resetting ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <RotateCcw className="w-3.5 h-3.5 text-slate-500" />
            )}
            <span>Reset Standar</span>
          </button>

          <button
            type="button"
            disabled={saving || resetting}
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-xs transition-all disabled:opacity-50 cursor-pointer"
          >
            {saving ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Save className="w-3.5 h-3.5" />
            )}
            <span>Simpan Matriks Otorisasi</span>
          </button>
        </div>
      </div>

      {/* Permissions Matrix Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="bg-slate-100/80 border-b border-slate-200 text-slate-800 font-bold">
              <th className="py-3 px-4 min-w-[280px]">Modul Fitur & Izin Akses</th>
              {roles.map((r) => (
                <th
                  key={r.id}
                  className="py-3 px-3 text-center min-w-[110px] whitespace-nowrap"
                >
                  <div className="font-bold text-xs">{r.name}</div>
                  <div className="text-[10px] font-normal text-slate-500 uppercase tracking-wider">
                    {r.badge}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-700">
            {permissionGroups.map((group, gIdx) => {
              const filteredPerms = group.permissions.filter(
                (p) =>
                  p.label.toLowerCase().includes(searchFilter.toLowerCase()) ||
                  p.description.toLowerCase().includes(searchFilter.toLowerCase()) ||
                  p.key.toLowerCase().includes(searchFilter.toLowerCase())
              );

              if (filteredPerms.length === 0) return null;

              return (
                <React.Fragment key={gIdx}>
                  {/* Category Header Row */}
                  <tr className="bg-slate-50/90 font-bold border-t border-slate-200">
                    <td
                      colSpan={roles.length + 1}
                      className="py-2.5 px-4 text-xs text-blue-900 bg-blue-50/50"
                    >
                      <div className="flex items-center gap-2">
                        <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                        <span>{group.category}</span>
                        <span className="text-[11px] font-normal text-slate-500">
                          — {group.description}
                        </span>
                      </div>
                    </td>
                  </tr>

                  {/* Individual Permission Rows */}
                  {filteredPerms.map((perm) => (
                    <tr
                      key={perm.key}
                      className="hover:bg-blue-50/20 transition-colors"
                    >
                      <td className="py-2.5 px-4">
                        <div className="font-semibold text-xs text-slate-900">
                          {perm.label}
                        </div>
                        <div className="text-[11px] text-slate-500 mt-0.5">
                          {perm.description}
                        </div>
                        <code className="text-[10px] font-mono text-slate-400 mt-0.5 inline-block">
                          {perm.key}
                        </code>
                      </td>

                      {roles.map((r) => {
                        const isGranted = Boolean(
                          currentMatrix[r.id]?.[perm.key]
                        );
                        const isSuperAdmin = r.id === 'super_admin';

                        return (
                          <td
                            key={r.id}
                            className="py-2.5 px-3 text-center align-middle"
                          >
                            <label className="inline-flex items-center justify-center p-1.5 rounded-lg hover:bg-slate-100 cursor-pointer select-none">
                              <input
                                type="checkbox"
                                checked={isSuperAdmin || isGranted}
                                disabled={isSuperAdmin}
                                onChange={() => handleToggle(r.id, perm.key)}
                                className="sr-only"
                              />
                              <div
                                className={`w-6 h-6 rounded-md flex items-center justify-center transition-all ${
                                  isSuperAdmin
                                    ? 'bg-rose-100 text-rose-700 border border-rose-300'
                                    : isGranted
                                    ? 'bg-emerald-600 text-white shadow-2xs'
                                    : 'bg-slate-100 text-slate-300 border border-slate-300'
                                }`}
                                title={
                                  isSuperAdmin
                                    ? 'Akses penuh Super Admin'
                                    : isGranted
                                    ? 'Izin Diberikan'
                                    : 'Akses Ditolak'
                                }
                              >
                                {isSuperAdmin ? (
                                  <Lock className="w-3.5 h-3.5" />
                                ) : isGranted ? (
                                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                                ) : null}
                              </div>
                            </label>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </React.Fragment>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Footer Info */}
      <div className="p-4 bg-slate-50 border-t border-slate-200 text-xs text-slate-500 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 text-slate-600">
            <span className="w-3 h-3 bg-emerald-600 rounded-xs inline-block" />
            <span>Diizinkan</span>
          </span>
          <span className="text-slate-300">•</span>
          <span className="inline-flex items-center gap-1 text-slate-600">
            <span className="w-3 h-3 bg-slate-200 border border-slate-300 rounded-xs inline-block" />
            <span>Ditolak / Nonaktif</span>
          </span>
          <span className="text-slate-300">•</span>
          <span className="inline-flex items-center gap-1 text-slate-600">
            <span className="w-3 h-3 bg-rose-100 border border-rose-300 rounded-xs inline-block" />
            <span>Kunci Super Admin</span>
          </span>
        </div>
        <span>
          Perubahan izin disimpan ke basis data dan langsung dievaluasi oleh sistem kontrol portal.
        </span>
      </div>
    </div>
  );
};

export default PermissionMatrixTab;
