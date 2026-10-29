<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\GradingEngine;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Process;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Cache;

class GradebookController extends Controller
{
    /**
     * List all users / teachers with roles
     */
    public function indexUsers(): JsonResponse
    {
        $users = DB::table('users')
            ->select('id', 'name', 'email', 'role', 'nip', 'class_id')
            ->orderBy('name')
            ->get();

        return response()->json([
            'status' => 'success',
            'data' => $users,
        ]);
    }

    /**
     * List course assignments with optional teacher filter
     */
    public function indexAssignments(Request $request): JsonResponse
    {
        $teacherId = $request->query('teacher_id');
        $userId = $request->header('X-User-Id') ?? $request->query('user_id');

        $query = DB::table('course_assignments')
            ->join('classes', 'course_assignments.class_id', '=', 'classes.id')
            ->join('subjects', 'course_assignments.subject_id', '=', 'subjects.id')
            ->leftJoin('users', 'course_assignments.teacher_id', '=', 'users.id')
            ->join('academic_years', 'course_assignments.academic_year_id', '=', 'academic_years.id')
            ->select(
                'course_assignments.id',
                'course_assignments.academic_year_id',
                'course_assignments.class_id',
                'course_assignments.subject_id',
                'course_assignments.teacher_id',
                'course_assignments.kktp',
                'course_assignments.weight_uh',
                'course_assignments.weight_assignment',
                'course_assignments.weight_tp_daily',
                'course_assignments.weight_block',
                'course_assignments.is_locked',
                'classes.name as class_name',
                'classes.level as class_level',
                'classes.unit as class_unit',
                'classes.homeroom_teacher_id',
                'subjects.name as subject_name',
                'subjects.code as subject_code',
                'users.name as teacher_name',
                'academic_years.code as academic_year',
                'academic_years.semester',
                DB::raw('(SELECT COUNT(*) FROM class_students WHERE class_students.class_id = course_assignments.class_id) as total_students')
            );

        // Role-based scoping if user header/query is present
        $currentUser = null;
        if ($userId) {
            $currentUser = DB::table('users')->where('id', $userId)->first();
        }

        if ($currentUser && !in_array($currentUser->role, ['super_admin', 'admin', 'waka_kurikulum', 'kurikulum', 'kepsek'])) {
            if ($currentUser->role === 'wali_kelas') {
                $homeroomClassIds = DB::table('classes')
                    ->where('homeroom_teacher_id', $currentUser->id)
                    ->pluck('id')
                    ->toArray();

                $query->where(function ($q) use ($currentUser, $homeroomClassIds) {
                    if (!empty($homeroomClassIds)) {
                        $q->whereIn('course_assignments.class_id', $homeroomClassIds)
                          ->orWhere('course_assignments.teacher_id', $currentUser->id);
                    } else {
                        $q->where('course_assignments.teacher_id', $currentUser->id);
                    }
                });
            } else {
                // Regular teacher (guru)
                $query->where('course_assignments.teacher_id', $currentUser->id);
            }
        } elseif ($teacherId) {
            $query->where('course_assignments.teacher_id', $teacherId);
        }

        $assignments = $query->get();

        return response()->json([
            'status' => 'success',
            'data' => $assignments,
        ]);
    }

