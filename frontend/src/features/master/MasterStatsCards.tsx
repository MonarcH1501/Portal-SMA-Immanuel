import React from 'react';
import type { MasterOverviewData } from '../../services/masterService';
import { GraduationCap, Users2, BookOpen, School } from 'lucide-react';

interface MasterStatsCardsProps {
  stats?: MasterOverviewData['stats'];
}

export const MasterStatsCards: React.FC<MasterStatsCardsProps> = ({ stats }) => {
  if (!stats) return null;

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 pt-4">
      <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
        <div className="text-[11px] text-slate-500 font-medium flex items-center justify-between">
          <span>Total Siswa</span>
          <GraduationCap className="w-3.5 h-3.5 text-blue-600" />
        </div>
        <div className="text-xl font-extrabold text-slate-900 mt-1">
          {stats.total_students}
        </div>
        <div className="text-[10px] text-slate-400 mt-0.5">
          {stats.male_students} L • {stats.female_students} P
          {Boolean(stats.trashed_students && stats.trashed_students > 0) && (
            <span className="text-amber-600 font-semibold"> • {stats.trashed_students} terhapus</span>
          )}
        </div>
      </div>

      <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
        <div className="text-[11px] text-slate-500 font-medium flex items-center justify-between">
          <span>Guru & Pengguna</span>
          <Users2 className="w-3.5 h-3.5 text-blue-600" />
        </div>
        <div className="text-xl font-extrabold text-slate-900 mt-1">
          {stats.total_users}
        </div>
        <div className="text-[10px] text-slate-400 mt-0.5">
          Akses Admin, Guru & Kepsek
        </div>
      </div>

      <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
        <div className="text-[11px] text-slate-500 font-medium flex items-center justify-between">
          <span>Mata Pelajaran</span>
          <BookOpen className="w-3.5 h-3.5 text-blue-600" />
        </div>
        <div className="text-xl font-extrabold text-slate-900 mt-1">
          {stats.total_subjects}
        </div>
        <div className="text-[10px] text-slate-400 mt-0.5">
          {stats.total_assignments} Plotting Kelas Aktif
        </div>
      </div>

      <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
        <div className="text-[11px] text-slate-500 font-medium flex items-center justify-between">
          <span>Total Kelas</span>
          <School className="w-3.5 h-3.5 text-blue-600" />
        </div>
        <div className="text-xl font-extrabold text-slate-900 mt-1">
          {stats.total_classes}
        </div>
        <div className="text-[10px] text-slate-400 mt-0.5">
          Tingkat X, XI, dan XII
        </div>
      </div>
    </div>
  );
};
