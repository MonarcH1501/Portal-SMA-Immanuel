import React, { useState } from 'react';
import { AcademicSetupView } from '../features/academic';
import { useApp } from '../hooks/useApp';
import { BookOpen, UserCheck } from 'lucide-react';

export const PlottingPage: React.FC = () => {
  const { refreshAssignments } = useApp();
  const [plottingMode, setPlottingMode] = useState<'assign' | 'homeroom'>('assign');

  return (
    <div className="space-y-4">
      {/* Top Plotting Mode Switcher */}
      <div className="bg-white border border-slate-200 rounded-xl p-2.5 shadow-2xs flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setPlottingMode('assign')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              plottingMode === 'assign'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Plotting Guru Mapel</span>
          </button>

          <button
            type="button"
            onClick={() => setPlottingMode('homeroom')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              plottingMode === 'homeroom'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <UserCheck className="w-4 h-4" />
            <span>Plotting Wali Kelas</span>
          </button>
        </div>

        <div className="text-[11px] font-semibold text-slate-500 px-2">
          {plottingMode === 'assign'
            ? 'Atur pembagian jam dan guru pengampu mata pelajaran per kelas'
            : 'Tugaskan guru sebagai wali kelas untuk setiap rombel aktif'}
        </div>
      </div>

      <AcademicSetupView
        key={plottingMode}
        initialTab={plottingMode}
        onSuccessRefresh={refreshAssignments}
      />
    </div>
  );
};

export default PlottingPage;
