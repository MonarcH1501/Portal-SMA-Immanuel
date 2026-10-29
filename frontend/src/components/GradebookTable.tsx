import React, { useState, useMemo } from 'react';
import type {
  StudentRow,
  LearningObjective,
  UhScoreItem,
} from '../types/gradebook';
import { RemedialModal } from './RemedialModal';
import { computeTpRecord } from '../utils/gradingEngine';
import {
  Search,
  Settings2,
  Plus,
  Minus,
} from 'lucide-react';
import { useApp } from '../hooks/useApp';

interface GradebookTableProps {
  students: StudentRow[];
  currentLo: LearningObjective;
  kktp: number;
  weights: {
    uh: number;
    assignment: number;
    tp_daily: number;
    block: number;
  };
  onCellChange: (studentId: number, field: string, value: number | null | string) => void;
  onOpenKkmModal?: () => void;
  pendingChanges?: Record<string, any>;
}

export const GradebookTable: React.FC<GradebookTableProps> = ({
  students,
  currentLo,
  kktp,
  weights,
  onCellChange,
  onOpenKkmModal,
  pendingChanges = {},
}) => {
  const { showAlert, showConfirm, fontSize } = useApp();
  const [search, setSearch] = useState('');
  const [filterMode, setFilterMode] = useState<'all' | 'remedial' | 'tuntas'>('all');

  // Remedial Modal State
  const [modalState, setModalState] = useState<{
    isOpen: boolean;
    student: StudentRow | null;
    uhKey: string;
  }>({
    isOpen: false,
    student: null,
    uhKey: 'A',
  });

  // Calculate highest existing UH and Tugas with data in current LO
  const maxExistingUh = Math.max(
    2,
    ...students.flatMap((s) => {
      const uhs = s.tp_scores[currentLo.id]?.uh_scores || {};
      return Object.keys(uhs)
        .filter((k) => {
          const item = uhs[k];
          return item && (item.orig !== null || item.rem1 !== null || item.rem2 !== null);
        })
        .map((k) => k.charCodeAt(0) - 64);
    })
  );

  const maxExistingTugas = Math.max(
    3,
    ...students.flatMap((s) => {
      const asgn = s.tp_scores[currentLo.id]?.assignment_scores || [];
      const filledIndices = asgn
        .map((v, i) => (v !== null && v !== undefined ? i + 1 : 0))
        .filter((v) => v > 0);
      return filledIndices.length > 0 ? filledIndices : [0];
    })
  );

  const [uhCount, setUhCount] = useState<number>(() => {
    const saved = localStorage.getItem(`ski_uh_count_lo_${currentLo.id}`);
    if (saved) {
      const parsed = parseInt(saved, 10);
      if (!isNaN(parsed)) return Math.max(maxExistingUh, parsed);
    }
    return Math.max(2, maxExistingUh);
  });

  const [tugasCount, setTugasCount] = useState<number>(() => {
    const saved = localStorage.getItem(`ski_tugas_count_lo_${currentLo.id}`);
    if (saved) {
      const parsed = parseInt(saved, 10);
      if (!isNaN(parsed)) return Math.max(maxExistingTugas, parsed);
    }
    return Math.max(3, maxExistingTugas);
  });

  // Keep columns synced when changing TP tab
  React.useEffect(() => {
    const savedUh = localStorage.getItem(`ski_uh_count_lo_${currentLo.id}`);
    const targetUh = savedUh ? Math.max(maxExistingUh, parseInt(savedUh, 10)) : Math.max(2, maxExistingUh);
    setUhCount(targetUh);

    const savedTugas = localStorage.getItem(`ski_tugas_count_lo_${currentLo.id}`);
    const targetTugas = savedTugas ? Math.max(maxExistingTugas, parseInt(savedTugas, 10)) : Math.max(3, maxExistingTugas);
    setTugasCount(targetTugas);
  }, [currentLo.id, maxExistingUh, maxExistingTugas]);

  const handleAddUh = () => {
    if (uhCount >= 6) {
      showAlert('Maksimal 6 kolom Ulangan Harian (UH 1 s.d. UH 6) per TP.', 'Batas Kolom', 'warning');
      return;
    }
    const next = uhCount + 1;
    setUhCount(next);
    localStorage.setItem(`ski_uh_count_lo_${currentLo.id}`, String(next));
  };

  const handleRemoveUh = async () => {
    if (uhCount <= 1) {
      showAlert('Minimal harus ada 1 kolom Ulangan Harian.', 'Batas Kolom', 'warning');
      return;
    }
    const lastLetter = String.fromCharCode(64 + uhCount);
    const hasData = students.some((s) => {
      const uh = s.tp_scores[currentLo.id]?.uh_scores?.[lastLetter];
      return uh?.orig !== null && uh?.orig !== undefined;
    });
    if (hasData) {
      const confirmDel = await showConfirm(
        `Kolom UH ${uhCount} (${lastLetter}) memiliki nilai pada siswa.\nApakah Anda yakin ingin menyembunyikan kolom ini?`,
        { title: 'Sembunyikan Kolom UH', confirmLabel: 'Ya, Sembunyikan', type: 'warning' }
      );
      if (!confirmDel) return;
    }
    const next = uhCount - 1;
    setUhCount(next);
    localStorage.setItem(`ski_uh_count_lo_${currentLo.id}`, String(next));
  };

  const handleAddTugas = () => {
    if (tugasCount >= 10) {
      showAlert('Maksimal 10 kolom Tugas per TP.', 'Batas Kolom', 'warning');
      return;
    }
    const next = tugasCount + 1;
    setTugasCount(next);
    localStorage.setItem(`ski_tugas_count_lo_${currentLo.id}`, String(next));
  };

  const handleRemoveTugas = async () => {
    if (tugasCount <= 1) {
      showAlert('Minimal harus ada 1 kolom Tugas.', 'Batas Kolom', 'warning');
      return;
    }
    const lastIdx = tugasCount - 1;
    const hasData = students.some((s) => {
      const score = s.tp_scores[currentLo.id]?.assignment_scores?.[lastIdx];
      return score !== null && score !== undefined;
    });
    if (hasData) {
      const confirmDel = await showConfirm(
        `Kolom Tugas ${tugasCount} memiliki nilai pada siswa.\nApakah Anda yakin ingin menyembunyikan kolom ini?`,
        { title: 'Sembunyikan Kolom Tugas', confirmLabel: 'Ya, Sembunyikan', type: 'warning' }
      );
      if (!confirmDel) return;
    }
    const next = tugasCount - 1;
    setTugasCount(next);
    localStorage.setItem(`ski_tugas_count_lo_${currentLo.id}`, String(next));
  };

  const uhLetters = Array.from({ length: uhCount }, (_, i) => String.fromCharCode(65 + i));

  const handleCellInputChange = (
    studentId: number,
    field: string,
    rawVal: string
  ) => {
    if (rawVal === '') {
      onCellChange(studentId, field, '');
      return;
    }
    const num = parseFloat(rawVal);
    if (isNaN(num)) return;
    if (num < 0) {
      showAlert('Nilai tidak boleh bernilai negatif (kurang dari 0)!', 'Nilai Tidak Valid', 'warning');
      return;
    }
    if (num > 100) {
      showAlert('Nilai maksimal adalah 100!', 'Nilai Tidak Valid', 'warning');
      return;
    }
    onCellChange(studentId, field, num);
  };

  // Sort students alphabetically by full_name
  const sortedStudents = useMemo(() => {
    return [...students].sort((a, b) => a.full_name.localeCompare(b.full_name, 'id'));
  }, [students]);

  const filteredStudents = sortedStudents.filter((st) => {
    const matchesSearch =
      st.full_name.toLowerCase().includes(search.toLowerCase()) ||
      st.nis.includes(search) ||
      st.nisn.includes(search);

    if (!matchesSearch) return false;

    const score = st.tp_scores[currentLo.id];
    let finalTp = score?.tp_final_score;
    if (score?.uh_scores || score?.assignment_scores) {
      const computed = computeTpRecord(
        score.uh_scores || {},
        score.assignment_scores || [],
        score.block_score,
        kktp,
        weights.uh,
        weights.assignment,
        weights.tp_daily,
        weights.block
      );
      if (computed.tp_final_score !== null) {
        finalTp = computed.tp_final_score;
      }
    }

    if (filterMode === 'remedial') {
      return finalTp !== null && finalTp !== undefined && finalTp < kktp;
    }
    if (filterMode === 'tuntas') {
      return finalTp !== null && finalTp !== undefined && finalTp >= kktp;
    }
    return true;
  });

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    rowIndex: number,
    colKey: string
  ) => {
    // Prevent typing negative sign or exponential
    if (e.key === '-' || e.key === 'e' || e.key === 'E') {
      e.preventDefault();
      return;
    }

    if (e.key === 'Enter' || e.key === 'ArrowDown') {
      e.preventDefault();
      const nextInput = document.querySelector<HTMLInputElement>(
        `input[data-row="${rowIndex + 1}"][data-col="${colKey}"]`
      );
      nextInput?.focus();
      nextInput?.select();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const prevInput = document.querySelector<HTMLInputElement>(
        `input[data-row="${rowIndex - 1}"][data-col="${colKey}"]`
      );
      prevInput?.focus();
      prevInput?.select();
    }
  };

  const getPredicateBadgeColor = (pred: string | null) => {
    switch (pred) {
      case 'A':
        return 'bg-emerald-50 text-emerald-800 border-emerald-300';
      case 'B':
        return 'bg-blue-50 text-blue-800 border-blue-200';
      case 'C':
        return 'bg-amber-50 text-amber-800 border-amber-300';
      case 'D':
        return 'bg-rose-50 text-rose-800 border-rose-300';
      default:
        return 'bg-slate-50 text-slate-400 border-slate-200';
    }
  };

  const fontClass =
    fontSize === 'small'
      ? 'text-[11px]'
      : fontSize === 'large'
      ? 'text-sm'
      : fontSize === 'xlarge'
      ? 'text-base'
      : 'text-xs';

  return (
    <div className={`space-y-4 ${fontClass}`}>
      {/* 1. Header Informasi TP yang Sedang Diisi */}
      <div className="bg-white border-2 border-blue-200 rounded-xl p-4 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold text-sm shrink-0 shadow-xs">
            {currentLo.code}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-blue-700 uppercase tracking-wide">
                Lembar Nilai Tujuan Pembelajaran (TP)
              </span>
              <span className="text-xs text-slate-400">•</span>
              <span className="text-xs font-semibold text-slate-600 flex items-center gap-1.5">
                Standar KKM: <strong className="text-blue-900 font-bold">{kktp}</strong>
                {onOpenKkmModal && (
                  <button
                    type="button"
                    onClick={onOpenKkmModal}
                    className="ml-1 inline-flex items-center gap-1 text-[11px] font-semibold text-blue-700 bg-blue-100/80 hover:bg-blue-200 px-2 py-0.5 rounded cursor-pointer transition-colors"
                    title="Atur KKM kesepakatan khusus untuk kelas ini"
                  >
                    <Settings2 className="w-3 h-3" />
                    <span>Ubah KKM</span>
                  </button>
                )}
              </span>
            </div>
            <h3 className="text-base font-bold text-slate-900 mt-0.5">
              {currentLo.short_name || currentLo.description}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">
              Materi: {currentLo.description}
            </p>
          </div>
        </div>
      </div>

      {/* 2. Toolbar Pencarian & Filter Siswa */}
      <div className="bg-white p-3 rounded-xl border border-slate-200 flex flex-wrap items-center justify-between gap-3 shadow-2xs">
        {/* Search Input */}
        <div className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari nama siswa atau NIS..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-hidden focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        {/* Filter Tab Buttons */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setFilterMode('all')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
              filterMode === 'all'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Semua Siswa ({students.length})
          </button>
          <button
            type="button"
            onClick={() => setFilterMode('tuntas')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
              filterMode === 'tuntas'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Tuntas (≥{kktp})
          </button>
          <button
            type="button"
            onClick={() => setFilterMode('remedial')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
              filterMode === 'remedial'
                ? 'bg-rose-600 text-white shadow-xs'
                : 'bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200'
            }`}
          >
            Perlu Remedial (&lt;{kktp})
          </button>
        </div>

        <div className="text-xs text-slate-500 font-medium">
          Menampilkan <span className="font-bold text-slate-800">{filteredStudents.length}</span> dari {students.length} siswa
        </div>
      </div>

      {/* 3. Tabel Nilai Bersih & Jelas (Excel-Like Grid) */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto max-h-[calc(100vh-290px)]">
          <table className="w-full border-collapse text-left">
            {/* Header Level 1 */}
            <thead className="bg-slate-50 sticky top-0 z-20 border-b border-slate-300 select-none">
              <tr className="border-b border-slate-200 text-slate-700 font-bold text-xs">
                <th rowSpan={2} className="px-3 py-3 w-12 text-center sticky left-0 bg-slate-100 z-30 border-r border-slate-300">
                  No
                </th>
                <th rowSpan={2} className="px-4 py-3 min-w-[210px] sticky left-12 bg-slate-100 z-30 border-r border-slate-300 shadow-[2px_0_4px_-1px_rgba(0,0,0,0.08)]">
                  <div>Nama Lengkap Siswa</div>
                </th>
                
                {/* Manual Input Section: UH */}
                <th colSpan={uhCount + 1} className="px-3 py-2 text-center bg-white border-r border-slate-300 font-bold text-slate-900">
                  <div className="flex items-center justify-between gap-1.5 px-1">
                    <div className="flex items-center gap-1.5">
                      <span>Ulangan Harian ({Math.round(weights.uh * 100)}%)</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={handleAddUh}
                        title="Tambah Kolom Ulangan Harian (Maks. 6)"
                        className="px-1.5 py-0.5 text-[10px] font-bold bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200 rounded cursor-pointer transition-colors flex items-center gap-0.5"
                      >
                        <Plus className="w-3 h-3" />
                        <span>UH</span>
                      </button>
                      {uhCount > 1 && (
                        <button
                          type="button"
                          onClick={handleRemoveUh}
                          title="Hapus Kolom UH Terakhir"
                          className="p-1 text-[10px] font-bold bg-slate-50 text-slate-600 hover:bg-rose-50 hover:text-rose-600 border border-slate-200 rounded cursor-pointer transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  </div>
                </th>

                {/* Manual Input Section: Tugas */}
                <th colSpan={tugasCount + 1} className="px-3 py-2 text-center bg-white border-r border-slate-300 font-bold text-slate-900">
                  <div className="flex items-center justify-between gap-1.5 px-1">
                    <div className="flex items-center gap-1.5">
                      <span>Tugas ({Math.round(weights.assignment * 100)}%)</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={handleAddTugas}
                        title="Tambah Kolom Tugas (Maks. 10)"
                        className="px-1.5 py-0.5 text-[10px] font-bold bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200 rounded cursor-pointer transition-colors flex items-center gap-0.5"
                      >
                        <Plus className="w-3 h-3" />
                        <span>Tugas</span>
                      </button>
                      {tugasCount > 1 && (
                        <button
                          type="button"
                          onClick={handleRemoveTugas}
                          title="Hapus Kolom Tugas Terakhir"
                          className="p-1 text-[10px] font-bold bg-slate-50 text-slate-600 hover:bg-rose-50 hover:text-rose-600 border border-slate-200 rounded cursor-pointer transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  </div>
                </th>

                {/* Formula: Rata-Rata Nilai Harian (TP) */}
                <th rowSpan={2} className="px-3 py-3 text-center bg-blue-50 text-blue-950 font-bold border-r border-slate-300 w-24">
                  <div className="flex flex-col items-center">
                    <span>Nilai Harian</span>
                    <span className="text-[10px] text-blue-700 font-normal">
                      ({Math.round(weights.tp_daily * 100)}%)
                    </span>
                  </div>
                </th>

                {/* Manual Input Section: Ujian Blok */}
                <th rowSpan={2} className="px-3 py-3 text-center bg-white text-slate-900 font-bold border-r border-slate-300 w-24">
                  <div className="flex flex-col items-center">
                    <span>Ujian Blok</span>
                    <span className="text-[10px] text-slate-500 font-normal">
                      ({Math.round(weights.block * 100)}%)
                    </span>
                  </div>
                </th>

                {/* Formula: Nilai Akhir TP */}
                <th rowSpan={2} className="px-3 py-3 text-center bg-blue-100 text-blue-950 font-black border-r border-slate-300 w-24">
                  <div>Nilai Akhir</div>
                </th>

                {/* Predicate */}
                <th rowSpan={2} className="px-2 py-3 text-center bg-slate-50 text-slate-800 font-bold w-16">
                  Predikat
                </th>
              </tr>

              {/* Header Level 2: Sub-columns */}
              <tr className="text-slate-600 font-semibold text-[11px] bg-slate-50 border-b border-slate-300">
                {uhLetters.map((letter, i) => (
                  <th key={letter} className="px-1 py-1.5 text-center w-28 border-r border-slate-200 bg-white">
                    UH {i + 1}
                  </th>
                ))}
                <th className="px-1 py-1.5 text-center w-16 border-r border-slate-300 bg-blue-50/50 font-bold text-blue-900">
                  Rata UH
                </th>
                {Array.from({ length: tugasCount }).map((_, i) => (
                  <th key={i} className="px-1 py-1.5 text-center w-14 border-r border-slate-200 bg-white">
                    Tugas {i + 1}
                  </th>
                ))}
                <th className="px-1 py-1.5 text-center w-16 border-r border-slate-300 bg-blue-50/50 font-bold text-blue-900">
                  Rata Tugas
                </th>
              </tr>
            </thead>

            {/* Table Body */}
            <tbody className="divide-y divide-slate-200">
              {filteredStudents.map((st, idx) => {
                const sc = st.tp_scores[currentLo.id] || {
                  uh_scores: {},
                  assignment_scores: [],
                  avg_uh: null,
                  avg_assignment: null,
                  tp_daily_score: null,
                  block_score: null,
                  tp_final_score: null,
                  predicate: null,
                };

                const computed = computeTpRecord(
                  sc.uh_scores || {},
                  sc.assignment_scores || [],
                  sc.block_score,
                  kktp,
                  weights.uh,
                  weights.assignment,
                  weights.tp_daily,
                  weights.block
                );

                const displayAvgUh = computed.avg_uh !== null ? computed.avg_uh : sc.avg_uh;
                const displayAvgAssignment = computed.avg_assignment !== null ? computed.avg_assignment : sc.avg_assignment;
                const displayTpDaily = computed.tp_daily_score !== null ? computed.tp_daily_score : sc.tp_daily_score;
                const displayTpFinal = computed.tp_final_score !== null ? computed.tp_final_score : sc.tp_final_score;
                const displayPredicate = computed.predicate || sc.predicate;

                const assignments = sc.assignment_scores || [];

                return (
                  <tr
                    key={st.student_id}
                    className="group hover:bg-blue-50/30 transition-colors"
                  >
                    {/* No */}
                    <td className="px-2 py-2 text-center font-mono text-slate-400 sticky left-0 bg-white group-hover:bg-blue-50/50 transition-colors z-10 border-r border-slate-300">
                      {idx + 1}
                    </td>

                    {/* Nama Siswa */}
                    <td className="px-3 py-2 sticky left-12 bg-white group-hover:bg-blue-50/50 transition-colors z-10 border-r border-slate-300 shadow-[2px_0_4px_-1px_rgba(0,0,0,0.08)]">
                      <div className="font-semibold text-slate-900 truncate max-w-[210px]" title={st.full_name}>
                        {st.full_name}
                      </div>
                      <div className="text-[10px] text-slate-400 font-mono">
                        NISN: {st.nisn}
                      </div>
                    </td>

                    {/* Dynamic UH Columns */}
                    {uhLetters.map((letter, i) => {
                      const uhData = sc.uh_scores?.[letter] || { orig: null, rem1: null, rem2: null };
                      const colKey = `uh_${letter.toLowerCase()}_orig`;
                      const isPending = Boolean(pendingChanges[`${st.student_id}_${currentLo.id}_${colKey}`]);

                      return (
                        <td key={letter} className="px-1 py-1 text-center border-r border-slate-200">
                          <div className="flex items-center gap-1 justify-center">
                            <input
                              type="number"
                              min="0"
                              max="100"
                              data-row={idx}
                              data-col={colKey}
                              value={uhData.orig !== null ? uhData.orig : ''}
                              onChange={(e) =>
                                handleCellInputChange(st.student_id, colKey, e.target.value)
                              }
                              onKeyDown={(e) => handleKeyDown(e, idx, colKey)}
                              className={`w-13 h-8 text-center font-mono rounded border transition-colors focus:outline-hidden ${
                                isPending
                                  ? 'bg-amber-50 text-amber-900 border-amber-400 ring-2 ring-amber-300/60 font-bold'
                                  : uhData.orig !== null && uhData.orig < kktp
                                  ? 'bg-rose-50 text-rose-700 border-rose-300 font-bold focus:border-rose-500 focus:ring-1 focus:ring-rose-200'
                                  : 'bg-white text-slate-900 border-slate-300 focus:border-blue-600 focus:ring-1 focus:ring-blue-100'
                              }`}
                              placeholder="-"
                            />
                            <button
                              type="button"
                              onClick={() =>
                                setModalState({ isOpen: true, student: st, uhKey: letter })
                              }
                              title={`Remedial UH ${i + 1}`}
                              className={`px-1.5 py-1 text-[10px] font-semibold rounded cursor-pointer transition-colors ${
                                uhData.rem1 !== null || uhData.rem2 !== null
                                  ? 'bg-blue-100 text-blue-800 border border-blue-300 font-bold'
                                  : uhData.orig !== null && uhData.orig < kktp
                                  ? 'bg-rose-100 text-rose-800 border border-rose-300 hover:bg-rose-200 font-bold'
                                  : 'text-slate-400 hover:text-slate-700 hover:bg-slate-100 border border-slate-200'
                              }`}
                            >
                              {uhData.rem1 !== null ? `R:${uhData.rem1}` : '+ Rem'}
                            </button>
                          </div>
                        </td>
                      );
                    })}

                    {/* Rata-rata UH (Otomatis) */}
                    <td className="px-1.5 py-1 text-center font-mono font-bold text-blue-900 bg-blue-50/60 border-r border-slate-300">
                      {displayAvgUh !== null ? displayAvgUh : '-'}
                    </td>

                    {/* Dynamic Tugas Columns */}
                    {Array.from({ length: tugasCount }).map((_, tIdx) => {
                      const colKey = `tugas_${tIdx}`;
                      const val = assignments[tIdx];
                      const isPending = Boolean(pendingChanges[`${st.student_id}_${currentLo.id}_${colKey}`]);

                      return (
                        <td key={tIdx} className="px-1 py-1 text-center border-r border-slate-200">
                          <input
                            type="number"
                            min="0"
                            max="100"
                            data-row={idx}
                            data-col={colKey}
                            value={val !== undefined && val !== null ? val : ''}
                            onChange={(e) =>
                              handleCellInputChange(st.student_id, colKey, e.target.value)
                            }
                            onKeyDown={(e) => handleKeyDown(e, idx, colKey)}
                            className={`w-13 h-8 text-center font-mono rounded border transition-colors focus:outline-hidden ${
                              isPending
                                ? 'bg-amber-50 text-amber-900 border-amber-400 ring-2 ring-amber-300/60 font-bold'
                                : 'border-slate-300 bg-white text-slate-900 focus:border-blue-600 focus:ring-1 focus:ring-blue-100'
                            }`}
                            placeholder="-"
                          />
                        </td>
                      );
                    })}

                    {/* Rata-rata Tugas (Otomatis) */}
                    <td className="px-1.5 py-1 text-center font-mono font-bold text-blue-900 bg-blue-50/60 border-r border-slate-300">
                      {displayAvgAssignment !== null ? displayAvgAssignment : '-'}
                    </td>

                    {/* Nilai Harian TP (Otomatis) */}
                    <td className="px-1.5 py-1 text-center font-mono font-bold text-blue-950 bg-blue-50/80 border-r border-slate-300">
                      {displayTpDaily !== null ? displayTpDaily : '-'}
                    </td>

                    {/* Ujian Blok (Manual Input) */}
                    {(() => {
                      const isPending = Boolean(pendingChanges[`${st.student_id}_${currentLo.id}_block_score`]);
                      return (
                        <td className="px-1 py-1 text-center border-r border-slate-300">
                          <input
                            type="number"
                            min="0"
                            max="100"
                            data-row={idx}
                            data-col="block_score"
                            value={sc.block_score !== null ? sc.block_score : ''}
                            onChange={(e) =>
                              handleCellInputChange(st.student_id, 'block_score', e.target.value)
                            }
                            onKeyDown={(e) => handleKeyDown(e, idx, 'block_score')}
                            className={`w-14 h-8 text-center font-mono font-semibold rounded border transition-colors focus:outline-hidden ${
                              isPending
                                ? 'bg-amber-50 text-amber-900 border-amber-400 ring-2 ring-amber-300/60 font-bold'
                                : 'border-slate-300 bg-white text-slate-900 focus:border-blue-600 focus:ring-1 focus:ring-blue-100'
                            }`}
                            placeholder="-"
                          />
                        </td>
                      );
                    })()}

                    {/* Nilai Akhir TP (Otomatis) */}
                    <td className={`px-2 py-1 text-center font-mono font-black text-sm border-r border-slate-300 bg-blue-100/50 ${
                      displayTpFinal !== null && displayTpFinal >= kktp
                        ? 'text-blue-950'
                        : displayTpFinal !== null
                        ? 'text-rose-700 bg-rose-50/80'
                        : 'text-slate-400'
                    }`}>
                      {displayTpFinal !== null ? displayTpFinal : '-'}
                    </td>

                    {/* Predikat */}
                    <td className="px-1.5 py-1 text-center border-slate-200">
                      <span className={`inline-block px-2 py-0.5 rounded text-xs font-black border ${getPredicateBadgeColor(displayPredicate)}`}>
                        {displayPredicate || '-'}
                      </span>
                    </td>
                  </tr>
                );
              })}

              {filteredStudents.length === 0 && (
                <tr>
                  <td
                    colSpan={uhCount + tugasCount + 6}
                    className="py-12 text-center text-slate-400 font-medium"
                  >
                    Tidak ada siswa yang sesuai dengan filter pencarian.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Remedial Modal Component */}
      {modalState.isOpen && modalState.student && (
        <RemedialModal
          isOpen={modalState.isOpen}
          onClose={() => setModalState({ isOpen: false, student: null, uhKey: 'A' })}
          studentName={modalState.student.full_name}
          tpCode={currentLo.code}
          uhItemKey={modalState.uhKey}
          kktp={kktp}
          initialScore={
            modalState.student.tp_scores[currentLo.id]?.uh_scores?.[modalState.uhKey] || {
              orig: null,
              rem1: null,
              rem2: null,
            }
          }
          onSave={(scores: UhScoreItem) => {
            if (!modalState.student) return;
            const sId = modalState.student.student_id;
            const uKey = modalState.uhKey.toLowerCase();
            onCellChange(sId, `uh_${uKey}_orig`, scores.orig);
            onCellChange(sId, `uh_${uKey}_rem1`, scores.rem1);
            onCellChange(sId, `uh_${uKey}_rem2`, scores.rem2);
          }}
        />
      )}
    </div>
  );
};