    /**
     * Get complete gradebook data for a single course assignment
     */
    public function getGradebook(int $assignmentId): JsonResponse
    {
        // 1. Assignment details
        $assignment = DB::table('course_assignments')
            ->join('classes', 'course_assignments.class_id', '=', 'classes.id')
            ->join('subjects', 'course_assignments.subject_id', '=', 'subjects.id')
            ->leftJoin('users', 'course_assignments.teacher_id', '=', 'users.id')
            ->join('academic_years', 'course_assignments.academic_year_id', '=', 'academic_years.id')
            ->where('course_assignments.id', $assignmentId)
            ->select(
                'course_assignments.*',
                'classes.name as class_name',
                'classes.level as class_level',
                'classes.unit as class_unit',
                'classes.homeroom_teacher_id',
                'subjects.name as subject_name',
                'subjects.code as subject_code',
                'users.name as teacher_name',
                'academic_years.code as academic_year',
                'academic_years.semester'
            )
            ->first();

        if (!$assignment) {
            return response()->json(['status' => 'error', 'message' => 'Assignment not found'], 404);
        }

        // Validate access for non-privileged users
        $userId = request()->header('X-User-Id') ?? request()->query('user_id');
        if ($userId) {
            $currentUser = DB::table('users')->where('id', $userId)->first();
            if ($currentUser && !in_array($currentUser->role, ['super_admin', 'admin', 'waka_kurikulum', 'kurikulum', 'kepsek'])) {
                $isHomeroom = ($currentUser->role === 'wali_kelas' && (int)$assignment->homeroom_teacher_id === (int)$currentUser->id);
                $isTeacher = ((int)$assignment->teacher_id === (int)$currentUser->id);
                if (!$isHomeroom && !$isTeacher) {
                    return response()->json([
                        'status' => 'error',
                        'message' => 'Anda tidak memiliki hak akses untuk melihat lembar nilai kelas/mata pelajaran ini.',
                    ], 403);
                }
            }
        }

        // 2. Learning objectives (TP 1 to 10)
        $learningObjectives = DB::table('learning_objectives')
            ->where('course_assignment_id', $assignmentId)
            ->orderBy('order_number')
            ->get();

        // 3. Students enrolled in class
        $students = DB::table('class_students')
            ->join('students', 'class_students.student_id', '=', 'students.id')
            ->where('class_students.class_id', $assignment->class_id)
            ->whereNull('students.deleted_at')
            ->orderBy('students.full_name', 'asc')
            ->select('students.*', 'class_students.roll_number')
            ->get();

        // 4. Existing assessment scores (select explicit columns to reduce memory & egress)
        $scoresRaw = DB::table('assessment_scores')
            ->where('course_assignment_id', $assignmentId)
            ->select(
                'id',
                'student_id',
                'learning_objective_id',
                'uh_scores',
                'assignment_scores',
                'avg_uh',
                'avg_assignment',
                'tp_daily_score',
                'block_score',
                'tp_final_score',
                'predicate'
            )
            ->get();

        $scoresGrouped = [];
        foreach ($scoresRaw as $sc) {
            $uhData = json_decode($sc->uh_scores ?? '{}', true);
            $assignData = json_decode($sc->assignment_scores ?? '[]', true);
            $avgUh = ($sc->avg_uh !== null && $sc->avg_uh !== '') ? (float)$sc->avg_uh : null;
            $avgAssign = ($sc->avg_assignment !== null && $sc->avg_assignment !== '') ? (float)$sc->avg_assignment : null;
            $tpDaily = ($sc->tp_daily_score !== null && $sc->tp_daily_score !== '') ? (float)$sc->tp_daily_score : null;
            $block = ($sc->block_score !== null && $sc->block_score !== '') ? (float)$sc->block_score : null;
            $tpFinal = ($sc->tp_final_score !== null && $sc->tp_final_score !== '') ? (float)$sc->tp_final_score : null;
            $predicate = $sc->predicate;

            // Recalculate if uh_scores has valid assessment data to ensure 100% synchronization
            if (!empty($uhData) && is_array($uhData)) {
                $hasValidUh = false;
                foreach ($uhData as $item) {
                    if (is_array($item) && isset($item['orig']) && $item['orig'] !== null && $item['orig'] !== '') {
                        $hasValidUh = true;
                        break;
                    }
                }
                if ($hasValidUh) {
                    $computed = GradingEngine::computeTpRecord(
                        $uhData,
                        is_array($assignData) ? $assignData : [],
                        $block,
                        (float)$assignment->kktp,
                        (float)$assignment->weight_uh,
                        (float)$assignment->weight_assignment,
                        (float)$assignment->weight_tp_daily,
                        (float)$assignment->weight_block
                    );
                    $avgUh = $computed['avg_uh'];
                    if ($avgAssign === null) $avgAssign = $computed['avg_assignment'];
                    if ($tpDaily === null) $tpDaily = $computed['tp_daily_score'];
                    if ($tpFinal === null) $tpFinal = $computed['tp_final_score'];
                    if ($predicate === null) $predicate = $computed['predicate'];
                }
            }

            $scoresGrouped[$sc->student_id][$sc->learning_objective_id] = [
                'id' => $sc->id,
                'uh_scores' => $uhData,
                'assignment_scores' => $assignData,
                'avg_uh' => $avgUh,
                'avg_assignment' => $avgAssign,
                'tp_daily_score' => $tpDaily,
                'block_score' => $block,
                'tp_final_score' => $tpFinal,
                'predicate' => $predicate,
            ];
        }

        // 5. Structure student records with their scores and report recap
        $tpMapById = [];
        foreach ($learningObjectives as $lo) {
            $tpMapById[$lo->id] = $lo;
        }

        $studentRows = [];
        foreach ($students as $st) {
            $tpScores = [];
            $finalTpScores = [];
            $highestScore = -1;
            $lowestScore = 999;
            $highestLoDesc = null;
            $lowestLoDesc = null;

            foreach ($learningObjectives as $lo) {
                $sc = $scoresGrouped[$st->id][$lo->id] ?? [
                    'id' => null,
                    'uh_scores' => [
                        'A' => ['orig' => null, 'rem1' => null, 'rem2' => null],
                        'B' => ['orig' => null, 'rem1' => null, 'rem2' => null],
                        'C' => ['orig' => null, 'rem1' => null, 'rem2' => null],
                    ],
                    'assignment_scores' => [],
                    'avg_uh' => null,
                    'avg_assignment' => null,
                    'tp_daily_score' => null,
                    'block_score' => null,
                    'tp_final_score' => null,
                    'predicate' => null,
                ];

                $tpScores[$lo->id] = $sc;

                if ($sc['tp_final_score'] !== null) {
                    $finalVal = (float)$sc['tp_final_score'];
                    $finalTpScores[] = $finalVal;

                    if ($finalVal > $highestScore) {
                        $highestScore = $finalVal;
                        $highestLoDesc = $lo->short_name ?: $lo->description;
                    }
                    if ($finalVal < $lowestScore) {
                        $lowestScore = $finalVal;
                        $lowestLoDesc = $lo->short_name ?: $lo->description;
                    }
                }
            }

            // Report Average
            $raporAverage = count($finalTpScores) > 0
                ? round(array_sum($finalTpScores) / count($finalTpScores), 0)
                : null;

            $raporPredicate = $raporAverage !== null
                ? GradingEngine::getPredicate($raporAverage, (float)$assignment->kktp)
                : null;

            $narrative = $raporAverage !== null
                ? GradingEngine::generateNarrative(
                    $st->full_name,
                    $assignment->subject_name,
                    $raporAverage,
                    (float)$assignment->kktp,
                    $highestLoDesc,
                    $lowestLoDesc
                )
                : null;

            $studentRows[] = [
                'student_id' => $st->id,
                'roll_number' => $st->roll_number,
                'nis' => $st->nis,
                'nisn' => $st->nisn,
                'full_name' => $st->full_name,
                'gender' => $st->gender,
                'tp_scores' => $tpScores,
                'rapor_score' => $raporAverage,
                'rapor_predicate' => $raporPredicate,
                'narrative' => $narrative,
            ];
        }

        return response()->json([
            'status' => 'success',
            'data' => [
                'assignment' => $assignment,
                'learning_objectives' => $learningObjectives,
                'students' => $studentRows,
            ],
        ]);
    }

