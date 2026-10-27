import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import type { GradebookData, TpAnalyticsItem } from '../types/gradebook';
import {
  fetchGradebook,
  fetchAnalytics,
  updateGradeCell,
} from '../services/gradebookService';
import { useAuth } from '../hooks/useAuth';
import { useApp } from '../hooks/useApp';
import { GradebookTable, AnalyticsView, KkmSettingModal, TpSettingModal, ClassStudentsModal, ImportGradesModal } from '../features/gradebook';
import { RaporSummaryTable } from '../features/rapor';
import {
  RefreshCw,
  Eye,
  BookCheck,
  Layers,
  BarChart3,
  AlertCircle,
  SlidersHorizontal,
  Users,
  ChevronLeft,
  ChevronRight,
  FileSpreadsheet,
} from 'lucide-react';

export const GradebookPage: React.FC = () => {
  const { assignmentId } = useParams<{ assignmentId?: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const { currentUser } = useAuth();
  const {
    assignments,
    setActiveAssignment,
    setSaveStatus,
    updateAssignmentKkmInState,
    registerKkmModalHandler,
  } = useApp();

  const [gradebook, setGradebook] = useState<GradebookData | null>(null);
  const [analytics, setAnalytics] = useState<TpAnalyticsItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isKkmModalOpen, setIsKkmModalOpen] = useState(false);
  const [isTpModalOpen, setIsTpModalOpen] = useState(false);
  const [isStudentsModalOpen, setIsStudentsModalOpen] = useState(false);
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);

  const debounceTimers = useRef<Record<string, ReturnType<typeof setTimeout>>>({});
  const currentTab = searchParams.get('tab') || 'rapor';

  // Register the modal opener so Header button can trigger it
  useEffect(() => {
    registerKkmModalHandler(() => setIsKkmModalOpen(true));
    return () => registerKkmModalHandler(null);
  }, [registerKkmModalHandler]);

  // Load gradebook and analytics
  const loadData = useCallback(async (id: number) => {
    try {
      setLoading(true);
      setError(null);
      const [gbRes, anRes] = await Promise.all([
        fetchGradebook(id),
        fetchAnalytics(id),
      ]);
      setGradebook(gbRes);
      setAnalytics(anRes.tp_analytics);
      setActiveAssignment(gbRes.assignment);
    } catch (err: any) {
      setError(err.message || 'Terjadi kesalahan saat memuat data lembar nilai');
    } finally {
      setLoading(false);
    }
  }, [setActiveAssignment]);

  useEffect(() => {
    const idToLoad = assignmentId
      ? parseInt(assignmentId, 10)
      : assignments[0]?.id;

    if (idToLoad) {
      loadData(idToLoad);
    }

    return () => {
      // Clear timers on unmount
      Object.values(debounceTimers.current).forEach(clearTimeout);
    };
  }, [assignmentId, assignments, loadData]);

  // Handle cell changes with debounced optimistic auto-save
  const handleCellChange = (
    studentId: number,
    field: string,
    val: number | null | string,
    loId?: number
  ) => {
    if (currentUser?.role === 'kepsek') {
      alert('Mode Supervisi Kepala Sekolah bersifat Read-Only (Hanya Lihat).');
      return;
    }

    if (!gradebook) return;

    const isPrivileged = currentUser && ['super_admin', 'admin', 'waka_kurikulum', 'kurikulum'].includes(currentUser.role);
    const isSubjectTeacher = currentUser && gradebook.assignment.teacher_id === currentUser.id;
    if (!isPrivileged && !isSubjectTeacher) {
      alert('Mode Pantau Wali Kelas bersifat Lihat Nilai. Hanya Guru Pengampu yang berhak menginput atau mengubah nilai harian.');
      return;
    }

    if (val !== '' && val !== null && val !== undefined) {
      const parsed = parseFloat(String(val));
      if (!isNaN(parsed) && parsed < 0) {
        alert('Nilai tidak boleh bernilai negatif (kurang dari 0)!');
        return;
      }
      if (!isNaN(parsed) && parsed > 100) {
        alert('Nilai maksimal adalah 100!');
        return;
      }
    }

    const numVal = val === '' || val === null ? null : Math.max(0, Math.min(100, parseFloat(String(val))));
    const activeLoId = loId ?? 1;

    // Optimistic UI update
    setGradebook((prev) => {
      if (!prev) return prev;
      const updatedStudents = prev.students.map((st) => {
        if (st.student_id !== studentId) return st;

        const currentScore = st.tp_scores[activeLoId] || {
          uh_scores: {},
          assignment_scores: [],
          avg_uh: null,
          avg_assignment: null,
          tp_daily_score: null,
          block_score: null,
          tp_final_score: null,
          predicate: null,
        };

        const newUhScores = { ...currentScore.uh_scores };
        const newAssignmentScores = [...currentScore.assignment_scores];
        let newBlockScore = currentScore.block_score;

        if (field.startsWith('uh_')) {
          const parts = field.split('_');
          const key = parts[1]?.toUpperCase() || 'A';
          const sub = (parts[2] || 'orig') as 'orig' | 'rem1' | 'rem2';
          newUhScores[key] = {
            ...(newUhScores[key] || { orig: null, rem1: null, rem2: null }),
            [sub]: numVal,
          };
        } else if (field.startsWith('tugas_')) {
          const idx = parseInt(field.replace('tugas_', ''), 10);
          while (newAssignmentScores.length <= idx) {
            newAssignmentScores.push(null);
          }
          newAssignmentScores[idx] = numVal;
        } else if (field === 'block_score') {
          newBlockScore = numVal;
        }

        return {
          ...st,
          tp_scores: {
            ...st.tp_scores,
            [activeLoId]: {
              ...currentScore,
              uh_scores: newUhScores,
              assignment_scores: newAssignmentScores,
              block_score: newBlockScore,
            },
          },
        };
      });

      return { ...prev, students: updatedStudents };
    });

    setSaveStatus('saving');

    const debounceKey = `${studentId}_${activeLoId}_${field}`;
    if (debounceTimers.current[debounceKey]) {
      clearTimeout(debounceTimers.current[debounceKey]);
    }

    debounceTimers.current[debounceKey] = setTimeout(async () => {
      try {
        const updatedResult = await updateGradeCell({
          course_assignment_id: gradebook.assignment.id,
          learning_objective_id: activeLoId,
          student_id: studentId,
          field,
          value: numVal,
        });

        setGradebook((prev) => {
          if (!prev) return prev;
          const updatedStudents = prev.students.map((st) => {
            if (st.student_id !== studentId) return st;
            return {
              ...st,
              tp_scores: {
                ...st.tp_scores,
                [activeLoId]: {
                  ...st.tp_scores[activeLoId],
                  avg_uh: updatedResult.avg_uh,
                  avg_assignment: updatedResult.avg_assignment,
                  tp_daily_score: updatedResult.tp_daily_score,
                  block_score: updatedResult.block_score,
                  tp_final_score: updatedResult.tp_final_score,
                  predicate: updatedResult.predicate,
                },
              },
            };
          });

          return { ...prev, students: updatedStudents };
        });

        setSaveStatus('saved');
      } catch (err) {
        console.error('Auto-save error:', err);
        setSaveStatus('error');
      }
    }, 500);
  };

  if (loading && !gradebook) {
    return (
      <div className="flex flex-col items-center justify-center py-20 space-y-3">
        <RefreshCw className="w-8 h-8 text-blue-600 animate-spin" />
        <div className="text-sm font-semibold text-slate-700">
          Memuat lembar nilai...
        </div>
      </div>
    );
  }

  if (error && !gradebook) {
    return (
      <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 flex items-start space-x-3">
        <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
        <div>
          <div className="font-bold text-sm">Gagal Memuat Lembar Nilai</div>
          <div className="text-xs mt-0.5">{error}</div>
          <button
            onClick={() => assignmentId && loadData(parseInt(assignmentId, 10))}
            className="mt-2 px-3 py-1 bg-rose-600 text-white rounded-md text-xs font-semibold hover:bg-rose-700 transition-colors cursor-pointer"
          >
            Coba Lagi
          </button>
        </div>
      </div>
    );
  }

  if (!gradebook) return null;

  const isTpTab = currentTab.startsWith('tp-');
  const currentLoIndex = gradebook.learning_objectives.findIndex(
    (lo) => `tp-${lo.id}` === currentTab
  );
  const currentLo = currentLoIndex >= 0 ? gradebook.learning_objectives[currentLoIndex] : undefined;

  return (
    <div className="space-y-6">
      {currentUser?.role === 'kepsek' && (
        <div className="p-2.5 bg-amber-50 border border-amber-200 rounded-md text-amber-900 text-xs flex items-center gap-2">
          <Eye className="w-4 h-4 text-amber-600 shrink-0" />
          <span>Mode hanya-lihat.</span>
        </div>
      )}

      {/* Sub Tabs: Segmented Control & Actions Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-100 p-1.5 rounded-xl border border-slate-200">
        <div className="flex flex-wrap items-center gap-1.5">
          {/* 1. Rekap Rapor Akhir Tab */}
          <button
            type="button"
            onClick={() => setSearchParams({ tab: 'rapor' })}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
              currentTab === 'rapor'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'bg-white text-slate-700 hover:bg-blue-50 hover:text-blue-700 border border-slate-200'
            }`}
          >
            <BookCheck className="w-4 h-4" />
            <span>Rekap Rapor Akhir</span>
          </button>

          {/* 2. Dropdown Pemilihan TP (Kompak & Rapi) */}
          <div
            className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-xs font-semibold transition-all ${
              isTpTab
                ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                : 'bg-white text-slate-700 hover:bg-blue-50 hover:text-blue-700 border-slate-200'
            }`}
          >
            <Layers className={`w-3.5 h-3.5 shrink-0 ${isTpTab ? 'text-white' : 'text-blue-600'}`} />
            <select
              value={currentLo ? `tp-${currentLo.id}` : ''}
              onChange={(e) => {
                if (e.target.value) {
                  setSearchParams({ tab: e.target.value });
                }
              }}
              className={`bg-transparent font-semibold text-xs focus:outline-hidden cursor-pointer ${
                isTpTab ? 'text-white font-bold' : 'text-slate-800'
              }`}
            >
              <option value="" disabled className="text-slate-900 bg-white">
                Pilih TP ({gradebook.learning_objectives.length} TP)...
              </option>
              {gradebook.learning_objectives.map((lo) => (
                <option key={lo.id} value={`tp-${lo.id}`} className="text-slate-900 bg-white">
                  {lo.code} {lo.short_name ? `- ${lo.short_name}` : ''}
                </option>
              ))}
            </select>

            {/* Quick Next/Previous arrows when TP tab is active */}
            {isTpTab && gradebook.learning_objectives.length > 1 && (
              <div className="flex items-center gap-0.5 ml-1 pl-1 border-l border-blue-400/50">
                <button
                  type="button"
                  disabled={currentLoIndex <= 0}
                  onClick={() => {
                    const prev = gradebook.learning_objectives[currentLoIndex - 1];
                    if (prev) setSearchParams({ tab: `tp-${prev.id}` });
                  }}
                  className="p-1 rounded-md hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer transition-colors"
                  title="TP Sebelumnya"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  disabled={currentLoIndex >= gradebook.learning_objectives.length - 1}
                  onClick={() => {
                    const next = gradebook.learning_objectives[currentLoIndex + 1];
                    if (next) setSearchParams({ tab: `tp-${next.id}` });
                  }}
                  className="p-1 rounded-md hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer transition-colors"
                  title="TP Berikutnya"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>

          {/* 3. Analisis Ketuntasan Tab */}
          <button
            type="button"
            onClick={() => setSearchParams({ tab: 'analytics' })}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
              currentTab === 'analytics'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'bg-white text-slate-700 hover:bg-blue-50 hover:text-blue-700 border border-slate-200'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            <span>Analisis Ketuntasan</span>
          </button>
        </div>

        {/* Right Action Buttons: Kelola Siswa & Atur TP Mapel (Selalu Terlihat) */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <button
            type="button"
            onClick={() => setIsStudentsModalOpen(true)}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-white hover:bg-indigo-50 text-slate-700 hover:text-indigo-800 border border-slate-200 hover:border-indigo-200 transition-all whitespace-nowrap cursor-pointer shadow-2xs"
            title="Kelola Siswa"
          >
            <Users className="w-3.5 h-3.5 text-indigo-600" />
            <span>Kelola Siswa ({gradebook.students.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setIsImportModalOpen(true)}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-white hover:bg-emerald-50 text-slate-700 hover:text-emerald-800 border border-slate-200 hover:border-emerald-300 transition-all whitespace-nowrap cursor-pointer shadow-2xs"
            title="Import Nilai Excel"
          >
            <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />
            <span>Import Excel</span>
          </button>

          <button
            type="button"
            onClick={() => setIsTpModalOpen(true)}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-white hover:bg-amber-50 text-slate-700 hover:text-amber-800 border border-slate-200 hover:border-amber-300 transition-all whitespace-nowrap cursor-pointer shadow-2xs"
            title="Atur TP"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-amber-600" />
            <span>Atur TP ({gradebook.learning_objectives.length})</span>
          </button>
        </div>
      </div>

      {/* Sub Tab Views */}
      {currentTab === 'rapor' && (
        <RaporSummaryTable
          students={gradebook.students}
          learningObjectives={gradebook.learning_objectives}
          kktp={gradebook.assignment.kktp}
          assignment={gradebook.assignment}
          onOpenStudentsModal={() => setIsStudentsModalOpen(true)}
        />
      )}

      {currentTab.startsWith('tp-') && currentLo && (
        <GradebookTable
          students={gradebook.students}
          currentLo={currentLo}
          kktp={gradebook.assignment.kktp}
          weights={{
            uh: Number(gradebook.assignment.weight_uh),
            assignment: Number(gradebook.assignment.weight_assignment),
            tp_daily: Number(gradebook.assignment.weight_tp_daily),
            block: Number(gradebook.assignment.weight_block),
          }}
          onCellChange={(studentId, field, val) =>
            handleCellChange(studentId, field, val, currentLo.id)
          }
          onOpenKkmModal={() => setIsKkmModalOpen(true)}
          onOpenStudentsModal={() => setIsStudentsModalOpen(true)}
        />
      )}

      {currentTab === 'analytics' && (
        <AnalyticsView
          analytics={analytics}
          students={gradebook.students}
          kktp={gradebook.assignment.kktp}
        />
      )}

      {/* KKM Setting Modal */}
      {isKkmModalOpen && (
        <KkmSettingModal
          assignment={gradebook.assignment}
          isOpen={isKkmModalOpen}
          onClose={() => setIsKkmModalOpen(false)}
          onSuccess={(newKkm) => {
            setGradebook((prev) =>
              prev
                ? {
                    ...prev,
                    assignment: { ...prev.assignment, kktp: newKkm },
                  }
                : prev
            );
            updateAssignmentKkmInState(gradebook.assignment.id, newKkm);
          }}
        />
      )}

      {/* TP Setting Modal for Guru Mapel */}
      {isTpModalOpen && (
        <TpSettingModal
          assignment={gradebook.assignment}
          learningObjectives={gradebook.learning_objectives}
          isOpen={isTpModalOpen}
          onClose={() => setIsTpModalOpen(false)}
          onRefresh={() => {
            const idToLoad = assignmentId
              ? parseInt(assignmentId, 10)
              : gradebook.assignment.id;
            if (idToLoad) loadData(idToLoad);
          }}
        />
      )}

      {/* Class Students Management Modal for Teachers */}
      {isStudentsModalOpen && (
        <ClassStudentsModal
          isOpen={isStudentsModalOpen}
          onClose={() => setIsStudentsModalOpen(false)}
          classId={gradebook.assignment.class_id}
          className={gradebook.assignment.class_name}
          students={gradebook.students.map((st) => ({
            id: st.student_id,
            student_id: st.student_id,
            full_name: st.full_name,
            nis: st.nis,
            nisn: st.nisn,
            gender: st.gender,
            roll_number: st.roll_number,
          }))}
          onRefresh={() => {
            const idToLoad = assignmentId
              ? parseInt(assignmentId, 10)
              : gradebook.assignment.id;
            if (idToLoad) loadData(idToLoad);
          }}
        />
      )}

      {/* 4. Import Grades Excel Modal */}
      {isImportModalOpen && gradebook && (
        <ImportGradesModal
          isOpen={isImportModalOpen}
          onClose={() => setIsImportModalOpen(false)}
          assignment={gradebook.assignment}
          onSuccess={() => {
            const idToLoad = assignmentId
              ? parseInt(assignmentId, 10)
              : gradebook.assignment.id;
            if (idToLoad) loadData(idToLoad);
          }}
        />
      )}
    </div>
  );
};

export default GradebookPage;
