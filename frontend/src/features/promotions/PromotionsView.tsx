import React, { useState, useEffect, useMemo, useCallback } from 'react';
import type { PromotionSummary } from '../../services/academicService';
import {
  fetchPromotionSummary,
  fetchClassStudentsForPromotion,
  graduateTwelfthGrade,
  distributeElectivesApi,
  rolloverBatchApi,
} from '../../services/academicService';
import {
  CheckCircle2,
  AlertCircle,
  Compass,
  Repeat,
  GraduationCap,
} from 'lucide-react';
import { ClassCurriculumModal } from '../academic/ClassCurriculumModal';
import { ElectivesTab } from './ElectivesTab';
import { RolloverTab } from './RolloverTab';
import { GraduationTab } from './GraduationTab';

type PromotionTab = 'electives' | 'rollover' | 'graduation';

export const PromotionsView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<PromotionTab>('electives');
  const [summary, setSummary] = useState<PromotionSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Tab 1: Electives Distribution
  const [electivesSourceId, setElectivesSourceId] = useState<number>(1);
  const [sourceStudents, setSourceStudents] = useState<any[]>([]);
  const [loadingSourceStudents, setLoadingSourceStudents] = useState(false);
  const [selectedStudentIds, setSelectedStudentIds] = useState<number[]>([]);
  const [studentTargetMap, setStudentTargetMap] = useState<Record<number, number>>({});
  const [batchTargetClassId, setBatchTargetClassId] = useState<number>(0);
  const [isSubmittingElectives, setIsSubmittingElectives] = useState(false);
  const [managingCurriculumClass, setManagingCurriculumClass] = useState<any | null>(null);

  // Tab 2: Rollover
  const [rolloverPairs, setRolloverPairs] = useState<Array<{ source_class_id: number; target_class_id: number }>>([]);
  const [expandedRolloverClass, setExpandedRolloverClass] = useState<number | null>(null);
  const [previewStudents, setPreviewStudents] = useState<Record<number, any[]>>({});
  const [loadingPreview, setLoadingPreview] = useState<number | null>(null);
  const [isSubmittingRollover, setIsSubmittingRollover] = useState(false);

  // Tab 3: Graduation
  const [isGraduating, setIsGraduating] = useState(false);

  const loadStudentsForElectives = useCallback(async (classId: number, xiClassesList?: any[]) => {
    try {
      setLoadingSourceStudents(true);
      const res = await fetchClassStudentsForPromotion(classId);
      const safeStudents = Array.isArray(res) ? res : [];
      setSourceStudents(safeStudents);
      setSelectedStudentIds(safeStudents.map((s) => s.id));

      const defaultTarget = xiClassesList && xiClassesList.length > 0 ? xiClassesList[0].id : 0;
      const initialMap: Record<number, number> = {};
      safeStudents.forEach((s) => {
        initialMap[s.id] = defaultTarget;
      });
      setStudentTargetMap(initialMap);
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message || 'Gagal memuat siswa kelas asal' });
    } finally {
      setLoadingSourceStudents(false);
    }
  }, []);

  const loadSummaryData = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetchPromotionSummary();
      setSummary(res);

      const classes = Array.isArray(res?.classes) ? res.classes : [];
      const xClasses = classes.filter((c) => c.level === 'X');
      const xiClasses = classes.filter((c) => c.level === 'XI');
      const xiiClasses = classes.filter((c) => c.level === 'XII');

      if (xClasses.length > 0) {
        setElectivesSourceId(xClasses[0].id);
        loadStudentsForElectives(xClasses[0].id, xiClasses);
      }

      if (xiClasses.length > 0) {
        setBatchTargetClassId(xiClasses[0].id);
      }

      // Initialize auto-pairs for Tab 2
      const pairs: Array<{ source_class_id: number; target_class_id: number }> = [];
      xiClasses.forEach((xi) => {
        const xiSuffix = xi.name.split(' ').pop() || '';
        const matchingXii = xiiClasses.find((xii) => xii.name.endsWith(xiSuffix));
        if (matchingXii) {
          pairs.push({
            source_class_id: xi.id,
            target_class_id: matchingXii.id,
          });
        } else if (xiiClasses.length > 0) {
          pairs.push({
            source_class_id: xi.id,
            target_class_id: xiiClasses[0].id,
          });
        }
      });
      setRolloverPairs(pairs);
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message || 'Gagal memuat ringkasan kenaikan kelas' });
    } finally {
      setLoading(false);
    }
  }, [loadStudentsForElectives]);

  useEffect(() => {
    loadSummaryData();
  }, [loadSummaryData]);

  const handleSourceClassChange = (classId: number) => {
    setElectivesSourceId(classId);
    const xiClasses = summary?.classes?.filter((c) => c.level === 'XI') || [];
    loadStudentsForElectives(classId, xiClasses);
  };

  const toggleStudentSelection = (id: number) => {
    setSelectedStudentIds((prev) =>
      prev.includes(id) ? prev.filter((sid) => sid !== id) : [...prev, id]
    );
  };

  const toggleSelectAllStudents = () => {
    if (selectedStudentIds.length === sourceStudents.length) {
      setSelectedStudentIds([]);
    } else {
      setSelectedStudentIds(sourceStudents.map((s) => s.id));
    }
  };

  const handleApplyBatchTarget = () => {
    if (selectedStudentIds.length === 0) {
      alert('Pilih minimal 1 siswa untuk menerapkan kelas tujuan.');
      return;
    }
    setStudentTargetMap((prev) => {
      const copy = { ...prev };
      selectedStudentIds.forEach((id) => {
        copy[id] = batchTargetClassId;
      });
      return copy;
    });
  };

  const distributionBreakdown = useMemo(() => {
    const counts: Record<number, number> = {};
    Object.values(studentTargetMap).forEach((targetId) => {
      if (targetId) {
        counts[targetId] = (counts[targetId] || 0) + 1;
      }
    });
    return counts;
  }, [studentTargetMap]);

  const handleSubmitElectives = async () => {
    if (sourceStudents.length === 0) return;

    const payloadDistributions = sourceStudents
      .filter((s) => selectedStudentIds.includes(s.id))
      .map((s) => ({
        student_id: s.id,
        target_class_id: studentTargetMap[s.id],
      }))
      .filter((d) => Boolean(d.target_class_id));

    if (payloadDistributions.length === 0) {
      alert('Pilih minimal 1 siswa dengan target kelas valid.');
      return;
    }

    const sourceName = summary?.classes.find((c) => c.id === electivesSourceId)?.name;
    const confirmed = window.confirm(
      `Terapkan penempatan untuk ${payloadDistributions.length} siswa dari Kelas ${sourceName}?`
    );
    if (!confirmed) return;

    try {
      setIsSubmittingElectives(true);
      setMessage(null);
      const res = await distributeElectivesApi({
        source_class_id: electivesSourceId,
        distributions: payloadDistributions,
      });
      setMessage({ type: 'success', text: res.message || 'Penempatan siswa berhasil disimpan.' });
      await loadSummaryData();
      await loadStudentsForElectives(electivesSourceId);
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message || 'Gagal menyimpan penempatan siswa.' });
    } finally {
      setIsSubmittingElectives(false);
    }
  };

  const toggleExpandRollover = async (classId: number) => {
    if (expandedRolloverClass === classId) {
      setExpandedRolloverClass(null);
      return;
    }
    setExpandedRolloverClass(classId);
    if (!previewStudents[classId]) {
      try {
        setLoadingPreview(classId);
        const res = await fetchClassStudentsForPromotion(classId);
        setPreviewStudents((prev) => ({ ...prev, [classId]: res }));
      } catch (err) {
        console.error(err);
      } finally {
        setLoadingPreview(null);
      }
    }
  };

  const handleUpdateRolloverTarget = (sourceClassId: number, targetClassId: number) => {
    setRolloverPairs((prev) =>
      prev.map((p) => (p.source_class_id === sourceClassId ? { ...p, target_class_id: targetClassId } : p))
    );
  };

  const handleSubmitBatchRollover = async () => {
    if (rolloverPairs.length === 0) return;

    const confirmed = window.confirm(
      `Eksekusi kenaikan rombel untuk ${rolloverPairs.length} kelas XI ke XII?`
    );
    if (!confirmed) return;

    try {
      setIsSubmittingRollover(true);
      setMessage(null);
      const res = await rolloverBatchApi({ pairs: rolloverPairs });
      setMessage({ type: 'success', text: res.message || 'Kenaikan rombel berhasil diproses.' });
      await loadSummaryData();
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message || 'Gagal memproses kenaikan rombel.' });
    } finally {
      setIsSubmittingRollover(false);
    }
  };

  const handleGraduate = async () => {
    const confirmed = window.confirm(
      'Yakin ingin meluluskan seluruh siswa kelas XII? Status siswa akan dialihkan menjadi Alumni.'
    );
    if (!confirmed) return;

    try {
      setIsGraduating(true);
      setMessage(null);
      const res = await graduateTwelfthGrade();
      setMessage({ type: 'success', text: res.message });
      await loadSummaryData();
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message });
    } finally {
      setIsGraduating(false);
    }
  };

  if (loading) {
    return (
      <div className="py-16 text-center text-xs font-semibold text-slate-500">
        Memuat data kenaikan kelas...
      </div>
    );
  }

  const xClasses = summary?.classes.filter((c) => c.level === 'X') || [];
  const xiClasses = summary?.classes.filter((c) => c.level === 'XI') || [];
  const xiiClasses = summary?.classes.filter((c) => c.level === 'XII') || [];
  const xiiStudentCount = xiiClasses.reduce((acc, c) => acc + c.student_count, 0);

  return (
    <div className="space-y-4">
      {/* 1. Header (Flat, Clean, IBM Carbon Style) */}
      <div className="bg-white border border-slate-200 p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
            Kurikulum &bull; Kenaikan Kelas & Peminatan
          </div>
          <h1 className="text-xl font-bold text-slate-900 mt-0.5">
            Kenaikan Kelas & Penjurusan Siswa
          </h1>
          <p className="text-xs text-slate-600 mt-1">
            Penempatan peminatan Fase E ke F, kenaikan rombel Fase F, dan kelulusan angkatan.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="border border-slate-200 px-3 py-2 text-center bg-slate-50">
            <div className="text-[10px] font-semibold text-slate-500 uppercase">Siswa Aktif</div>
            <div className="text-base font-bold font-mono text-slate-900">{summary?.total_active || 0}</div>
          </div>
          <div className="border border-slate-200 px-3 py-2 text-center bg-slate-50">
            <div className="text-[10px] font-semibold text-slate-500 uppercase">Alumni</div>
            <div className="text-base font-bold font-mono text-slate-900">{summary?.graduated_count || 0}</div>
          </div>
        </div>
      </div>

      {/* Notification */}
      {message && (
        <div
          className={`p-3 text-xs font-medium flex items-center space-x-2 border ${
            message.type === 'success'
              ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
              : 'bg-rose-50 text-rose-800 border-rose-300'
          }`}
        >
          {message.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
          )}
          <span>{message.text}</span>
        </div>
      )}

      {/* Tab Navigation (Flat border bottom) */}
      <div className="flex items-center gap-1 border-b border-slate-200">
        <button
          type="button"
          onClick={() => setActiveTab('electives')}
          className={`flex items-center gap-2 px-4 py-2.5 text-xs font-semibold border-b-2 transition-colors cursor-pointer ${
            activeTab === 'electives'
              ? 'border-blue-600 text-blue-600 bg-white'
              : 'border-transparent text-slate-600 hover:text-slate-900'
          }`}
        >
          <Compass className="w-4 h-4" />
          <span>Peminatan Kelas X ➔ XI</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('rollover')}
          className={`flex items-center gap-2 px-4 py-2.5 text-xs font-semibold border-b-2 transition-colors cursor-pointer ${
            activeTab === 'rollover'
              ? 'border-blue-600 text-blue-600 bg-white'
              : 'border-transparent text-slate-600 hover:text-slate-900'
          }`}
        >
          <Repeat className="w-4 h-4" />
          <span>Kenaikan Rombel XI ➔ XII</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('graduation')}
          className={`flex items-center gap-2 px-4 py-2.5 text-xs font-semibold border-b-2 transition-colors cursor-pointer ${
            activeTab === 'graduation'
              ? 'border-blue-600 text-blue-600 bg-white'
              : 'border-transparent text-slate-600 hover:text-slate-900'
          }`}
        >
          <GraduationCap className="w-4 h-4" />
          <span>Kelulusan Kelas XII</span>
        </button>
      </div>

      {/* Tab Contents */}
      {activeTab === 'electives' && (
        <ElectivesTab
          xClasses={xClasses}
          xiClasses={xiClasses}
          electivesSourceId={electivesSourceId}
          onSourceClassChange={handleSourceClassChange}
          sourceStudents={sourceStudents}
          loadingStudents={loadingSourceStudents}
          selectedStudentIds={selectedStudentIds}
          onToggleStudent={toggleStudentSelection}
          onToggleSelectAll={toggleSelectAllStudents}
          studentTargetMap={studentTargetMap}
          onStudentTargetChange={(sid, tid) =>
            setStudentTargetMap((prev) => ({ ...prev, [sid]: tid }))
          }
          batchTargetClassId={batchTargetClassId}
          onBatchTargetClassIdChange={setBatchTargetClassId}
          onApplyBatchTarget={handleApplyBatchTarget}
          distributionBreakdown={distributionBreakdown}
          onSubmitElectives={handleSubmitElectives}
          isSubmitting={isSubmittingElectives}
          onOpenCurriculumModal={(c) => setManagingCurriculumClass(c)}
        />
      )}

      {activeTab === 'rollover' && (
        <RolloverTab
          rolloverPairs={rolloverPairs}
          xiClasses={xiClasses}
          xiiClasses={xiiClasses}
          onUpdateRolloverTarget={handleUpdateRolloverTarget}
          expandedRolloverClass={expandedRolloverClass}
          onToggleExpandRollover={toggleExpandRollover}
          previewStudents={previewStudents}
          loadingPreview={loadingPreview}
          onSubmitBatchRollover={handleSubmitBatchRollover}
          isSubmitting={isSubmittingRollover}
        />
      )}

      {activeTab === 'graduation' && (
        <GraduationTab
          xiiClasses={xiiClasses}
          xiiStudentCount={xiiStudentCount}
          onGraduate={handleGraduate}
          isGraduating={isGraduating}
        />
      )}

      {/* Curriculum Modal */}
      {managingCurriculumClass && (
        <ClassCurriculumModal
          isOpen={true}
          onClose={() => setManagingCurriculumClass(null)}
          classId={managingCurriculumClass.id}
          className={managingCurriculumClass.name}
          classLevel={managingCurriculumClass.level}
          onRefresh={loadSummaryData}
        />
      )}
    </div>
  );
};
