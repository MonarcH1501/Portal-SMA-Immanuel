import React from 'react';
import { useNavigate } from 'react-router-dom';
import type { ClassSummary } from './types';
import {
  X,
  CheckCircle2,
  Clock,
  AlertCircle,
  Eye,
  GraduationCap,
  FileText,
} from 'lucide-react';

interface ClassDetailModalProps {
  classSummary: ClassSummary | null;
  onClose: () => void;
  onOpenGradebook: (assignmentId: number) => void;
  onOpenLegger: (classId: number) => void;
  canViewLegger?: boolean;
}

export const ClassDetailModal: React.FC<ClassDetailModalProps> = ({
  classSummary,
  onClose,
  onOpenGradebook,
  onOpenLegger,
  canViewLegger = true,
}) => {
  const navigate = useNavigate();
  if (!classSummary) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
      <div className="bg-white rounded-2xl max-w-3xl w-full p-6 shadow-2xl border border-slate-200 space-y-4 max-h-[85vh] flex flex-col">
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-200 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold text-sm">
              {classSummary.class_level}
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Rincian Mata Pelajaran: Kelas {classSummary.class_name}
              </h3>
              <p className="text-xs text-slate-500">
                Total {classSummary.total_subjects} Mata Pelajaran terdaftar • {classSummary.total_students} Siswa
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg cursor-pointer hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Table Content */}
        <div className="overflow-y-auto flex-1 border border-slate-200 rounded-xl">
          <table className="w-full text-left text-xs border-collapse">
            <thead className="bg-slate-50 sticky top-0 border-b border-slate-200 text-slate-700 font-semibold z-10">
              <tr>
                <th className="py-2.5 px-3 w-10 text-center">No</th>
                <th className="py-2.5 px-3">Mata Pelajaran</th>
                <th className="py-2.5 px-3">Guru Mapel</th>
                <th className="py-2.5 px-3 text-center w-16">KKM</th>
                <th className="py-2.5 px-3 text-center w-36">Progres Nilai</th>
                <th className="py-2.5 px-3 text-center w-28">Status</th>
                <th className="py-2.5 px-3 text-right w-28">Tindakan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {classSummary.subjects.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-10 text-center text-slate-400 bg-slate-50/50">
                    <p className="font-semibold text-slate-600 text-xs">Belum ada mata pelajaran yang ditugaskan untuk kelas ini.</p>
                    <p className="text-[11px] text-slate-400 mt-1">Silakan atur guru mapel di menu Pengaturan Akademik.</p>
                  </td>
                </tr>
              ) : (
                classSummary.subjects.map((sub, sIdx) => (
                <tr key={sub.assignment_id} className="hover:bg-blue-50/30 transition-colors">
                  <td className="py-2.5 px-3 text-center text-slate-400 font-mono">{sIdx + 1}</td>
                  <td className="py-2.5 px-3">
                    <div className="font-bold text-slate-900">{sub.subject_name}</div>
                    <div className="text-[10px] text-blue-700 font-mono font-semibold">{sub.subject_code}</div>
                  </td>
                  <td className="py-2.5 px-3 text-slate-700 font-medium">
                    {sub.teacher_name}
                  </td>
                  <td className="py-2.5 px-3 text-center font-bold text-slate-800">
                    {sub.kktp}
                  </td>
                  <td className="py-2.5 px-3 text-center">
                    <div className="flex items-center justify-center gap-1.5">
                      <div className="w-16 bg-slate-100 rounded-full h-1.5 overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            sub.progress_percentage >= 100
                              ? 'bg-emerald-600'
                              : sub.progress_percentage > 0
                              ? 'bg-blue-600'
                              : 'bg-slate-300'
                          }`}
                          style={{ width: `${Math.min(100, Math.max(0, sub.progress_percentage))}%` }}
                        />
                      </div>
                      <span className="text-[10px] font-mono font-bold text-slate-700">
                        {Math.min(100, Math.max(0, sub.progress_percentage))}%
                      </span>
                    </div>
                  </td>
                  <td className="py-2.5 px-3 text-center">
                    {sub.status === 'Lengkap' ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        <span>Lengkap</span>
                      </span>
                    ) : sub.status === 'Sedang Diisi' ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-blue-50 text-blue-800 border border-blue-200">
                        <Clock className="w-3 h-3 text-blue-600" />
                        <span>Sedang Diisi</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-600 border border-slate-200">
                        <AlertCircle className="w-3 h-3 text-slate-400" />
                        <span>Belum Ada</span>
                      </span>
                    )}
                  </td>
                  <td className="py-2.5 px-3 text-right">
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenGradebook(sub.assignment_id);
                      }}
                      className="px-2.5 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded text-[11px] font-semibold transition-colors cursor-pointer shadow-xs inline-flex items-center gap-1"
                    >
                      <Eye className="w-3 h-3" />
                      <span>Tinjau</span>
                    </button>
                  </td>
                </tr>
              )))}
            </tbody>
          </table>
        </div>

        {/* Modal Footer */}
        <div className="pt-2 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2">
            {canViewLegger && (
              <button
                type="button"
                onClick={() => {
                  const classId = classSummary.class_id;
                  onClose();
                  onOpenLegger(classId);
                }}
                className="px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-200 rounded-lg text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <GraduationCap className="w-4 h-4 text-blue-700" />
                <span>Buku Leger</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                const classId = classSummary.class_id;
                onClose();
                navigate(`/rapor-mini/${classId}`);
              }}
              className="px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 rounded-lg text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <FileText className="w-4 h-4 text-emerald-700" />
              <span>Rapor Mini</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold transition-colors cursor-pointer border border-slate-200"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
