import React from 'react';
import { GraduationCap } from 'lucide-react';

interface GraduationTabProps {
  xiiClasses: any[];
  xiiStudentCount: number;
  onGraduate: () => void;
  isGraduating: boolean;
}

export const GraduationTab: React.FC<GraduationTabProps> = ({
  xiiClasses,
  xiiStudentCount,
  onGraduate,
  isGraduating,
}) => {
  return (
    <div className="space-y-4">
      <div className="bg-white border border-slate-200 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-3 border-b border-slate-200">
          <div>
            <h3 className="font-bold text-slate-900 text-sm">
              Kelulusan Angkatan Siswa Kelas XII
            </h3>
            <p className="text-xs text-slate-500 mt-0.5 max-w-xl">
              Memproses status siswa kelas XII menjadi Alumni di akhir tahun pelajaran. Riwayat rapor dan nilai tetap tersimpan aman.
            </p>
          </div>

          <button
            type="button"
            onClick={onGraduate}
            disabled={isGraduating || xiiStudentCount === 0}
            className="flex items-center space-x-2 px-4 py-2 bg-indigo-700 hover:bg-indigo-800 disabled:opacity-50 text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            <GraduationCap className="w-4 h-4" />
            <span>
              {isGraduating
                ? 'Memproses Kelulusan...'
                : `Luluskan Angkatan (${xiiStudentCount} Siswa)`}
            </span>
          </button>
        </div>

        {/* Classes XII badges */}
        <div className="space-y-2">
          <div className="text-xs font-semibold text-slate-700">Rombel Kelas XII Terdata:</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
            {xiiClasses.map((c) => (
              <div
                key={c.id}
                className="bg-slate-50 border border-slate-200 p-3 text-xs space-y-1"
              >
                <div className="font-bold text-slate-900 text-sm">Kelas {c.name}</div>
                <div className="text-[11px] text-slate-600 font-medium">{c.jurusan}</div>
                <div className="text-[11px] text-indigo-700 font-semibold font-mono pt-1.5 border-t border-slate-200">
                  {c.student_count} Siswa Terdaftar
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
