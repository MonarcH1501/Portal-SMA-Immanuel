import type { UhScoreItem } from '../types/gradebook';

/**
 * Kurikulum Merdeka Grading Engine for Portal SKI
 * Matches backend/app/Services/GradingEngine.php 100%
 */

export interface EffectiveUhResult {
  effective: number | null;
  is_remedial: boolean;
}

export interface ComputedTpScores {
  avg_uh: number | null;
  avg_assignment: number | null;
  tp_daily_score: number | null;
  block_score: number | null;
  tp_final_score: number | null;
  predicate: string | null;
}

/**
 * Compute effective remedial score with KKTP capping
 */
export function calculateEffectiveUh(
  orig: number | null,
  rem1: number | null,
  rem2: number | null,
  kktp: number
): EffectiveUhResult {
  if (orig === null || orig === undefined || isNaN(orig)) {
    return { effective: null, is_remedial: false };
  }

  const effRem1 = rem1 !== null && rem1 !== undefined && !isNaN(rem1)
    ? (rem1 >= kktp ? kktp : rem1)
    : null;

  const effRem2 = rem2 !== null && rem2 !== undefined && !isNaN(rem2)
    ? (rem2 >= kktp ? kktp : rem2)
    : null;

  let bestRem: number | null = null;
  if (effRem1 !== null && effRem2 !== null) {
    bestRem = Math.max(effRem1, effRem2);
  } else if (effRem1 !== null) {
    bestRem = effRem1;
  } else if (effRem2 !== null) {
    bestRem = effRem2;
  }

  let finalScore = orig;
  let usedRemedial = false;

  if (bestRem !== null && bestRem > orig) {
    finalScore = bestRem;
    usedRemedial = true;
  }

  return {
    effective: Number(finalScore.toFixed(1)),
    is_remedial: usedRemedial,
  };
}

/**
 * Calculate Kurikulum Merdeka predicate (A, B, C, D) based on interval
 */
export function getPredicate(score: number, kktp: number): string {
  const interval = (100 - kktp) / 3.0;
  const boundaryB = kktp + interval;
  const boundaryA = kktp + 2.0 * interval;

  if (score >= boundaryA) {
    return 'A';
  } else if (score >= boundaryB) {
    return 'B';
  } else if (score >= kktp) {
    return 'C';
  }
  return 'D';
}

/**
 * Compute entire TP assessment record (avg_uh, avg_assignment, tp_daily_score, tp_final_score, predicate)
 */
export function computeTpRecord(
  uhData: Record<string, UhScoreItem | undefined>,
  assignmentData: (number | null)[],
  blockScore: number | null,
  kktp: number,
  weightUh: number = 0.70,
  weightAssignment: number = 0.30,
  weightTpDaily: number = 0.80,
  weightBlock: number = 0.20
): ComputedTpScores {
  // 1. Calculate each UH item (A, B, C...)
  const effectiveUhs: number[] = [];
  const keys = Object.keys(uhData).sort();

  for (const key of keys) {
    const item = uhData[key];
    if (item && item.orig !== null && item.orig !== undefined && item.orig !== ('' as any)) {
      const orig = Math.max(0, Math.min(100, Number(item.orig)));
      const rem1 = item.rem1 !== null && item.rem1 !== undefined && item.rem1 !== ('' as any)
        ? Math.max(0, Math.min(100, Number(item.rem1)))
        : null;
      const rem2 = item.rem2 !== null && item.rem2 !== undefined && item.rem2 !== ('' as any)
        ? Math.max(0, Math.min(100, Number(item.rem2)))
        : null;

      const calc = calculateEffectiveUh(orig, rem1, rem2, kktp);
      if (calc.effective !== null) {
        effectiveUhs.push(calc.effective);
      }
    }
  }

  const avgUh = effectiveUhs.length > 0
    ? Number((effectiveUhs.reduce((acc, v) => acc + v, 0) / effectiveUhs.length).toFixed(1))
    : null;

  // 2. Calculate Assignments
  const validAssignments: number[] = [];
  for (const score of assignmentData) {
    if (score !== null && score !== undefined && score !== ('' as any)) {
      validAssignments.push(Math.max(0, Math.min(100, Number(score))));
    }
  }

  const avgAssignment = validAssignments.length > 0
    ? Number((validAssignments.reduce((acc, v) => acc + v, 0) / validAssignments.length).toFixed(1))
    : null;

  // 3. Daily TP (70% UH + 30% Assignment)
  let tpDaily: number | null = null;
  if (avgUh !== null && avgAssignment !== null) {
    tpDaily = Number(((avgUh * weightUh) + (avgAssignment * weightAssignment)).toFixed(1));
  } else if (avgUh !== null) {
    tpDaily = avgUh;
  } else if (avgAssignment !== null) {
    tpDaily = avgAssignment;
  }

  // 4. Final TP (80% Daily + 20% Block)
  const clampedBlock = blockScore !== null && blockScore !== undefined && blockScore !== ('' as any)
    ? Math.max(0, Math.min(100, Number(blockScore)))
    : null;

  let tpFinal: number | null = null;
  if (tpDaily !== null && clampedBlock !== null) {
    tpFinal = Math.round((tpDaily * weightTpDaily) + (clampedBlock * weightBlock));
  } else if (tpDaily !== null) {
    tpFinal = Math.round(tpDaily);
  } else if (clampedBlock !== null) {
    tpFinal = Math.round(clampedBlock);
  }

  // 5. Predicate
  const predicate = tpFinal !== null ? getPredicate(tpFinal, kktp) : null;

  return {
    avg_uh: avgUh,
    avg_assignment: avgAssignment,
    tp_daily_score: tpDaily,
    block_score: clampedBlock,
    tp_final_score: tpFinal,
    predicate,
  };
}
