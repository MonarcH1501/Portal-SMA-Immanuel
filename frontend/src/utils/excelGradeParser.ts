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

function cleanNumber(val: any): number | null {
  if (val === undefined || val === null) return null;
  const str = String(val).replace(/\u00A0/g, ' ').trim();
  if (str === '' || str === '-' || str === '–' || str === '—') return null;
  const n = Number(str);
  return isNaN(n) ? null : n;
}

function computePredicate(score: number | null, kktp: number = 70): string | null {
  if (score === null) return null;
  if (score >= 90) return 'A';
  if (score >= 80) return 'B';
  if (score >= kktp) return 'C';
  return 'D';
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
  let kktp: number = 70;

  // 1. Read sheet UTAMA if available
  const wsUtama = wb.Sheets['UTAMA'];
  if (wsUtama) {
    const dataUtama: any[][] = XLSX.utils.sheet_to_json(wsUtama, { header: 1 });
    if (dataUtama[1] && dataUtama[1][2]) rawClass = String(dataUtama[1][2]).trim();
    if (dataUtama[4] && dataUtama[4][2]) rawSubject = String(dataUtama[4][2]).trim();
    if (dataUtama[5] && dataUtama[5][2]) rawTeacher = String(dataUtama[5][2]).trim();
    if (dataUtama[12] && dataUtama[12][2]) {
      const k = cleanNumber(dataUtama[12][2]);
      if (k !== null && k >= 50 && k <= 100) kktp = k;
    }
  }

  // 2. Identify target grade sheet (prioritize 'Teori' over other sheets)
  const sheetNamesLower = wb.SheetNames.map((s) => s.toLowerCase());
  let targetSheetName = wb.SheetNames[sheetNamesLower.indexOf('teori')];
  if (!targetSheetName) {
    targetSheetName = wb.SheetNames[sheetNamesLower.indexOf('nilai')];
  }
  if (!targetSheetName) {
    targetSheetName = wb.SheetNames[sheetNamesLower.indexOf('sheet1')];
  }
  if (!targetSheetName) {
    targetSheetName = wb.SheetNames.find((s) => ['blok'].includes(s.toLowerCase())) || wb.SheetNames[0];
  }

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

  // Potential Learning Objectives (TPs) columns
  const rawTpCols: { code: string; colIdx: number; desc: string; order: number }[] = [];

  for (let c = 4; c < Math.min(finalScoreCol, 15); c++) {
    const tpLabel = String(tpHeaderRow[c] || `TP ${c - 3}`).trim();
    if (tpLabel && tpLabel.toUpperCase().startsWith('TP')) {
      const code = tpLabel.replace(/\s+/g, '-').toUpperCase();
      const descCell = tpHeaderRow[26 + (c - 4)];
      let tpDesc = descCell !== undefined && descCell !== null ? String(descCell).trim() : '';
      if (tpDesc === '0' || tpDesc === '-' || tpDesc.length < 3) {
        tpDesc = '';
      }
      rawTpCols.push({
        code,
        colIdx: c,
        desc: tpDesc,
        order: c - 3,
      });
    }
  }

  // Parse student records
  const tempStudents: {
    nis: string;
    name: string;
    final_score: number | null;
    final_predicate?: string | null;
    narrative?: string | null;
    raw_tp_scores: Record<string, number | null>;
  }[] = [];

  const startRow = headerRowIdx + 2;

  for (let r = startRow; r < rows.length; r++) {
    const row = rows[r];
    if (!row || row.length === 0) continue;

    const nis = row[nisCol] ? String(row[nisCol]).trim() : '';
    const name = row[nameCol] ? String(row[nameCol]).trim() : '';
    if (!nis || !name || nis === '-' || name === '-') continue;

    const finalScore = cleanNumber(row[finalScoreCol]);
    const narrativeRaw = row[narrativeCol] ? String(row[narrativeCol]).trim() : null;
    const narrative = narrativeRaw && !narrativeRaw.startsWith('#') ? narrativeRaw : null;

    const predicateRaw = row[predicateCol] ? String(row[predicateCol]).trim().toUpperCase() : null;
    let predicate = predicateRaw && predicateRaw.length <= 2 ? predicateRaw : null;

    const raw_tp_scores: Record<string, number | null> = {};
    rawTpCols.forEach(({ code, colIdx }) => {
      raw_tp_scores[code] = cleanNumber(row[colIdx]);
    });

    tempStudents.push({
      nis,
      name,
      final_score: finalScore,
      final_predicate: predicate,
      narrative,
      raw_tp_scores,
    });
  }

  // Determine active TPs (must have a meaningful description or at least one non-null score)
  const activeTpCodes = new Set<string>();
  rawTpCols.forEach(({ code, desc }) => {
    if (desc) {
      activeTpCodes.add(code);
    } else {
      const hasScores = tempStudents.some((st) => st.raw_tp_scores[code] !== null);
      if (hasScores) {
        activeTpCodes.add(code);
      }
    }
  });

  // Build finalized learning_objectives
  const learning_objectives: ParsedLearningObjective[] = rawTpCols
    .filter(({ code }) => activeTpCodes.has(code))
    .map(({ code, desc, order }) => ({
      code,
      short_name: desc ? desc.slice(0, 50) : code,
      description: desc || `Tujuan Pembelajaran ${order}`,
      order_number: order,
    }));

  // Build finalized students with computed fallback for final_score
  const students: ParsedStudentGrade[] = tempStudents.map((st) => {
    const tp_scores: Record<string, number | null> = {};
    const validTpVals: number[] = [];

    activeTpCodes.forEach((code) => {
      const sc = st.raw_tp_scores[code] ?? null;
      tp_scores[code] = sc;
      if (sc !== null) {
        validTpVals.push(sc);
      }
    });

    let finalScore = st.final_score;
    if (finalScore === null && validTpVals.length > 0) {
      finalScore = Math.round(validTpVals.reduce((a, b) => a + b, 0) / validTpVals.length);
    }

    const predicate = st.final_predicate || computePredicate(finalScore, kktp);

    return {
      nis: st.nis,
      name: st.name,
      final_score: finalScore,
      final_predicate: predicate,
      narrative: st.narrative,
      tp_scores,
    };
  });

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