    /**
     * Live auto-save cell update
     */
    public function updateCell(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'course_assignment_id' => 'required|integer',
            'learning_objective_id' => 'required|integer',
            'student_id' => 'required|integer',
            'field' => 'required|string',
            'value' => 'nullable',
        ]);

        $assignmentId = $validated['course_assignment_id'];
        $loId = $validated['learning_objective_id'];
        $studentId = $validated['student_id'];
        $field = $validated['field'];
        $rawVal = $validated['value'];
        $value = ($rawVal === null || $rawVal === '') ? null : (float)$rawVal;

        if ($value !== null && ($value < 0 || $value > 100)) {
            return response()->json([
                'status' => 'error',
                'message' => 'Nilai tidak boleh bernilai negatif (< 0) atau lebih dari 100.',
            ], 422);
        }

        $assignment = DB::table('course_assignments')->where('id', $assignmentId)->first();
        if (!$assignment) {
            return response()->json(['status' => 'error', 'message' => 'Assignment not found'], 404);
        }

        if ($assignment->is_locked) {
            return response()->json(['status' => 'error', 'message' => 'Gradebook is locked'], 403);
        }

        // Enforce that only the subject teacher or curriculum/admin can edit scores
        $userId = $request->header('X-User-Id') ?? $request->query('user_id');
        if ($userId) {
            $currentUser = DB::table('users')->where('id', $userId)->first();
            if ($currentUser && !in_array($currentUser->role, ['super_admin', 'admin', 'waka_kurikulum', 'kurikulum'])) {
                if ((int)$assignment->teacher_id !== (int)$currentUser->id) {
                    return response()->json([
                        'status' => 'error',
                        'message' => 'Hanya Guru Pengampu yang memiliki hak untuk mengubah atau menginput nilai harian.',
                    ], 403);
                }
            }
        }

        $score = DB::table('assessment_scores')
            ->where('course_assignment_id', $assignmentId)
            ->where('learning_objective_id', $loId)
            ->where('student_id', $studentId)
            ->first();

        $uhData = $score ? json_decode($score->uh_scores ?? '{}', true) : [];
        $assignmentData = $score ? json_decode($score->assignment_scores ?? '[]', true) : [];
        $blockScore = $score ? ($score->block_score ? (float)$score->block_score : null) : null;

        if (str_starts_with($field, 'uh_')) {
            $parts = explode('_', $field);
            $key = strtoupper($parts[1] ?? 'A');
            $sub = $parts[2] ?? 'orig';

            if (!isset($uhData[$key])) {
                $uhData[$key] = ['orig' => null, 'rem1' => null, 'rem2' => null];
            }
            $uhData[$key][$sub] = $value;
        } elseif (str_starts_with($field, 'tugas_')) {
            $idx = (int)str_replace('tugas_', '', $field);
            while (count($assignmentData) <= $idx) {
                $assignmentData[] = null;
            }
            $assignmentData[$idx] = $value;
        } elseif ($field === 'block_score') {
            $blockScore = $value;
        }

        $computed = GradingEngine::computeTpRecord(
            $uhData,
            $assignmentData,
            $blockScore,
            (float)$assignment->kktp,
            (float)$assignment->weight_uh,
            (float)$assignment->weight_assignment,
            (float)$assignment->weight_tp_daily,
            (float)$assignment->weight_block
        );

        $saveData = [
            'uh_scores' => json_encode($uhData),
            'assignment_scores' => json_encode($assignmentData),
            'avg_uh' => $computed['avg_uh'],
            'avg_assignment' => $computed['avg_assignment'],
            'tp_daily_score' => $computed['tp_daily_score'],
            'block_score' => $computed['block_score'],
            'tp_final_score' => $computed['tp_final_score'],
            'predicate' => $computed['predicate'],
            'updated_at' => now(),
        ];

        if ($score) {
            DB::table('assessment_scores')->where('id', $score->id)->update($saveData);
            $recordId = $score->id;
        } else {
            $saveData['course_assignment_id'] = $assignmentId;
            $saveData['learning_objective_id'] = $loId;
            $saveData['student_id'] = $studentId;
            $saveData['created_at'] = now();
            $recordId = DB::table('assessment_scores')->insertGetId($saveData);
        }

        // Keep student_course_grades summary table synchronized for supervision and e-rapor
        $allTpScores = DB::table('assessment_scores')
            ->where('course_assignment_id', $assignmentId)
            ->where('student_id', $studentId)
            ->whereNotNull('tp_final_score')
            ->get();

        if ($allTpScores->isNotEmpty()) {
            $avgFinal = round($allTpScores->avg('tp_final_score'), 0);
            $finalPred = GradingEngine::getPredicate($avgFinal, (float)$assignment->kktp);
            $highestLo = $allTpScores->sortByDesc('tp_final_score')->first();
            $lowestLo = $allTpScores->sortBy('tp_final_score')->first();
            $highestLoRecord = $highestLo ? DB::table('learning_objectives')->find($highestLo->learning_objective_id) : null;
            $lowestLoRecord = $lowestLo ? DB::table('learning_objectives')->find($lowestLo->learning_objective_id) : null;
            $student = DB::table('students')->find($studentId);
            $subject = DB::table('subjects')->find($assignment->subject_id);

            $narrative = $student ? GradingEngine::generateNarrative(
                $student->full_name,
                $subject->name ?? '',
                $avgFinal,
                (float)$assignment->kktp,
                $highestLoRecord ? ($highestLoRecord->short_name ?: $highestLoRecord->description) : null,
                $lowestLoRecord ? ($lowestLoRecord->short_name ?: $lowestLoRecord->description) : null
            ) : null;

            DB::table('student_course_grades')->updateOrInsert(
                ['course_assignment_id' => $assignmentId, 'student_id' => $studentId],
                [
                    'final_score' => $avgFinal,
                    'final_predicate' => $finalPred,
                    'highest_tp_id' => $highestLo?->learning_objective_id,
                    'lowest_tp_id' => $lowestLo?->learning_objective_id,
                    'narrative_description' => $narrative,
                    'updated_at' => now(),
                ]
            );

            $this->invalidateClassGradesCache((int)$assignment->class_id);
        }

        return response()->json([
            'status' => 'success',
            'data' => array_merge([
                'id' => $recordId,
                'student_id' => $studentId,
                'learning_objective_id' => $loId,
                'uh_scores' => $uhData,
                'assignment_scores' => $assignmentData,
            ], $computed),
        ]);
    }

    /**
     * Analytics per TP
     */
    public function getAnalytics(int $assignmentId): JsonResponse
    {
        $assignment = DB::table('course_assignments')
            ->join('classes', 'course_assignments.class_id', '=', 'classes.id')
            ->join('subjects', 'course_assignments.subject_id', '=', 'subjects.id')
            ->where('course_assignments.id', $assignmentId)
            ->select('course_assignments.*', 'classes.name as class_name', 'subjects.name as subject_name')
            ->first();

        if (!$assignment) {
            return response()->json(['status' => 'error', 'message' => 'Assignment not found'], 404);
        }

        $kktp = (float)$assignment->kktp;
        $learningObjectives = DB::table('learning_objectives')
            ->where('course_assignment_id', $assignmentId)
            ->orderBy('order_number')
            ->get();

        // Egress & performance optimization: 1 single aggregate query instead of N queries in a loop
        $stats = DB::table('assessment_scores')
            ->where('course_assignment_id', $assignmentId)
            ->whereNotNull('tp_final_score')
            ->select(
                'learning_objective_id',
                DB::raw('count(*) as total_students'),
                DB::raw("sum(case when tp_final_score >= {$kktp} then 1 else 0 end) as passed_count"),
                DB::raw("sum(case when tp_final_score < {$kktp} then 1 else 0 end) as failed_count")
            )
            ->groupBy('learning_objective_id')
            ->get()
            ->keyBy('learning_objective_id');

        $analytics = [];
        foreach ($learningObjectives as $lo) {
            $st = $stats->get($lo->id);
            $total = $st ? (int)$st->total_students : 0;
            $tuntas = $st ? (int)$st->passed_count : 0;
            $belumTuntas = $st ? (int)$st->failed_count : 0;

            $percentage = $total > 0 ? min(100, max(0, round(($tuntas / $total) * 100, 1))) : 0;

            $analytics[] = [
                'tp_id' => $lo->id,
                'code' => $lo->code,
                'short_name' => $lo->short_name,
                'description' => $lo->description,
                'total_students' => $total,
                'passed_count' => $tuntas,
                'failed_count' => $belumTuntas,
                'pass_percentage' => $percentage,
            ];
        }

        return response()->json([
            'status' => 'success',
            'data' => [
                'assignment' => $assignment,
                'tp_analytics' => $analytics,
            ],
        ]);
    }

    /**
     * Wali Kelas View: Legger Rapor Rombel (Holistic Multi-Subject Matrix)
     */
    public function getLegger(int $classId): JsonResponse
    {
        $class = DB::table('classes')
            ->leftJoin('users', 'classes.homeroom_teacher_id', '=', 'users.id')
            ->join('academic_years', 'classes.academic_year_id', '=', 'academic_years.id')
            ->where('classes.id', $classId)
            ->select(
                'classes.*',
                'users.name as homeroom_teacher_name',
                'academic_years.code as academic_year',
                'academic_years.semester'
            )
            ->first();

        if (!$class) {
            return response()->json(['status' => 'error', 'message' => 'Kelas tidak ditemukan'], 404);
        }

        // Validate access for wali_kelas / guru: only homeroom teacher or leadership can view Legger
        $userId = request()->header('X-User-Id') ?? request()->query('user_id');
        if ($userId) {
            $currentUser = DB::table('users')->where('id', $userId)->first();
            if ($currentUser && !in_array($currentUser->role, ['super_admin', 'admin', 'waka_kurikulum', 'kurikulum', 'kepsek'])) {
                $isHomeroom = (
                    ($currentUser->role === 'wali_kelas' || !empty($currentUser->class_id))
                    && ((int)$class->homeroom_teacher_id === (int)$currentUser->id || (int)$currentUser->class_id === (int)$classId)
                );

                if (!$isHomeroom) {
                    return response()->json([
                        'status' => 'error',
                        'message' => 'Akses ditolak. Buku Legger hanya dapat diakses oleh Wali Kelas untuk kelas binaannya dan Pimpinan Kurikulum.',
                    ], 403);
                }
            }
        }

        // Cached computation for 300 seconds to protect database egress
        $data = Cache::remember("class_legger_{$classId}", 300, function () use ($classId, $class) {
            // Fetch all course assignments (all subjects) in this class
            $assignments = DB::table('course_assignments')
                ->join('subjects', 'course_assignments.subject_id', '=', 'subjects.id')
                ->leftJoin('users', 'course_assignments.teacher_id', '=', 'users.id')
                ->where('course_assignments.class_id', $classId)
                ->select(
                    'course_assignments.id as assignment_id',
                    'course_assignments.kktp',
                    'subjects.id as subject_id',
                    'subjects.code as subject_code',
                    'subjects.name as subject_name',
                    'users.name as teacher_name'
                )
                ->get();

            // Fetch students in class
            $students = DB::table('class_students')
                ->join('students', 'class_students.student_id', '=', 'students.id')
                ->where('class_students.class_id', $classId)
                ->whereNull('students.deleted_at')
                ->orderBy('students.full_name', 'asc')
                ->select('students.*', 'class_students.roll_number')
                ->get();

            $assignmentIds = $assignments->pluck('assignment_id')->toArray();

            // 1. Fetch official recorded course grades from student_course_grades (authoritative source)
            $officialGrades = DB::table('student_course_grades')
                ->whereIn('course_assignment_id', $assignmentIds)
                ->whereNotNull('final_score')
                ->select('course_assignment_id', 'student_id', 'final_score', 'final_predicate')
                ->get();

            $officialGradesMap = [];
            foreach ($officialGrades as $og) {
                $officialGradesMap[$og->student_id][$og->course_assignment_id] = [
                    'score' => (float)$og->final_score,
                    'predicate' => $og->final_predicate,
                ];
            }

            // 2. Batch pre-fetch average final scores from assessment_scores as fallback (only if missing official grades)
            $scoresMap = [];
            if ($officialGrades->count() < (count($students) * count($assignments))) {
                $allScores = DB::table('assessment_scores')
                    ->whereIn('course_assignment_id', $assignmentIds)
                    ->whereNotNull('tp_final_score')
                    ->select('course_assignment_id', 'student_id', DB::raw('AVG(tp_final_score) as avg_score'))
                    ->groupBy('course_assignment_id', 'student_id')
                    ->get();

                foreach ($allScores as $sc) {
                    $scoresMap[$sc->student_id][$sc->course_assignment_id] = (float) $sc->avg_score;
                }
            }

            // Calculate average final score for each student in each subject
            $studentLeggerRows = [];
            foreach ($students as $st) {
                $subjectScores = [];
                $allFinalScores = [];

                foreach ($assignments as $as) {
                    $official = $officialGradesMap[$st->id][$as->assignment_id] ?? null;
                    $avgScore = $official ? $official['score'] : ($scoresMap[$st->id][$as->assignment_id] ?? null);

                    $finalScore = $avgScore !== null ? round((float)$avgScore, 0) : null;
                    $pred = ($official && !empty($official['predicate']))
                        ? $official['predicate']
                        : ($finalScore !== null ? GradingEngine::getPredicate($finalScore, (float)$as->kktp) : null);

                    $subjectScores[$as->subject_code] = [
                        'assignment_id' => $as->assignment_id,
                        'subject_name' => $as->subject_name,
                        'kktp' => $as->kktp,
                        'score' => $finalScore,
                        'predicate' => $pred,
                        'is_passed' => $finalScore !== null ? ($finalScore >= $as->kktp) : null,
                    ];

                    if ($finalScore !== null) {
                        $allFinalScores[] = $finalScore;
                    }
                }

                $overallAvg = count($allFinalScores) > 0
                    ? round(array_sum($allFinalScores) / count($allFinalScores), 1)
                    : null;

                $studentLeggerRows[] = [
                    'student_id' => $st->id,
                    'roll_number' => $st->roll_number,
                    'nis' => $st->nis,
                    'nisn' => $st->nisn,
                    'full_name' => $st->full_name,
                    'subject_scores' => $subjectScores,
                    'overall_average' => $overallAvg,
                ];
            }

            // Sort by overall average descending to compute rank
            usort($studentLeggerRows, fn($a, $b) => ($b['overall_average'] ?? 0) <=> ($a['overall_average'] ?? 0));
            foreach ($studentLeggerRows as $idx => &$row) {
                $row['rank'] = $row['overall_average'] !== null ? ($idx + 1) : null;
            }
            unset($row);

            // Re-sort by roll_number for standard display
            usort($studentLeggerRows, fn($a, $b) => $a['roll_number'] <=> $b['roll_number']);

            return [
                'class' => $class,
                'subjects' => $assignments,
                'students' => $studentLeggerRows,
            ];
        });

        return response()->json([
            'status' => 'success',
            'data' => $data,
        ]);
    }

    /**
     * Supervision Overview for Principal (Kepsek) & Waka Kurikulum
     */
    public function getSupervisionOverview(): JsonResponse
    {
        $cacheKey = 'supervision_overview_cache';
        $cached = Cache::get($cacheKey);
        if ($cached) {
            return response()->json([
                'status' => 'success',
                'data' => $cached,
            ]);
        }

        $totalClasses = DB::table('classes')->count();
        $totalStudents = DB::table('students')->where('status', 'aktif')->count();
        $totalGraduated = DB::table('students')->where('status', 'lulus')->count();
        $totalTeachers = DB::table('users')->whereIn('role', ['guru', 'wali_kelas'])->count();

        $assignments = DB::table('course_assignments')
            ->join('classes', 'course_assignments.class_id', '=', 'classes.id')
            ->join('subjects', 'course_assignments.subject_id', '=', 'subjects.id')
            ->join('users', 'course_assignments.teacher_id', '=', 'users.id')
            ->select(
                'course_assignments.id',
                'course_assignments.class_id',
                'classes.name as class_name',
                'classes.level as class_level',
                'course_assignments.subject_id',
                'subjects.name as subject_name',
                'subjects.code as subject_code',
                'users.name as teacher_name',
                'course_assignments.kktp'
            )
            ->orderBy('classes.name')
            ->orderBy('subjects.name')
            ->get();

        // Batch pre-fetch student counts per class in 1 single query (instead of 232 queries)
        $classStudentCounts = DB::table('class_students')
            ->select('class_id', DB::raw('count(*) as count'))
            ->groupBy('class_id')
            ->pluck('count', 'class_id')
            ->toArray();

        // Batch pre-fetch graded counts and avg scores per assignment in 1 single query (filtered by enrolled class_students)
        $assignmentGradeStats = DB::table('student_course_grades')
            ->join('course_assignments', 'course_assignments.id', '=', 'student_course_grades.course_assignment_id')
            ->join('class_students', function ($join) {
                $join->on('class_students.class_id', '=', 'course_assignments.class_id')
                     ->on('class_students.student_id', '=', 'student_course_grades.student_id');
            })
            ->select(
                'student_course_grades.course_assignment_id',
                DB::raw('count(student_course_grades.final_score) as graded_count'),
                DB::raw('avg(student_course_grades.final_score) as avg_score')
            )
            ->whereNotNull('student_course_grades.final_score')
            ->groupBy('student_course_grades.course_assignment_id')
            ->get()
            ->keyBy('course_assignment_id');

        $progressList = [];
        $totalExpectedGrades = 0;
        $totalFilledGrades = 0;

        foreach ($assignments as $a) {
            $classStudentCount = $classStudentCounts[$a->class_id] ?? 0;
            $stat = $assignmentGradeStats->get($a->id);
            $rawGradedCount = $stat ? (int) $stat->graded_count : 0;
            $gradedCount = min($rawGradedCount, $classStudentCount);
            $avgScore = $stat && $stat->avg_score !== null ? (float) $stat->avg_score : null;

            $pct = $classStudentCount > 0 ? min(100, max(0, (int) round(($gradedCount / $classStudentCount) * 100))) : 0;

            $totalExpectedGrades += $classStudentCount;
            $totalFilledGrades += $gradedCount;

            $progressList[] = [
                'assignment_id' => $a->id,
                'class_id' => $a->class_id,
                'class_name' => $a->class_name,
                'class_level' => $a->class_level,
                'subject_name' => $a->subject_name,
                'subject_code' => $a->subject_code,
                'teacher_name' => $a->teacher_name,
                'kktp' => $a->kktp,
                'total_students' => $classStudentCount,
                'graded_students' => $gradedCount,
                'progress_percentage' => $pct,
                'average_score' => $avgScore ? round($avgScore, 1) : null,
                'status' => $pct === 100 ? 'Lengkap' : ($pct > 0 ? 'Sedang Diisi' : 'Belum Ada Nilai'),
            ];
        }

        $classes = DB::table('classes')
            ->select('id', 'name', 'level', 'unit', 'jurusan', 'homeroom_teacher_id')
            ->orderBy('name')
            ->get()
            ->map(function ($cls) use ($classStudentCounts) {
                $cls->total_students = $classStudentCounts[$cls->id] ?? 0;
                return $cls;
            });

        $overallPct = $totalExpectedGrades > 0 ? min(100, max(0, (int) round(($totalFilledGrades / $totalExpectedGrades) * 100))) : 0;

        $responseData = [
            'kpis' => [
                'total_classes' => $totalClasses,
                'total_active_students' => $totalStudents,
                'total_graduated' => $totalGraduated,
                'total_teachers' => $totalTeachers,
                'overall_completion' => $overallPct,
            ],
            'classes' => $classes,
            'progress_list' => $progressList,
        ];

        Cache::put($cacheKey, $responseData, 60);

        return response()->json([
            'status' => 'success',
            'data' => $responseData,
        ]);
    }

    /**
     * Create a new Learning Objective (TP) for a course assignment (Guru Mapel)
     */
    public function storeLearningObjective(Request $request, int $assignmentId): JsonResponse
    {
        $validated = $request->validate([
            'short_name' => 'required|string|max:255',
            'description' => 'required|string',
            'material_scope' => 'nullable|string|max:255',
            'code' => 'nullable|string|max:50',
            'order_number' => 'nullable|integer',
        ]);

        $assignment = DB::table('course_assignments')->where('id', $assignmentId)->first();
        if (!$assignment) {
            return response()->json(['status' => 'error', 'message' => 'Penugasan mapel tidak ditemukan'], 404);
        }

        $orderNumber = $validated['order_number'] ?? null;
        if (!$orderNumber) {
            $maxOrder = DB::table('learning_objectives')
                ->where('course_assignment_id', $assignmentId)
                ->max('order_number') ?? 0;
            $orderNumber = $maxOrder + 1;
        }

        $code = $validated['code'] ?? ('TP ' . str_pad($orderNumber, 2, '0', STR_PAD_LEFT));
        $materialScope = $validated['material_scope'] ?? $validated['short_name'];

        $tpId = DB::table('learning_objectives')->insertGetId([
            'course_assignment_id' => $assignmentId,
            'order_number' => $orderNumber,
            'code' => $code,
            'short_name' => $validated['short_name'],
            'description' => $validated['description'],
            'material_scope' => $materialScope,
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        $newTp = DB::table('learning_objectives')->where('id', $tpId)->first();

        return response()->json([
            'status' => 'success',
            'message' => 'Tujuan Pembelajaran (TP) berhasil ditambahkan!',
            'data' => $newTp,
        ]);
    }

    /**
     * Update an existing Learning Objective (TP)
     */
    public function updateLearningObjective(Request $request, int $id): JsonResponse
    {
        $validated = $request->validate([
            'short_name' => 'required|string|max:255',
            'description' => 'required|string',
            'material_scope' => 'nullable|string|max:255',
            'code' => 'nullable|string|max:50',
            'order_number' => 'nullable|integer',
        ]);

        $tp = DB::table('learning_objectives')->where('id', $id)->first();
        if (!$tp) {
            return response()->json(['status' => 'error', 'message' => 'Tujuan Pembelajaran tidak ditemukan'], 404);
        }

        $updateData = [
            'short_name' => $validated['short_name'],
            'description' => $validated['description'],
            'updated_at' => now(),
        ];

        if (isset($validated['material_scope'])) {
            $updateData['material_scope'] = $validated['material_scope'];
        }
        if (isset($validated['code'])) {
            $updateData['code'] = $validated['code'];
        }
        if (isset($validated['order_number'])) {
            $updateData['order_number'] = $validated['order_number'];
        }

        DB::table('learning_objectives')->where('id', $id)->update($updateData);

        $updatedTp = DB::table('learning_objectives')->where('id', $id)->first();

        return response()->json([
            'status' => 'success',
            'message' => 'Tujuan Pembelajaran berhasil diperbarui!',
            'data' => $updatedTp,
        ]);
    }

    /**
     * Delete an existing Learning Objective (TP)
     */
    public function deleteLearningObjective(int $id): JsonResponse
    {
        $tp = DB::table('learning_objectives')->where('id', $id)->first();
        if (!$tp) {
            return response()->json(['status' => 'error', 'message' => 'Tujuan Pembelajaran tidak ditemukan'], 404);
        }

        $assignmentId = $tp->course_assignment_id;

        // Cascade delete removes assessment_scores
        DB::table('learning_objectives')->where('id', $id)->delete();

        return response()->json([
            'status' => 'success',
            'message' => 'Tujuan Pembelajaran berhasil dihapus.',
            'data' => ['id' => $id, 'assignment_id' => $assignmentId],
        ]);
    }

    /**
     * Import grades from one or more Excel files (supports structured JSON from client or server-side fallback)
     */
    public function importExcel(Request $request): JsonResponse
    {
        $userId = $request->header('X-User-Id') ?? $request->query('user_id');
        $currentUser = null;
        if ($userId) {
            $currentUser = DB::table('users')->where('id', $userId)->first();
        }

        // Kepsek is read-only
        if ($currentUser && $currentUser->role === 'kepsek') {
            return response()->json([
                'status' => 'error',
                'message' => 'Kepala Sekolah tidak memiliki izin mengimpor nilai.',
            ], 403);
        }

        // 1. Check if structured JSON payload is provided (Fast, 100% Serverless Native)
        $filesData = $request->input('files_data');
        if (!empty($filesData) && is_array($filesData)) {
            return $this->processParsedExcelBatch($filesData, $currentUser);
        }

        $files = $request->file('files');
        if (!$files) {
            $single = $request->file('file');
            if ($single) {
                $files = [$single];
            }
        }

        if (empty($files)) {
            return response()->json([
                'status' => 'error',
                'message' => 'Tidak ada file Excel yang diunggah.',
            ], 422);
        }

        $targetAssignmentId = $request->input('assignment_id');

        $tempDir = storage_path('app/temp/imports');
        if (!file_exists($tempDir)) {
            mkdir($tempDir, 0777, true);
        }

        $savedPaths = [];
        foreach ($files as $file) {
            if (!$file->isValid()) continue;
            $ext = strtolower($file->getClientOriginalExtension());
            if (!in_array($ext, ['xlsx', 'xls', 'xlsm'])) {
                continue;
            }
            $origName = $file->getClientOriginalName();
            $tempName = uniqid() . '_' . $origName;
            $file->move($tempDir, $tempName);
            $savedPaths[] = $tempDir . '/' . $tempName;
        }

        if (empty($savedPaths)) {
            return response()->json([
                'status' => 'error',
                'message' => 'Format file harus berupa Excel (.xlsx atau .xls).',
            ], 422);
        }

        $jsonPayloadPath = $tempDir . '/batch_' . uniqid() . '.json';
        file_put_contents($jsonPayloadPath, json_encode(['files' => $savedPaths], JSON_UNESCAPED_UNICODE));

        $scriptPath = app_path('Scripts/import_excel_grades.py');
        $cmd = [
            'python',
            $scriptPath,
            '--json',
            $jsonPayloadPath,
        ];
        if ($targetAssignmentId) {
            $cmd[] = '--assignment_id';
            $cmd[] = (string)$targetAssignmentId;
        }

        $process = Process::env([
            'SystemRoot' => getenv('SystemRoot') ?: 'C:\\Windows',
            'PATH' => getenv('PATH') ?: '',
            'TMP' => getenv('TMP') ?: 'C:\\Windows\\Temp',
        ])->timeout(180)->run($cmd);

        // Cleanup temp files
        if (file_exists($jsonPayloadPath)) {
            @unlink($jsonPayloadPath);
        }
        foreach ($savedPaths as $sp) {
            if (file_exists($sp)) {
                @unlink($sp);
            }
        }

        if (!$process->successful()) {
            Log::error("Import Excel Error: " . $process->errorOutput());
            return response()->json([
                'status' => 'error',
                'message' => 'Gagal memproses file Excel: ' . ($process->errorOutput() ?: $process->output()),
            ], 500);
        }

        $output = json_decode($process->output(), true);
        if (!$output) {
            return response()->json([
                'status' => 'error',
                'message' => 'Output proses impor tidak valid: ' . $process->output(),
            ], 500);
        }

        return response()->json($output);
    }

    /**
     * Process parsed gradebook Excel files directly via pure PHP & Eloquent (Serverless-Safe)
     */
    protected function processParsedExcelBatch(array $filesData, $currentUser): JsonResponse
    {
        $results = [];
        $successCount = 0;
        $failCount = 0;

        $allClasses = DB::table('classes')->where('academic_year_id', 1)->get()->keyBy(function ($c) {
            return strtoupper(trim($c->name));
        });
        $allSubjects = DB::table('subjects')->get();
        $subjectsByCode = $allSubjects->keyBy(function ($s) {
            return strtoupper(trim($s->code));
        });
        $subjectsByName = $allSubjects->keyBy(function ($s) {
            return strtolower(trim($s->name));
        });

        $subjectAliases = [
            'PAK' => 'PAK', 'PAI' => 'PAK', 'AGAMA' => 'PAK', 'PENDIDIKAN AGAMA' => 'PAK',
            'PKN' => 'PKN', 'PANCASILA' => 'PKN', 'PPKN' => 'PKN', 'PENDIDIKAN PANCASILA' => 'PKN',
            'BIND' => 'BIND', 'B.IND' => 'BIND', 'BAHASA INDONESIA' => 'BIND',
            'MTK' => 'MAT', 'MAT' => 'MAT', 'MATEMATIKA' => 'MAT',
            'PKWU' => 'SBK', 'SBK' => 'SBK', 'SENI BUDAYA' => 'SBK',
            'PJOK' => 'PJOK', 'PENJAS' => 'PJOK', 'PENJASORKES' => 'PJOK',
            'TIK' => 'INF', 'INF' => 'INF', 'INFORMATIKA' => 'INF',
            'FISIKA' => 'FIS', 'FIS' => 'FIS',
            'KIMIA' => 'KIM', 'KIM' => 'KIM',
            'BIOLOGI' => 'BIO', 'BIO' => 'BIO',
            'SEJARAH' => 'SEJ', 'SEJ' => 'SEJ', 'SEJARAH INDONESIA' => 'SEJ',
            'GEOGRAFI' => 'GEO', 'GEO' => 'GEO',
            'SOSIOLOGI' => 'SOS', 'SOS' => 'SOS',
            'EKONOMI' => 'EKO', 'EKO' => 'EKO',
            'BING' => 'BING', 'B.ING' => 'BING', 'BAHASA INGGRIS' => 'BING',
            'MANDARIN' => 'BMAND', 'BMAND' => 'BMAND', 'BAHASA MANDARIN' => 'BMAND',
            'MTKL' => 'MTKL', 'MATEMATIKA TK LANJUT' => 'MTKL', 'MATEMATIKA TINGKAT LANJUT' => 'MTKL',
        ];

        $studentsList = DB::table('students')->select('id', 'nis', 'full_name')->get();
        $studentsByNis = [];
        $studentsByName = [];
        foreach ($studentsList as $st) {
            $studentsByNis[trim($st->nis)] = $st->id;
            $norm = strtolower(trim(preg_replace('/[_\s]+/', ' ', $st->full_name)));
            $studentsByName[$norm] = $st->id;
        }

        foreach ($filesData as $fileItem) {
            $fileName = $fileItem['file_name'] ?? 'Dokumen Excel';
            $assignmentId = $fileItem['assignment_id'] ?? null;
            $rawClass = $fileItem['class_name'] ?? '';
            $rawSubject = $fileItem['subject_name'] ?? '';
            $kktp = $fileItem['kktp'] ?? null;
            $los = $fileItem['learning_objectives'] ?? [];
            $studentsData = $fileItem['students'] ?? [];

            DB::beginTransaction();
            try {
                $assignment = null;
                if ($assignmentId) {
                    $assignment = DB::table('course_assignments')
                        ->join('classes', 'course_assignments.class_id', '=', 'classes.id')
                        ->join('subjects', 'course_assignments.subject_id', '=', 'subjects.id')
                        ->where('course_assignments.id', $assignmentId)
                        ->select(
                            'course_assignments.*',
                            'classes.name as class_name',
                            'subjects.name as subject_name',
                            'subjects.code as subject_code'
                        )
                        ->first();
                }

                if (!$assignment) {
                    $normClass = strtoupper(trim(preg_replace('/^KELAS\s*/i', '', $rawClass)));
                    $classObj = $allClasses->get($normClass);
                    if (!$classObj) {
                        if (preg_match('/\b(X|XI|XII)[\s\-_]*([E-J])\b/i', $fileName, $m)) {
                            $cKey = strtoupper($m[1]) . ' ' . strtoupper($m[2]);
                            $classObj = $allClasses->get($cKey);
                        }
                    }

                    if (!$classObj) {
                        throw new \Exception("Kelas '{$rawClass}' tidak dikenali di sistem.");
                    }

                    $normSub = strtoupper(trim(preg_replace('/[\.\,\-_]/', ' ', $rawSubject)));
                    $subCode = $subjectAliases[$normSub] ?? null;
                    if (!$subCode) {
                        $subObj = $subjectsByName->get(strtolower(trim($rawSubject)));
                        if ($subObj) $subCode = $subObj->code;
                    }
                    if (!$subCode) {
                        foreach ($subjectAliases as $alias => $code) {
                            if (stripos($fileName, $alias) !== false) {
                                $subCode = $code;
                                break;
                            }
                        }
                    }

                    $subjectObj = $subCode ? $subjectsByCode->get($subCode) : null;
                    if (!$subjectObj) {
                        throw new \Exception("Mata pelajaran '{$rawSubject}' tidak ditemukan di sistem.");
                    }

                    $assignment = DB::table('course_assignments')
                        ->join('classes', 'course_assignments.class_id', '=', 'classes.id')
                        ->join('subjects', 'course_assignments.subject_id', '=', 'subjects.id')
                        ->where('course_assignments.class_id', $classObj->id)
                        ->where('course_assignments.subject_id', $subjectObj->id)
                        ->where('course_assignments.academic_year_id', 1)
                        ->select(
                            'course_assignments.*',
                            'classes.name as class_name',
                            'subjects.name as subject_name',
                            'subjects.code as subject_code'
                        )
                        ->first();

                    if (!$assignment) {
                        throw new \Exception("Penugasan kelas '{$classObj->name}' mapel '{$subjectObj->name}' belum dibuat di sistem.");
                    }
                }

                $caId = $assignment->id;

                // Update KKTP
                if ($kktp && $kktp >= 50 && $kktp <= 100) {
                    DB::table('course_assignments')->where('id', $caId)->update(['kktp' => $kktp]);
                } else {
                    $kktp = (int)$assignment->kktp;
                }

                // Upsert Learning Objectives (TP)
                $loMap = [];
                foreach ($los as $lo) {
                    $orderNum = (int)($lo['order_number'] ?? 1);
                    $code = $lo['code'] ?? "TP-{$orderNum}";
                    $shortName = $lo['short_name'] ?? $code;
                    $desc = $lo['description'] ?? $shortName;

                    $existingLo = DB::table('learning_objectives')
                        ->where('course_assignment_id', $caId)
                        ->where(function ($q) use ($orderNum, $code) {
                            $q->where('order_number', $orderNum)->orWhere('code', $code);
                        })
                        ->first();

                    if ($existingLo) {
                        DB::table('learning_objectives')
                            ->where('id', $existingLo->id)
                            ->update([
                                'code' => $code,
                                'short_name' => $shortName,
                                'description' => $desc,
                                'updated_at' => now(),
                            ]);
                        $loMap[$code] = $existingLo->id;
                        $loMap[$orderNum] = $existingLo->id;
                    } else {
                        $newLoId = DB::table('learning_objectives')->insertGetId([
                            'course_assignment_id' => $caId,
                            'order_number' => $orderNum,
                            'code' => $code,
                            'short_name' => $shortName,
                            'description' => $desc,
                            'created_at' => now(),
                            'updated_at' => now(),
                        ]);
                        $loMap[$code] = $newLoId;
                        $loMap[$orderNum] = $newLoId;
                    }
                }

                // Upsert Grades
                $importedCount = 0;
                foreach ($studentsData as $stItem) {
                    $nis = trim($stItem['nis'] ?? '');
                    $name = trim($stItem['name'] ?? '');
                    $studentId = $studentsByNis[$nis] ?? null;

                    if (!$studentId && $name) {
                        $norm = strtolower(trim(preg_replace('/[_\s]+/', ' ', $name)));
                        $studentId = $studentsByName[$norm] ?? null;
                    }

                    if (!$studentId) continue;

                    $tpScores = $stItem['tp_scores'] ?? [];
                    $validTps = [];
                    foreach ($tpScores as $tpKey => $val) {
                        if ($val !== null && $val !== '' && $val !== '-' && is_numeric($val)) {
                            $validTps[] = (float)$val;
                        }
                    }

                    $finalScore = isset($stItem['final_score']) && $stItem['final_score'] !== null && $stItem['final_score'] !== '' && is_numeric($stItem['final_score'])
                        ? (float)$stItem['final_score']
                        : (count($validTps) > 0 ? round(array_sum($validTps) / count($validTps), 0) : null);

                    $finalPred = $stItem['final_predicate'] ?? ($finalScore !== null ? GradingEngine::getPredicate($finalScore, (float)$kktp) : null);
                    $narrative = $stItem['narrative'] ?? null;

                    // Upsert student_course_grades
                    $gradePayload = [
                        'updated_at' => now(),
                    ];
                    if ($finalScore !== null) {
                        $gradePayload['final_score'] = $finalScore;
                        $gradePayload['final_predicate'] = $finalPred;
                    }
                    if ($narrative) {
                        $gradePayload['narrative_description'] = $narrative;
                    }

                    DB::table('student_course_grades')->updateOrInsert(
                        [
                            'course_assignment_id' => $caId,
                            'student_id' => $studentId,
                        ],
                        $gradePayload
                    );

                    // Upsert assessment_scores
                    foreach ($tpScores as $tpKey => $val) {
                        $valScore = ($val !== null && $val !== '' && $val !== '-' && is_numeric($val)) ? (float)$val : null;
                        $targetLoId = $loMap[$tpKey] ?? null;
                        if (!$targetLoId && preg_match('/\d+/', $tpKey, $numMatch)) {
                            $targetLoId = $loMap[(int)$numMatch[0]] ?? null;
                        }

                        if ($targetLoId) {
                            $tpPred = $valScore !== null ? GradingEngine::getPredicate($valScore, (float)$kktp) : null;
                            DB::table('assessment_scores')->updateOrInsert(
                                [
                                    'course_assignment_id' => $caId,
                                    'learning_objective_id' => $targetLoId,
                                    'student_id' => $studentId,
                                ],
                                [
                                    'tp_final_score' => $valScore,
                                    'predicate' => $tpPred,
                                    'updated_at' => now(),
                                ]
                            );
                        }
                    }

                    $importedCount++;
                }

                DB::commit();
                $this->invalidateClassGradesCache((int)$assignment->class_id);

                $results[] = [
                    'status' => 'success',
                    'file' => $fileName,
                    'class_name' => $assignment->class_name,
                    'subject_name' => $assignment->subject_name,
                    'subject_code' => $assignment->subject_code,
                    'assignment_id' => $caId,
                    'students_imported' => $importedCount,
                    'tps_count' => count($los),
                    'kktp' => $kktp,
                ];
                $successCount++;
            } catch (\Throwable $e) {
                DB::rollBack();
                $results[] = [
                    'status' => 'error',
                    'file' => $fileName,
                    'message' => $e->getMessage(),
                ];
                $failCount++;
            }
        }

        return response()->json([
            'status' => $failCount === 0 ? 'success' : ($successCount > 0 ? 'partial' : 'error'),
            'total_files' => count($filesData),
            'successful_count' => $successCount,
            'failed_count' => $failCount,
            'results' => $results,
        ]);
    }

    /**
     * Invalidate cached report and supervision data when grades change
     */
    protected function invalidateClassGradesCache(int $classId): void
    {
        Cache::forget("class_legger_{$classId}");
        Cache::forget("rapor_mini_class_{$classId}");
        Cache::forget('supervision_overview_cache');
    }
}

