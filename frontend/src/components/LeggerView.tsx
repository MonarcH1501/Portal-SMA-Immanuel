import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import * as XLSX from 'xlsx';
import type { LeggerData } from '../types/gradebook';
import { Search, Trophy, UserCheck, Download, FileSpreadsheet, FileText, Calendar, GraduationCap } from 'lucide-react';

interface LeggerViewProps {
  leggerData: LeggerData;
  classes?: Array<{ id: number; name: string; academic_year?: string }>;
  selectedClassId?: number;
  onSelectClass?: (classId: number) => void;
}

export const LeggerView: React.FC<LeggerViewProps> = ({
  leggerData,
  classes,
  selectedClassId,
  onSelectClass,
}) => {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [isExporting, setIsExporting] = useState(false);

  const currentAcademicYear = leggerData.class.academic_year || '2026/2027';
  const [selectedYear, setSelectedYear] = useState<string>(currentAcademicYear);

  useEffect(() => {
    if (leggerData.class.academic_year) {
      setSelectedYear(leggerData.class.academic_year);
    }
  }, [leggerData.class.academic_year]);

  const availableYears = useMemo(() => {
    if (!classes) return [{ code: currentAcademicYear, is_active: true }];
    const map = new Map<string, { code: string; is_active: boolean }>();
    classes.forEach((c) => {
      const yr = c.academic_year || '2026/2027';
      if (!map.has(yr)) {
        map.set(yr, {
          code: yr,
          is_active: yr === '2026/2027',
        });
      }
    });
    if (!map.has('2026/2027')) {
      map.set('2026/2027', { code: '2026/2027', is_active: true });
    }
    return Array.from(map.values()).sort((a, b) => b.code.localeCompare(a.code));
  }, [classes, currentAcademicYear]);

  const classesInSelectedYear = useMemo(() => {
    if (!classes) return [];
    return classes.filter((c) => (c.academic_year || '2026/2027') === selectedYear);
  }, [classes, selectedYear]);

  const handleYearChange = (newYear: string) => {
    setSelectedYear(newYear);
    if (classes && onSelectClass) {
      const filtered = classes.filter((c) => (c.academic_year || '2026/2027') === newYear);
      if (filtered.length > 0) {
        const sameClass = filtered.find((c) => c.name === leggerData.class.name);
        const target = sameClass || filtered[0];
        onSelectClass(target.id);
      }
    }
  };

  const filteredStudents = leggerData.students.filter(
    (st) =>
      st.full_name.toLowerCase().includes(search.toLowerCase()) ||
      st.nis.includes(search) ||
      st.nisn.includes(search)
  );

  const handleExportLegger = () => {
    try {
      setIsExporting(true);
      const wb = XLSX.utils.book_new();

      const className = leggerData.class.name || '-';
      const classUnit = leggerData.class.unit || '-';
      const homeroomTeacher = leggerData.class.homeroom_teacher_name || '-';
      const academicYear = leggerData.class.academic_year || '-';
      const semester = leggerData.class.semester || '-';

      // Header block
      const headerRows: (string | number)[][] = [
        ['BUKU LEGER NILAI RAPOR SISWA KURIKULUM MERDEKA'],
        ['SMA KRISTEN IMMANUEL PONTIANAK'],
        [],
        ['Kelas', `Kelas ${className} (${classUnit})`],
        ['Wali Kelas', homeroomTeacher],
        ['Tahun Pelajaran / Semester', `${academicYear} (${semester})`],
        ['Jumlah Siswa', leggerData.students.length],
        ['Jumlah Mata Pelajaran', leggerData.subjects.length],
        ['Waktu Ekspor', new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })],
        [],
      ];

      // Table Column Headers
      const tableHeaders = [
        'No',
        'NIS',
        'NISN',
        'Nama Lengkap Siswa',
        ...leggerData.subjects.map((sub) => `${sub.subject_code} (KKM ${sub.kktp})`),
        'Rata-Rata Rapor',
        'Peringkat Kelas',
      ];

      // Student Data Rows
      const dataRows = leggerData.students.map((st) => {
        const subjectCols = leggerData.subjects.map((sub) => {
          const sc = st.subject_scores[sub.subject_code];
          return sc?.score !== null && sc?.score !== undefined ? sc.score : '';
        });

        return [
          st.roll_number,
          st.nis,
          st.nisn,
          st.full_name,
          ...subjectCols,
          st.overall_average !== null ? st.overall_average : '',
          st.rank !== null ? `#${st.rank}` : '',
        ];
      });

      // Subject Averages (Rata-rata Kelas per Mapel)
      const avgPerSubject = leggerData.subjects.map((sub) => {
        const validScores = leggerData.students
          .map((st) => st.subject_scores[sub.subject_code]?.score)
          .filter((s): s is number => s !== null && s !== undefined);
        return validScores.length > 0
          ? Number((validScores.reduce((a, b) => a + b, 0) / validScores.length).toFixed(1))
          : '';
      });

      const validOverallAvgs = leggerData.students
        .map((st) => st.overall_average)
        .filter((s): s is number => s !== null && s !== undefined);
      const totalClassAvg = validOverallAvgs.length > 0
        ? Number((validOverallAvgs.reduce((a, b) => a + b, 0) / validOverallAvgs.length).toFixed(1))
        : '';

      const summaryRow: (string | number)[] = [
        '',
        '',
        '',
        'RATA-RATA KELAS',
        ...avgPerSubject,
        totalClassAvg,
        '',
      ];

      // Teacher Information Table
      const subjectTeacherRows: (string | number)[][] = [
        [],
        ['--- DAFTAR GURU MATA PELAJARAN ---'],
        ['Kode Mapel', 'Nama Mata Pelajaran', 'KKM', 'Guru Mapel'],
        ...leggerData.subjects.map((sub) => [
          sub.subject_code,
          sub.subject_name,
          sub.kktp,
          sub.teacher_name,
        ]),
      ];

      const fullSheetData = [
        ...headerRows,
        tableHeaders,
        ...dataRows,
        summaryRow,
        ...subjectTeacherRows,
      ];

      const ws = XLSX.utils.aoa_to_sheet(fullSheetData);

      // Set Column Widths
      ws['!cols'] = [
        { wch: 6 },   // No
        { wch: 12 },  // NIS
        { wch: 16 },  // NISN
        { wch: 32 },  // Nama
        ...leggerData.subjects.map(() => ({ wch: 16 })), // Subject cols
        { wch: 16 },  // Rata-rata
        { wch: 14 },  // Peringkat
      ];

      const safeSheetName = `Leger ${className}`.slice(0, 31);
      XLSX.utils.book_append_sheet(wb, ws, safeSheetName);

      const fileName = `Buku_Leger_Kelas_${className.replace(/\s+/g, '_')}_${semester.replace(/\s+/g, '_')}.xlsx`;
      XLSX.writeFile(wb, fileName);
    } catch (err) {
      console.error('Gagal mengekspor file leger:', err);
    } finally {
      setTimeout(() => setIsExporting(false), 800);
    }
  };

  return (
    <div className="space-y-4">
      {/* Header Info Leger */}
      <div className="bg-white border border-slate-200 rounded-lg p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
            <span>Buku Leger Rapor Kelas</span>
            <span>/</span>
            <span>T.A. {leggerData.class.academic_year} ({leggerData.class.semester})</span>
          </div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight mt-1">
            Kelas {leggerData.class.name} • {leggerData.class.unit}
          </h2>
          <p className="text-xs text-slate-600 mt-1 flex items-center gap-1.5">
            <UserCheck className="w-3.5 h-3.5 text-slate-500" />
            <span>
              Wali Kelas: <strong className="text-slate-800">{leggerData.class.homeroom_teacher_name}</strong>
            </span>
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="bg-slate-50 border border-slate-200 rounded-md px-3.5 py-2 text-center">
            <div className="text-[10px] text-slate-500 font-medium">Total Siswa</div>
            <div className="text-lg font-bold text-slate-900">{leggerData.students.length}</div>
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-md px-3.5 py-2 text-center">
            <div className="text-[10px] text-slate-500 font-medium">Mata Pelajaran</div>
            <div className="text-lg font-bold text-slate-900">{leggerData.subjects.length}</div>
          </div>
        </div>
      </div>

      {/* Toolbar */}
      <div className="bg-white p-3 rounded-lg border border-slate-200 flex flex-wrap items-center justify-between gap-3 shadow-xs">
        <div className="flex items-center gap-3 flex-1 max-w-lg">
          <div className="relative flex-1">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Cari siswa dalam leger..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-md text-xs text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-hidden focus:border-blue-500"
            />
          </div>

          {classes && onSelectClass && (
            <div className="flex items-center gap-2 shrink-0">
              {/* 1. Dropdown Tahun Ajaran */}
              <div className="flex items-center gap-1">
                <span className="text-xs text-slate-500 font-medium flex items-center gap-1">
                  <Calendar className="w-3 h-3 text-slate-400" />
                  <span>T.A.:</span>
                </span>
                <select
                  value={selectedYear}
                  onChange={(e) => handleYearChange(e.target.value)}
                  className="px-2 py-1.5 bg-slate-50 border border-slate-200 rounded-md text-xs font-semibold text-slate-800 cursor-pointer focus:outline-hidden focus:border-blue-500"
                >
                  {availableYears.map((yr) => (
                    <option key={yr.code} value={yr.code}>
                      {yr.code} {yr.code === '2026/2027' ? '(Aktif)' : '(Arsip)'}
                    </option>
                  ))}
                </select>
              </div>

              {/* 2. Dropdown Kelas */}
              <div className="flex items-center gap-1">
                <span className="text-xs text-slate-500 font-medium flex items-center gap-1">
                  <GraduationCap className="w-3 h-3 text-slate-400" />
                  <span>Kelas:</span>
                </span>
                <select
                  value={selectedClassId || leggerData.class.id}
                  onChange={(e) => onSelectClass(Number(e.target.value))}
                  className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-md text-xs font-bold text-slate-800 cursor-pointer focus:outline-hidden focus:border-blue-500 min-w-[130px]"
                >
                  {classesInSelectedYear.map((cls) => (
                    <option key={cls.id} value={cls.id}>
                      Kelas {cls.name} {cls.name === 'X E' && cls.academic_year === '2026/2027' ? '(Agitha dkk)' : (cls.name === 'Sample Class' || cls.name === 'X E') && cls.academic_year === '2025/2026' ? '(Adelia dkk - Arsip Asli)' : cls.name === 'XI I' ? '(Adelia dkk)' : ''}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => navigate(`/rapor-mini/${selectedClassId || leggerData.class.id}`)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 rounded-md text-xs font-semibold transition-colors cursor-pointer"
            title="Buka Rapor Mini"
          >
            <FileText className="w-3.5 h-3.5 text-emerald-600" />
            <span>Buka Rapor Mini</span>
          </button>

          <button
            type="button"
            onClick={handleExportLegger}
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
                <span>Unduh Leger (.xlsx)</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Legger Matrix Table */}
      <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto max-h-[calc(100vh-300px)]">
          <table className="w-full border-collapse text-left text-xs">
            <thead className="bg-slate-50 sticky top-0 z-20 border-b border-slate-200 text-slate-700">
              <tr className="font-semibold">
                <th className="px-3 py-2.5 w-12 text-center sticky left-0 bg-slate-50 z-30 border-r border-slate-200">
                  No
                </th>
                <th className="px-3 py-2.5 min-w-[200px] sticky left-12 bg-slate-50 z-30 border-r border-slate-200">
                  Nama Siswa
                </th>
                {leggerData.subjects.map((sub) => (
                  <th
                    key={sub.subject_code}
                    className="px-2 py-2 text-center border-r border-slate-200 w-24 bg-slate-50"
                  >
                    <div className="font-semibold text-slate-900">{sub.subject_code}</div>
                    <div className="text-[10px] font-normal text-slate-500 truncate max-w-[90px]" title={sub.teacher_name || ''}>
                      {sub.teacher_name ? sub.teacher_name.split(',')[0] : '-'}
                    </div>
                    <div className="text-[10px] font-mono text-slate-400">
                      KKM: {sub.kktp}
                    </div>
                  </th>
                ))}
                <th className="px-2 py-2 text-center bg-slate-100 border-r border-slate-200 w-20 text-slate-900 font-bold">
                  Rata-Rata
                </th>
                <th className="px-2 py-2 text-center bg-slate-50 w-20 font-semibold">
                  Peringkat
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filteredStudents.map((st) => (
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

                  {/* Multi-subject scores */}
                  {leggerData.subjects.map((sub) => {
                    const sc = st.subject_scores[sub.subject_code];
                    const val = sc?.score;
                    const passed = sc?.is_passed;

                    return (
                      <td
                        key={sub.subject_code}
                        className={`px-2 py-2 text-center font-mono border-r border-slate-200 ${
                          val !== null && val !== undefined
                            ? passed
                              ? 'text-slate-800'
                              : 'text-rose-700 bg-rose-50/40 font-semibold'
                            : 'text-slate-300'
                        }`}
                      >
                        {val !== null && val !== undefined ? (
                          <div>
                            <span>{val}</span>
                            <span className="ml-1 text-[10px] text-slate-400">
                              ({sc.predicate})
                            </span>
                          </div>
                        ) : (
                          '-'
                        )}
                      </td>
                    );
                  })}

                  {/* Overall Average */}
                  <td className="px-2 py-2 text-center font-mono font-bold text-xs border-r border-slate-200 bg-slate-50 text-slate-900">
                    {st.overall_average !== null ? st.overall_average : '-'}
                  </td>

                  {/* Ranking */}
                  <td className="px-2 py-2 text-center">
                    {st.rank ? (
                      <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-[11px] font-semibold ${
                        st.rank <= 3
                          ? 'bg-amber-100 text-amber-900 border border-amber-300'
                          : 'text-slate-600'
                      }`}>
                        {st.rank <= 3 && <Trophy className="w-3 h-3 mr-1 text-amber-600" />}
                        <span>#{st.rank}</span>
                      </span>
                    ) : (
                      '-'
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
