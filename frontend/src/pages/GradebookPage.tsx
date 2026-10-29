import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import type { GradebookData, TpAnalyticsItem } from '../types/gradebook';
import {
  fetchGradebook,
  fetchAnalytics,
  updateGradeCell,
} from '../services/gradebookService';
import { useAuth } from '../hooks/useAuth';
import { useApp } from '../hooks/useApp';
import { GradebookTable, AnalyticsView, KkmSettingModal, TpSettingModal, ImportGradesModal } from '../features/gradebook';
import { RaporSummaryTable } from '../features/rapor';
import { formatClassLevel } from '../utils/classLevel';
import { computeTpRecord, getPredicate } from '../utils/gradingEngine';
import {
  RefreshCw,
  Eye,
  BookCheck,
  Layers,
  BarChart3,
  AlertCircle,
  CheckCircle2,
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
  FileSpreadsheet,
  ArrowLeft,
  Save,
} from 'lucide-react';

export const GradebookPage: React.FC = () => {
  const { assignmentId } = useParams<{ assignmentId?: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const {
    assignments,
    setActiveAssignment,
    saveStatus,
    setSaveStatus,
    updateAssignmentKkmInState,
    registerKkmModalHandler,
    showAlert,
    showConfirm,
  } = useApp();

  const [gradebook, setGradebook] = useState<GradebookData | null>(null);
  const [analytics, setAnalytics] = useState<TpAnalyticsItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isKkmModalOpen, setIsKkmModalOpen] = useState(false);
  const [isTpModalOpen, setIsTpModalOpen] = useState(false);
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);

  // Pending changes buffer for manual save with verification
  const [pendingChanges, setPendingChanges] = useState<
    Record<string, { studentId: number; loId: number; field: string; value: number | null }>
  >({});
  const [isSaving, setIsSaving] = useState(false);
  const [lastSavedTime, setLastSavedTime] = useState<string | null>(null);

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
      setPendingChanges({});
      setSaveStatus('saved');
    } catch (err: any) {
      setError(err.message || 'Terjadi kesalahan saat memuat data lembar nilai');
    } finally {
      setLoading(false);
    }
  }, [setActiveAssignment, setSaveStatus]);

  useEffect(() => {
    const idToLoad = assignmentId
      ? parseInt(assignmentId, 10)
      : assignments[0]?.id;

    if (idToLoad) {
      loadData(idToLoad);
    }
  }, [assignmentId, assignments, loadData]);

  // Warn before leaving if unsaved changes exist
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (Object.keys(pendingChanges).length > 0) {
        e.preventDefault();
        e.returnValue = '';
      }
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [pendingChanges]);

  // Handle cell changes with optimistic UI buffer
  const handleCellChange = (
    studentId: number,
    field: string,
    val: number | null | string,
    loId?: number
  ) => {
    if (currentUser?.role === 'kepsek') {
      showAlert('Mode Supervisi Kepala Sekolah bersifat Read-Only (Hanya Lihat).', 'Akses Terbatas', 'warning');
      return;
    }

    if (!gradebook) return;

    const isPrivileged = currentUser && ['super_admin', 'admin', 'waka_kurikulum', 'kurikulum'].includes(currentUser.role);
    const isSubjectTeacher = currentUser && gradebook.assignment.teacher_id === currentUser.id;
    if (!isPrivileged && !isSubjectTeacher) {
      showAlert('Mode Pantau Wali Kelas bersifat Lihat Nilai. Hanya Guru Pengampu yang berhak menginput atau mengubah nilai.', 'Akses Terbatas', 'warning');
      return;
    }

    if (val !== '' && val !== null && val !== undefined) {
      const parsed = parseFloat(String(val));
      if (!isNaN(parsed) && parsed < 0) {
        showAlert('Nilai tidak boleh bernilai negatif (kurang dari 0)!', 'Nilai Tidak Valid', 'warning');
        return;
      }
      if (!isNaN(parsed) && parsed > 100) {
        showAlert('Nilai maksimal adalah 100!', 'Nilai Tidak Valid', 'warning');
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

        const computed = computeTpRecord(
          newUhScores,
          newAssignmentScores,
          newBlockScore,
          Number(prev.assignment.kktp) || 70,
          Number(prev.assignment.weight_uh) || 0.70,
          Number(prev.assignment.weight_assignment) || 0.30,
          Number(prev.assignment.weight_tp_daily) || 0.80,
          Number(prev.assignment.weight_block) || 0.20
        );

        const updatedTpScores = {
          ...st.tp_scores,
          [activeLoId]: {
            ...currentScore,
            uh_scores: newUhScores,
            assignment_scores: newAssignmentScores,
            block_score: newBlockScore,
            avg_uh: computed.avg_uh,
            avg_assignment: computed.avg_assignment,
            tp_daily_score: computed.tp_daily_score,
            tp_final_score: computed.tp_final_score,
            predicate: computed.predicate,
          },
        };

        // Recalculate student rapor average if TP final scores exist
        const allFinalScores: number[] = [];
        for (const lo of prev.learning_objectives) {
          const tpScore = updatedTpScores[lo.id];
          if (tpScore && tpScore.tp_final_score !== null && tpScore.tp_final_score !== undefined) {
            allFinalScores.push(tpScore.tp_final_score);
          }
        }

        const newRaporAverage = allFinalScores.length > 0
          ? Math.round(allFinalScores.reduce((acc, v) => acc + v, 0) / allFinalScores.length)
          : st.rapor_score;

        const newRaporPredicate = newRaporAverage !== null && newRaporAverage !== undefined
          ? getPredicate(newRaporAverage, Number(prev.assignment.kktp) || 70)
          : st.rapor_predicate;

        return {
          ...st,
          rapor_score: newRaporAverage,
          rapor_predicate: newRaporPredicate,
          tp_scores: updatedTpScores,
        };
      });

      return { ...prev, students: updatedStudents };
    });

    const key = `${studentId}_${activeLoId}_${field}`;
    setPendingChanges((prev) => ({
      ...prev,
      [key]: { studentId, loId: activeLoId, field, value: numVal },
    }));
  };

  // Commit pending changes with verification dialog
  const handleSavePendingGrades = async () => {
    const changeList = Object.values(pendingChanges);
    if (changeList.length === 0 || !gradebook) return;

    const confirmed = await showConfirm(
      `Apakah Anda yakin ingin menyimpan perubahan nilai untuk ${changeList.length} data siswa?`,
      {
        title: 'Verifikasi Simpan Nilai',
        confirmLabel: 'Ya, Simpan Nilai',
        cancelLabel: 'Batal',
        type: 'confirm',
      }
    );

    if (!confirmed) return;

    try {
      setIsSaving(true);
      setSaveStatus('saving');

      // Execute updates
      for (const item of changeList) {
        await updateGradeCell({
          course_assignment_id: gradebook.assignment.id,
          learning_objective_id: item.loId,
          student_id: item.studentId,
          field: item.field,
          value: item.value,
        });
      }

      setPendingChanges({});
      const nowStr = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
      setLastSavedTime(nowStr);
      setSaveStatus('saved');

      // Refresh to get authoritative recalculated averages and report matrices
      const [gbRes, anRes] = await Promise.all([
        fetchGradebook(gradebook.assignment.id),
        fetchAnalytics(gradebook.assignment.id),
      ]);
      setGradebook(gbRes);
      setAnalytics(anRes.tp_analytics);

      showAlert('Perubahan nilai berhasil disimpan ke server.', 'Tersimpan', 'success');
    } catch (err: any) {
      console.error('Save error:', err);
      setSaveStatus('error');
      showAlert('Gagal menyimpan nilai: ' + (err.message || 'Kesalahan jaringan'), 'Gagal Simpan', 'error');
    } finally {
      setIsSaving(false);
    }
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
          <div className="flex items-center gap-2 mt-3">
            <button
              type="button"
              onClick={() => assignmentId && loadData(parseInt(assignmentId, 10))}
              className="px-3 py-1.5 bg-rose-600 text-white rounded-md text-xs font-semibold hover:bg-rose-700 transition-colors cursor-pointer"
            >
              Coba Lagi
            </button>
            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              className="px-3 py-1.5 bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 rounded-md text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Kembali</span>
            </button>
          </div>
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
  const pendingCount = Object.keys(pendingChanges).length;

  return (
    <div className="space-y-4">
      {/* 1. Breadcrumb & Status Keterangan Tersimpan */}
      <div className="bg-white border border-slate-200 rounded-xl p-3 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 text-xs text-slate-600 flex-wrap">
          <button
            type="button"
            onClick={() => navigate('/dashboard')}
            className="text-blue-700 hover:text-blue-900 font-semibold flex items-center gap-1 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Daftar Kelas</span>
          </button>
          <span className="text-slate-300">/</span>
          <span className="text-slate-500">Lembar Nilai</span>
          <span className="text-slate-300">/</span>
          <span className="font-bold text-slate-900">
            Kelas {gradebook.assignment.class_name} ({formatClassLevel(gradebook.assignment.class_level)})
          </span>
          <span className="text-slate-300">•</span>
          <span className="font-semibold text-slate-700">{gradebook.assignment.subject_name}</span>
        </div>

        {/* Status Tersimpan & Tombol Simpan dengan Verifikasi */}
        <div className="flex items-center gap-2 flex-wrap">
          {pendingCount > 0 ? (
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-amber-800 bg-amber-50 px-2.5 py-1 rounded-md border border-amber-200 flex items-center gap-1.5">
                <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
                <span>{pendingCount} nilai diubah (belum disimpan)</span>
              </span>
              <button
                type="button"
                onClick={handleSavePendingGrades}
                disabled={isSaving}
                className="flex items-center gap-1.5 px-3 py-1 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white rounded-md text-xs font-bold transition-all shadow-xs cursor-pointer disabled:opacity-50"
              >
                {isSaving ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>Menyimpan...</span>
                  </>
                ) : (
                  <>
                    <Save className="w-3.5 h-3.5" />
                    <span>Simpan Nilai</span>
                  </>
                )}
              </button>
            </div>
          ) : isSaving || saveStatus === 'saving' ? (
            <span className="text-xs font-semibold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-md border border-blue-200 flex items-center gap-1.5">
              <RefreshCw className="w-3.5 h-3.5 text-blue-600 animate-spin" />
              <span>Menyimpan ke server...</span>
            </span>
          ) : saveStatus === 'saved' ? (
            <span className="text-xs font-semibold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>Semua nilai tersimpan {lastSavedTime ? `(pk ${lastSavedTime})` : ''}</span>
            </span>
          ) : saveStatus === 'error' ? (
            <span className="text-xs font-semibold text-rose-800 bg-rose-50 px-2.5 py-1 rounded-md border border-rose-200 flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5 text-rose-600" />
              <span>Gagal simpan nilai</span>
            </span>
          ) : null}
        </div>
      </div>

      {currentUser?.role === 'kepsek' && (
        <div className="p-2.5 bg-amber-50 border border-amber-200 rounded-md text-amber-900 text-xs flex items-center gap-2">
          <Eye className="w-4 h-4 text-amber-600 shrink-0" />
          <span>Mode hanya-lihat.</span>
        </div>
      )}

      {/* 2. Sub Tabs: Segmented Control & Actions Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-100 p-1.5 rounded-xl border border-slate-200">
        <div className="flex flex-wrap items-center gap-1.5">
          {/* Rekap Rapor Akhir Tab */}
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

          {/* Dropdown Pemilihan TP */}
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

          {/* Analisis Ketuntasan Tab */}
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

        {/* Right Action Buttons */}
        <div className="flex items-center gap-1.5 flex-wrap">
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
          pendingChanges={pendingChanges}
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

      {/* Import Grades Excel Modal */}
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
