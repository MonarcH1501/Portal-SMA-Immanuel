import * as XLSX from 'xlsx';

export interface ParsedStudentGrade {
  nis: string;
  name: string;
  final_score: number | null;
  final_predicate?: string | null;
  narrative?: string | null;
  tp_scores: Record<string, number | null>;
}

export interface ParsedLearningObjective {
  code: string;
  short_name?: string;
  description?: string;
  order_number: number;
}

export interface ParsedGradebookFile {
  file_name: string;
  assignment_id?: number;
  class_name?: string;
  subject_name?: string;
  teacher_name?: string;
  kktp?: number;
  learning_objectives: ParsedLearningObjective[];
  students: ParsedStudentGrade[];
}

/**
 * Client-side parser for Portal SKI Excel gradebooks (supports Steven Pratama standard template)
 */
export async function parseExcelGradeFile(file: File): Promise<ParsedGradebookFile> {
  const buffer = await file.arrayBuffer();
  const wb = XLSX.read(buffer, { type: 'array' });

  let rawClass = '';
  let rawSubject = '';
  let rawTeacher = '';
  let kktp: number | undefined;

  // 1. Read sheet UTAMA if available
  const wsUtama = wb.Sheets['UTAMA'];
  if (wsUtama) {
    const dataUtama: any[][] = XLSX.utils.sheet_to_json(wsUtama, { header: 1 });
    if (dataUtama[1] && dataUtama[1][2]) rawClass = String(dataUtama[1][2]).trim();
    if (dataUtama[4] && dataUtama[4][2]) rawSubject = String(dataUtama[4][2]).trim();
    if (dataUtama[5] && dataUtama[5][2]) rawTeacher = String(dataUtama[5][2]).trim();
    if (dataUtama[12] && dataUtama[12][2]) {
      const k = Number(dataUtama[12][2]);
      if (!isNaN(k) && k >= 50 && k <= 100) kktp = k;
    }
  }

  // 2. Identify target grade sheet (Teori, Blok, Nilai, or first sheet)
  const targetSheetName = wb.SheetNames.find((s) => ['Teori', 'Blok', 'Nilai', 'Sheet1'].includes(s)) || wb.SheetNames[0];
  const wsGrade = wb.Sheets[targetSheetName];
  if (!wsGrade) {
    throw new Error(`Sheet nilai tidak ditemukan pada file '${file.name}'.`);
  }

  const rows: any[][] = XLSX.utils.sheet_to_json(wsGrade, { header: 1 });

  // Fallback class and subject from row 5 (index 4) if UTAMA was empty
  if (!rawClass && rows[4] && rows[4][1]) rawClass = String(rows[4][1]).trim();
  if (!rawSubject && rows[4] && rows[4][13]) rawSubject = String(rows[4][13]).trim();

  // Find header row containing 'NIS' or 'NAMA'
  let headerRowIdx = -1;
  for (let i = 0; i < Math.min(15, rows.length); i++) {
    const r = rows[i] || [];
    if (r.some((cell) => String(cell).toUpperCase().includes('NIS') || String(cell).toUpperCase().includes('NAMA'))) {
      headerRowIdx = i;
      break;
    }
  }

  if (headerRowIdx === -1) {
    headerRowIdx = 5; // default row 6 in standard template
  }

  const headerRow = rows[headerRowIdx] || [];
  const tpHeaderRow = rows[headerRowIdx + 1] || [];

  // Identify column indices
  let nisCol = 1;
  let nameCol = 3;
  let finalScoreCol = 14;
  let narrativeCol = 17;
  let predicateCol = 26;

  headerRow.forEach((val, idx) => {
    const str = String(val).toUpperCase().trim();
    if (str === 'NIS') nisCol = idx;
    if (str.includes('NAMA')) nameCol = idx;
    if (str.includes('NILAI AKHIR')) finalScoreCol = idx;
  });

  // Extract Learning Objectives (TPs)
  const learning_objectives: ParsedLearningObjective[] = [];
  const tpColIndices: { code: string; colIdx: number }[] = [];

  for (let c = 4; c < Math.min(finalScoreCol, 15); c++) {
    const tpLabel = String(tpHeaderRow[c] || `TP ${c - 3}`).trim();
    if (tpLabel && tpLabel.toUpperCase().startsWith('TP')) {
      const code = tpLabel.replace(/\s+/g, '-').toUpperCase();
      const descCell = tpHeaderRow[26 + (c - 4)];
      const tpDesc = descCell ? String(descCell).trim() : undefined;
      learning_objectives.push({
        code,
        short_name: tpDesc ? tpDesc.slice(0, 50) : code,
        description: tpDesc || `Tujuan Pembelajaran ${c - 3}`,
        order_number: c - 3,
      });
      tpColIndices.push({ code, colIdx: c });
    }
  }

  // Parse student records
  const students: ParsedStudentGrade[] = [];
  const startRow = headerRowIdx + 2;

  for (let r = startRow; r < rows.length; r++) {
    const row = rows[r];
    if (!row || row.length === 0) continue;

    const nis = row[nisCol] ? String(row[nisCol]).trim() : '';
    const name = row[nameCol] ? String(row[nameCol]).trim() : '';
    if (!nis || !name || nis === '-' || name === '-') continue;

    const finalRaw = row[finalScoreCol];
    const finalScore = finalRaw !== undefined && finalRaw !== null && finalRaw !== '-' && !isNaN(Number(finalRaw))
      ? Number(finalRaw)
      : null;

    const narrative = row[narrativeCol] ? String(row[narrativeCol]).trim() : null;
    const predicateRaw = row[predicateCol] ? String(row[predicateCol]).trim().toUpperCase() : null;
    const predicate = predicateRaw && predicateRaw.length <= 2 ? predicateRaw : null;

    const tp_scores: Record<string, number | null> = {};
    tpColIndices.forEach(({ code, colIdx }) => {
      const v = row[colIdx];
      if (v !== undefined && v !== null && v !== '-' && !isNaN(Number(v))) {
        tp_scores[code] = Number(v);
      } else {
        tp_scores[code] = null;
      }
    });

    students.push({
      nis,
      name,
      final_score: finalScore,
      final_predicate: predicate,
      narrative,
      tp_scores,
    });
  }

  return {
    file_name: file.name,
    class_name: rawClass,
    subject_name: rawSubject,
    teacher_name: rawTeacher,
    kktp,
    learning_objectives,
    students,
  };
}
