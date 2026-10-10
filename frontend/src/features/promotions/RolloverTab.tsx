import React from 'react';
import {
  ArrowRight,
  Repeat,
  ChevronDown,
  ChevronRight,
  Users,
} from 'lucide-react';

interface RolloverTabProps {
  rolloverPairs: Array<{ source_class_id: number; target_class_id: number }>;
  xiClasses: any[];
  xiiClasses: any[];
  onUpdateRolloverTarget: (sourceClassId: number, targetClassId: number) => void;
  expandedRolloverClass: number | null;
  onToggleExpandRollover: (classId: number) => void;
  previewStudents: Record<number, any[]>;
  loadingPreview: number | null;
  onSubmitBatchRollover: () => void;
  isSubmitting: boolean;
}

export const RolloverTab: React.FC<RolloverTabProps> = ({
  rolloverPairs,
  xiClasses,
  xiiClasses,
  onUpdateRolloverTarget,
  expandedRolloverClass,
  onToggleExpandRollover,
  previewStudents,
  loadingPreview,
  onSubmitBatchRollover,
  isSubmitting,
}) => {
  return (
    <div className="space-y-4">
      {/* Rollover Pairs Table Card */}
      <div className="bg-white border border-slate-200 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-3 border-b border-slate-200">
          <div>
            <h3 className="font-bold text-slate-900 text-sm">
              Pemetaan Kenaikan Rombel Kelas XI ➔ XII
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Seluruh siswa di setiap rombel kelas 11 akan naik bersamaan ke kelas 12 yang berpasangan.
            </p>
          </div>

          <button
            type="button"
            onClick={onSubmitBatchRollover}
            disabled={isSubmitting || rolloverPairs.length === 0}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            <Repeat className="w-3.5 h-3.5" />
            <span>
              {isSubmitting
                ? 'Memproses...'
                : `Proses Kenaikan (${rolloverPairs.length} Rombel)`}
            </span>
          </button>
        </div>

        {/* Pairs List */}
        <div className="border border-slate-200 overflow-hidden divide-y divide-slate-100">
          {xiClasses.map((xi) => {
            const currentPair = rolloverPairs.find((p) => p.source_class_id === xi.id);
            const targetClassId = currentPair ? currentPair.target_class_id : (xiiClasses[0]?.id || 0);
            const isExpanded = expandedRolloverClass === xi.id;
            const studentsInClass = previewStudents[xi.id];
            const isLoadingThis = loadingPreview === xi.id;

            return (
              <div key={xi.id} className="bg-white hover:bg-slate-50/50 transition-colors">
                <div className="p-3.5 flex flex-wrap items-center justify-between gap-4">
                  {/* Left: Source XI */}
                  <div className="flex items-center gap-3 min-w-[220px]">
                    <button
                      type="button"
                      onClick={() => onToggleExpandRollover(xi.id)}
                      className="p-1 text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
                      title={isExpanded ? 'Tutup daftar siswa' : 'Lihat daftar siswa'}
                    >
                      {isExpanded ? (
                        <ChevronDown className="w-4 h-4 text-blue-600" />
                      ) : (
                        <ChevronRight className="w-4 h-4" />
                      )}
                    </button>
                    <div>
                      <div className="font-bold text-slate-900 text-sm">
                        Kelas {xi.name}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {xi.student_count} Siswa &bull; {xi.jurusan}
                      </div>
                    </div>
                  </div>

                  {/* Middle Arrow */}
                  <div className="hidden sm:flex items-center gap-1.5 text-slate-400 font-semibold text-xs">
                    <span>Naik Utuh Ke</span>
                    <ArrowRight className="w-4 h-4 text-blue-600" />
                  </div>

                  {/* Right: Target XII Selector */}
                  <div className="flex items-center gap-2">
                    <select
                      value={targetClassId}
                      onChange={(e) => onUpdateRolloverTarget(xi.id, Number(e.target.value))}
                      className="px-3 py-1.5 bg-white border border-slate-300 text-xs font-semibold text-slate-900 focus:outline-none focus:border-blue-600 cursor-pointer min-w-[200px]"
                    >
                      {xiiClasses.map((xii) => (
                        <option key={xii.id} value={xii.id}>
                          Kelas {xii.name}
                        </option>
                      ))}
                    </select>

                    <button
                      type="button"
                      onClick={() => onToggleExpandRollover(xi.id)}
                      className="px-2.5 py-1.5 text-xs text-slate-600 hover:text-slate-900 border border-slate-200 hover:border-slate-300 transition-colors cursor-pointer"
                    >
                      {isExpanded ? 'Tutup' : 'Lihat Siswa'}
                    </button>
                  </div>
                </div>

                {/* Collapsible Student Preview List */}
                {isExpanded && (
                  <div className="bg-slate-50 border-t border-slate-200 p-4">
                    <div className="text-xs font-semibold text-slate-700 mb-2 flex items-center justify-between">
                      <span className="flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-slate-500" />
                        <span>Daftar Siswa Rombel Kelas {xi.name}</span>
                      </span>
                      <span className="text-slate-500 font-mono text-[11px]">
                        Total {xi.student_count} Siswa
                      </span>
                    </div>

                    {isLoadingThis ? (
                      <div className="py-6 text-center text-xs text-slate-500 font-medium">
                        Memuat data siswa...
                      </div>
                    ) : !studentsInClass || studentsInClass.length === 0 ? (
                      <div className="py-6 text-center text-xs text-slate-400 italic">
                        Tidak ada data siswa ditemukan.
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 text-xs">
                        {studentsInClass.map((st, idx) => (
                          <div
                            key={st.id}
                            className="bg-white border border-slate-200 px-2.5 py-1.5 flex items-center justify-between"
                          >
                            <span className="truncate text-slate-800 font-medium" title={st.full_name}>
                              {idx + 1}. {st.full_name}
                            </span>
                            <span className="text-[10px] text-slate-500 font-mono ml-2 shrink-0">
                              {st.gender}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
