<?php

namespace App\Services;

class GradingEngine
{
    /**
     * Compute effective remedial score with KKTP capping
     */
    public static function calculateEffectiveUh(
        ?float $orig,
        ?float $rem1,
        ?float $rem2,
        float $kktp
    ): array {
        if ($orig === null) {
            return ['effective' => null, 'is_remedial' => false];
        }

        $effRem1 = null;
        if ($rem1 !== null) {
            $effRem1 = $rem1 >= $kktp ? $kktp : $rem1;
        }

        $effRem2 = null;
        if ($rem2 !== null) {
            $effRem2 = $rem2 >= $kktp ? $kktp : $rem2;
        }

        $bestRem = null;
        if ($effRem1 !== null && $effRem2 !== null) {
            $bestRem = max($effRem1, $effRem2);
        } elseif ($effRem1 !== null) {
            $bestRem = $effRem1;
        } elseif ($effRem2 !== null) {
            $bestRem = $effRem2;
        }

        $finalScore = $orig;
        $usedRemedial = false;

        if ($bestRem !== null && $bestRem > $orig) {
            $finalScore = $bestRem;
            $usedRemedial = true;
        }

        return [
            'effective' => round($finalScore, 1),
            'is_remedial' => $usedRemedial,
        ];
    }

    /**
     * Calculate interval and predicate
     */
    public static function getPredicate(float $score, float $kktp): string
    {
        $interval = (100 - $kktp) / 3.0;
        $boundaryB = $kktp + $interval;
        $boundaryA = $kktp + (2.0 * $interval);

        if ($score >= $boundaryA) {
            return 'A';
        } elseif ($score >= $boundaryB) {
            return 'B';
        } elseif ($score >= $kktp) {
            return 'C';
        }
        return 'D';
    }

    /**
     * Calculate full TP assessment record
     */
    public static function computeTpRecord(
        array $uhData,
        array $assignmentData,
        ?float $blockScore,
        float $kktp,
        float $weightUh = 0.70,
        float $weightAssignment = 0.30,
        float $weightTpDaily = 0.80,
        float $weightBlock = 0.20
    ): array {
        // 1. Calculate each UH item (A, B, C, D, E...)
        $effectiveUhs = [];
        $keys = array_keys($uhData);
        sort($keys);
        foreach ($keys as $key) {
            $item = $uhData[$key] ?? null;
            if ($item && isset($item['orig']) && $item['orig'] !== null && $item['orig'] !== '') {
                $orig = max(0, min(100, (float)$item['orig']));
                $rem1 = isset($item['rem1']) && $item['rem1'] !== null && $item['rem1'] !== ''
                    ? max(0, min(100, (float)$item['rem1']))
                    : null;
                $rem2 = isset($item['rem2']) && $item['rem2'] !== null && $item['rem2'] !== ''
                    ? max(0, min(100, (float)$item['rem2']))
                    : null;

                $calc = self::calculateEffectiveUh(
                    $orig,
                    $rem1,
                    $rem2,
                    $kktp
                );
                $effectiveUhs[] = $calc['effective'];
            }
        }

        $avgUh = count($effectiveUhs) > 0
            ? round(array_sum($effectiveUhs) / count($effectiveUhs), 1)
            : null;

        // 2. Calculate Assignments
        $validAssignments = [];
        foreach ($assignmentData as $score) {
            if ($score !== null && $score !== '') {
                $validAssignments[] = max(0, min(100, (float)$score));
            }
        }

        $avgAssignment = count($validAssignments) > 0
            ? round(array_sum($validAssignments) / count($validAssignments), 1)
            : null;

        // 3. Daily TP
        $tpDaily = null;
        if ($avgUh !== null && $avgAssignment !== null) {
            $tpDaily = round(($avgUh * $weightUh) + ($avgAssignment * $weightAssignment), 1);
        } elseif ($avgUh !== null) {
            $tpDaily = $avgUh;
        } elseif ($avgAssignment !== null) {
            $tpDaily = $avgAssignment;
        }

        // 4. Final TP
        $clampedBlock = $blockScore !== null ? max(0, min(100, (float)$blockScore)) : null;
        $tpFinal = null;
        if ($tpDaily !== null && $clampedBlock !== null) {
            $tpFinal = round(($tpDaily * $weightTpDaily) + ($clampedBlock * $weightBlock), 0);
        } elseif ($tpDaily !== null) {
            $tpFinal = round($tpDaily, 0);
        } elseif ($clampedBlock !== null) {
            $tpFinal = round($clampedBlock, 0);
        }

        // 5. Predicate
        $predicate = $tpFinal !== null ? self::getPredicate($tpFinal, $kktp) : null;

        return [
            'avg_uh' => $avgUh,
            'avg_assignment' => $avgAssignment,
            'tp_daily_score' => $tpDaily,
            'block_score' => $clampedBlock,
            'tp_final_score' => $tpFinal,
            'predicate' => $predicate,
        ];
    }

    /**
     * Generate narrative description for Kurikulum Merdeka e-Rapor
     */
    public static function generateNarrative(
        string $studentName,
        string $subjectName,
        float $averageFinalScore,
        float $kktp,
        ?string $highestTpDesc,
        ?string $lowestTpDesc
    ): string {
        $cleanStudent = trim($studentName);
        $cleanSubject = trim($subjectName);

        if ($averageFinalScore >= 85) {
            $text = "{$cleanStudent} secara umum sudah menguasai kompetensi {$cleanSubject} dengan sangat baik";
            if ($highestTpDesc) {
                $text .= ", terutama dalam " . lcfirst($highestTpDesc);
            }
            return $text . ".";
        } elseif ($averageFinalScore >= $kktp) {
            $text = "{$cleanStudent} secara umum sudah menguasai kompetensi {$cleanSubject} dengan baik";
            if ($highestTpDesc) {
                $text .= ", terutama dalam " . lcfirst($highestTpDesc);
            }
            if ($lowestTpDesc && $lowestTpDesc !== $highestTpDesc) {
                $text .= ", serta perlu pendampingan lebih lanjut dalam " . lcfirst($lowestTpDesc);
            }
            return $text . ".";
        } else {
            $text = "{$cleanStudent} secara umum perlu meningkatkan penguasaan kompetensi {$cleanSubject}";
            if ($lowestTpDesc) {
                $text .= ", terutama dalam " . lcfirst($lowestTpDesc);
            }
            return $text . ".";
        }
    }
}
