import React, { useState } from 'react';
import * as XLSX from 'xlsx';
import type { StudentRow, LearningObjective, Assignment } from '../types/gradebook';
import { Search, Copy, Check, Download, FileSpreadsheet } from 'lucide-react';

interface RaporSummaryTableProps {
  students: StudentRow[];
  learningObjectives: LearningObjective[];
  kktp: number;
  assignment?: Assignment;
  onOpenStudentsModal?: () => void;
}

export const RaporSummaryTable: React.FC<RaporSummaryTableProps> = ({
  students,
  learningObjectives,
  kktp,
  assignment,
  onOpenStudentsModal,
}) => {
  const [search, setSearch] = useState('');
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  const filtered = students.filter(
    (st) =>
      st.full_name.toLowerCase().includes(search.toLowerCase()) ||
      st.nis.includes(search) ||
      st.nisn.includes(search)
  );

  const handleCopy = (text: string, id: number) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleExportExcel = () => {
    try {
      setIsExporting(true);
      const wb = XLSX.utils.book_new();

      const className = assignment?.class_name || 'Kelas';
      const subjectName = assignment?.subject_name || 'Mata Pelajaran';
      const teacherName = assignment?.teacher_name || '-';
      const academicYear = assignment?.academic_year || '-';
      const semester = assignment?.semester || '-';

      // Header block
      const headerRows: (string | number)[][] = [
        ['REKAP NILAI RAPOR KURIKULUM MERDEKA'],
        ['SMA KRISTEN IMMANUEL PONTIANAK'],
        [],
        ['Mata Pelajaran', subjectName],
        ['Kelas', `Kelas ${className}`],
        ['Guru Mapel', teacherName],
        ['Tahun Pelajaran / Semester', `${academicYear} - ${semester}`],
        ['Kriteria Ketuntasan Minimal (KKM)', kktp],
        ['Waktu Ekspor', new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })],
        [],
      ];

      // Table Column Headers
      const tableHeaders = [
        'No',
        'NIS',
        'NISN',
        'Nama Lengkap Siswa',
        'L/P',
        ...learningObjectives.map((lo) => `${lo.code} (${lo.short_name})`),
        'Nilai Akhir Rapor',
        'Predikat',
        'Status Ketuntasan',
        'Deskripsi Capaian Kompetensi (e-Rapor KM)',
      ];

      // Data Rows
      const dataRows = students.map((st) => {
        const tpScores = learningObjectives.map((lo) => {
          const sc = st.tp_scores[lo.id]?.tp_final_score;
          return sc !== null && sc !== undefined ? sc : '';
        });

        const isPassed = st.rapor_score !== null && st.rapor_score >= kktp;
        const status = st.rapor_score !== null ? (isPassed ? 'TUNTAS' : 'BELUM TUNTAS') : 'BELUM LENGKAP';

        return [
          st.roll_number,
          st.nis,
          st.nisn,
          st.full_name,
          st.gender || '-',
          ...tpScores,
          st.rapor_score !== null ? st.rapor_score : '',
          st.rapor_predicate || '',
          status,
          st.narrative || '',
        ];
      });

      // Class Statistics Summary
      const validScores = students
        .map((s) => s.rapor_score)
        .filter((s): s is number => s !== null && s !== undefined);
      const avgClass = validScores.length > 0 
        ? Number((validScores.reduce((a, b) => a + b, 0) / validScores.length).toFixed(1))
        : 0;
      const highestScore = validScores.length > 0 ? Math.max(...validScores) : 0;
      const lowestScore = validScores.length > 0 ? Math.min(...validScores) : 0;
      const passedCount = validScores.filter((s) => s >= kktp).length;

      const statRows: (string | number)[][] = [
        [],
        ['--- RINGKASAN CAPAIAN KELAS ---'],
        ['Jumlah Siswa', students.length],
        ['Rata-Rata Kelas', avgClass],
        ['Nilai Tertinggi', highestScore],
        ['Nilai Terendah', lowestScore],
        ['Siswa Tuntas KKM', `${passedCount} dari ${validScores.length} siswa (${validScores.length > 0 ? Math.round((passedCount / validScores.length) * 100) : 0}%)`],
        ['Siswa Perlu Bimbingan', `${validScores.length - passedCount} siswa`],
      ];

      const fullSheetData = [...headerRows, tableHeaders, ...dataRows, ...statRows];
      const ws = XLSX.utils.aoa_to_sheet(fullSheetData);

      // Set clean column widths
      ws['!cols'] = [
        { wch: 6 },   // No
        { wch: 12 },  // NIS
        { wch: 16 },  // NISN
        { wch: 32 },  // Nama
        { wch: 6 },   // L/P
        ...learningObjectives.map(() => ({ wch: 14 })), // TP cols
        { wch: 14 },  // Nilai Akhir
        { wch: 10 },  // Predikat
        { wch: 18 },  // Status
        { wch: 70 },  // Deskripsi Capaian
      ];

      const safeSheetName = `e-Rapor ${assignment?.subject_code || 'Nilai'}`.slice(0, 31);
      XLSX.utils.book_append_sheet(wb, ws, safeSheetName);

      const fileName = `e_Rapor_${className.replace(/\s+/g, '_')}_${(assignment?.subject_code || 'Mapel').replace(/\s+/g, '_')}.xlsx`;
      XLSX.writeFile(wb, fileName);
    } catch (err) {
      console.error('Gagal mengekspor file excel:', err);
    } finally {
      setTimeout(() => setIsExporting(false), 800);
    }
  };

  const getPredicateBadgeColor = (pred: string | null) => {
    switch (pred) {
      case 'A':
        return 'bg-emerald-50 text-emerald-800 border-emerald-300';
      case 'B':
        return 'bg-slate-100 text-slate-800 border-slate-300';
      case 'C':
        return 'bg-amber-50 text-amber-800 border-amber-300';
      case 'D':
        return 'bg-rose-50 text-rose-800 border-rose-300';
      default:
        return 'bg-slate-50 text-slate-500 border-slate-200';
    }
  };

  return (
    <div className="space-y-3">
      {/* Top Banner & Search */}
      <div className="bg-white p-3 rounded-lg border border-slate-200 flex flex-wrap items-center justify-between gap-3 shadow-xs">
        <div className="relative flex-1 max-w-xs">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari siswa atau NISN..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-md text-xs text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-hidden focus:border-blue-500"
          />
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleExportExcel}
            disabled={isExporting}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white rounded-md text-xs font-medium transition-colors shadow-xs cursor-pointer disabled:opacity-75"
          >
            {isExporting ? (
              <>
                <FileSpreadsheet className="w-3.5 h-3.5 animate-bounce" />
                <span>Membuat Excel...</span>
              </>
            ) : (
              <>
                <Download className="w-3.5 h-3.5" />
                <span>Ekspor e-Rapor (.xlsx)</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Rapor Matrix Table */}
      <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto max-h-[calc(100vh-250px)]">
          <table className="w-full border-collapse text-left text-xs">
            <thead className="bg-slate-50 sticky top-0 z-20 border-b border-slate-200 text-slate-700">
              <tr className="font-semibold">
                <th className="px-3 py-2.5 w-12 text-center sticky left-0 bg-slate-50 z-30 border-r border-slate-200">
                  No
                </th>
                <th className="px-3 py-2.5 min-w-[200px] sticky left-12 bg-slate-50 z-30 border-r border-slate-200">
                  <div className="flex items-center justify-between gap-1">
                    <div>Nama Lengkap Siswa</div>
                    {onOpenStudentsModal && (
                      <button
                        type="button"
                        onClick={onOpenStudentsModal}
                        className="text-[10px] px-1.5 py-0.5 bg-indigo-100 hover:bg-indigo-200 text-indigo-800 rounded font-bold cursor-pointer transition-colors"
                        title="Tambah atau keluarkan siswa dari kelas ini"
                      >
                        + / - Siswa
                      </button>
                    )}
                  </div>
                </th>
                {learningObjectives.map((lo) => (
                  <th
                    key={lo.id}
                    className="px-2 py-2 text-center border-r border-slate-200 w-20 bg-slate-50"
                    title={lo.description}
                  >
                    <div>{lo.code}</div>
                    <div className="text-[10px] font-normal text-slate-500 truncate max-w-[80px]">
                      {lo.short_name}
                    </div>
                  </th>
                ))}
                <th className="px-2 py-2 text-center bg-slate-100 border-r border-slate-200 w-20 text-slate-900 font-bold">
                  Nilai Rapor
                </th>
                <th className="px-2 py-2 text-center bg-slate-50 border-r border-slate-200 w-16 font-semibold">
                  Predikat
                </th>
                <th className="px-3 py-2 bg-slate-50 text-slate-800 font-semibold min-w-[320px]">
                  Deskripsi Capaian Kompetensi (e-Rapor KM)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filtered.map((st) => (
                <tr key={st.student_id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-3 py-2 text-center font-mono text-slate-400 sticky left-0 bg-white border-r border-slate-200">
                    {st.roll_number}
                  </td>
                  <td className="px-3 py-2 sticky left-12 bg-white border-r border-slate-200">
                    <div className="font-medium text-slate-900 truncate max-w-[200px]">
                      {st.full_name}
                    </div>
                    <div className="text-[10px] text-slate-400 font-mono">
                      NIS: {st.nis}
                    </div>
                  </td>

                  {/* TP 1 to 5 values */}
                  {learningObjectives.map((lo) => {
                    const score = st.tp_scores[lo.id]?.tp_final_score;
                    return (
                      <td
                        key={lo.id}
                        className={`px-2 py-2 text-center font-mono font-medium border-r border-slate-200 ${
                          score !== null && score !== undefined && score < kktp
                            ? 'text-rose-700 bg-rose-50/40'
                            : 'text-slate-800'
                        }`}
                      >
                        {score !== null && score !== undefined ? score : '-'}
                      </td>
                    );
                  })}

                  {/* Nilai Rapor */}
                  <td className={`px-2 py-2 text-center font-mono font-bold text-xs border-r border-slate-200 bg-slate-50 ${
                    st.rapor_score !== null && st.rapor_score >= kktp
                      ? 'text-slate-900'
                      : 'text-rose-700'
                  }`}>
                    {st.rapor_score !== null ? st.rapor_score : '-'}
                  </td>

                  {/* Predikat */}
                  <td className="px-2 py-2 text-center border-r border-slate-200">
                    <span className={`inline-block px-1.5 py-0.2 text-[11px] font-semibold rounded border ${getPredicateBadgeColor(st.rapor_predicate)}`}>
                      {st.rapor_predicate || '-'}
                    </span>
                  </td>

                  {/* Narasi Deskripsi Otomatis */}
                  <td className="px-3 py-2 text-slate-600 text-xs leading-relaxed">
                    {st.narrative ? (
                      <div className="flex items-start justify-between gap-2">
                        <p className="line-clamp-2 hover:line-clamp-none transition-all">
                          {st.narrative}
                        </p>
                        <button
                          type="button"
                          onClick={() => handleCopy(st.narrative!, st.student_id)}
                          className="shrink-0 p-1 text-slate-400 hover:text-slate-800 hover:bg-slate-100 rounded transition-colors cursor-pointer"
                          title="Salin narasi"
                        >
                          {copiedId === st.student_id ? (
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                    ) : (
                      <span className="text-slate-400 italic">Nilai belum lengkap</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
