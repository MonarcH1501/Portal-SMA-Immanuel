import React from 'react';
import type { RoleDefinition } from '../../services/roleService';
import {
  ShieldAlert,
  Compass,
  FileSpreadsheet,
  GraduationCap,
  Award,
  BookOpen,
} from 'lucide-react';

interface RoleCardsOverviewProps {
  roles: RoleDefinition[];
  selectedRoleFilter?: string;
  onSelectRoleFilter?: (roleId: string) => void;
}

export const RoleCardsOverview: React.FC<RoleCardsOverviewProps> = ({
  roles,
  selectedRoleFilter,
  onSelectRoleFilter,
}) => {
  const getRoleIcon = (roleId: string) => {
    switch (roleId) {
      case 'super_admin':
        return <ShieldAlert className="w-5 h-5 text-rose-600" />;
      case 'waka_kurikulum':
        return <Compass className="w-5 h-5 text-indigo-600" />;
      case 'kurikulum':
        return <FileSpreadsheet className="w-5 h-5 text-blue-600" />;
      case 'kepsek':
        return <Award className="w-5 h-5 text-purple-600" />;
      case 'wali_kelas':
        return <GraduationCap className="w-5 h-5 text-teal-600" />;
      default:
        return <BookOpen className="w-5 h-5 text-amber-600" />;
    }
  };

  const getRoleBadgeClasses = (roleId: string) => {
    switch (roleId) {
      case 'super_admin':
        return 'bg-rose-50 text-rose-700 border-rose-200';
      case 'waka_kurikulum':
        return 'bg-indigo-50 text-indigo-700 border-indigo-200';
      case 'kurikulum':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'kepsek':
        return 'bg-purple-50 text-purple-700 border-purple-200';
      case 'wali_kelas':
        return 'bg-teal-50 text-teal-700 border-teal-200';
      default:
        return 'bg-amber-50 text-amber-700 border-amber-200';
    }
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3">
      {roles.map((role) => {
        const isSelected = selectedRoleFilter === role.id;
        return (
          <div
            key={role.id}
            onClick={() => onSelectRoleFilter && onSelectRoleFilter(role.id)}
            className={`p-3.5 rounded-xl border bg-white transition-all cursor-pointer ${
              isSelected
                ? 'border-blue-600 ring-2 ring-blue-500/20 shadow-xs'
                : 'border-slate-200 hover:border-slate-300 shadow-2xs'
            }`}
          >
            <div className="flex items-center justify-between gap-2 mb-2">
              <div className="p-2 rounded-lg bg-slate-50 border border-slate-100">
                {getRoleIcon(role.id)}
              </div>
              <span
                className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getRoleBadgeClasses(
                  role.id
                )}`}
              >
                {role.user_count ?? 0} Akun
              </span>
            </div>

            <div className="font-bold text-xs text-slate-900 leading-snug">
              {role.name}
            </div>
            <p className="text-[11px] text-slate-500 mt-1 line-clamp-2 leading-relaxed">
              {role.description}
            </p>
          </div>
        );
      })}
    </div>
  );
};

export default RoleCardsOverview;
