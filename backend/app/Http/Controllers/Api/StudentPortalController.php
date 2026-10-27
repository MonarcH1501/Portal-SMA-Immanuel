<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Services\RaporMiniService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class StudentPortalController extends Controller
{
    protected RaporMiniService $raporService;

    public function __construct(RaporMiniService $raporService)
    {
        $this->raporService = $raporService;
    }

    /**
     * Get comprehensive dashboard data for the authenticated student
     */
    public function getDashboard(Request $request): JsonResponse
    {
        $userId = $request->header('X-User-Id') ?? $request->query('user_id');
        $user = $userId ? User::find($userId) : null;

        if (!$user) {
            return response()->json([
                'status' => 'error',
                'message' => 'Sesi tidak valid. Silakan masuk kembali.',
            ], 401);
        }

        if ($user->role !== 'siswa' || empty($user->student_id)) {
            return response()->json([
                'status' => 'error',
                'message' => 'Halaman ini khusus untuk portal akses siswa.',
            ], 403);
        }

        $studentId = $user->student_id;
        $student = DB::table('students')->where('id', $studentId)->first();

        if (!$student) {
            return response()->json([
                'status' => 'error',
                'message' => 'Data siswa tidak ditemukan.',
            ], 404);
        }

        // 1. Class & Academic Info
        $classStudent = DB::table('class_students')->where('student_id', $studentId)->first();
        $classId = $classStudent ? (int)$classStudent->class_id : (int)$user->class_id;

        $class = DB::table('classes')
            ->leftJoin('users', 'classes.homeroom_teacher_id', '=', 'users.id')
            ->where('classes.id', $classId)
            ->select('classes.*', 'users.name as homeroom_teacher_name')
            ->first();

        // 2. Academic Grades
        $assignments = DB::table('course_assignments')
            ->join('subjects', 'course_assignments.subject_id', '=', 'subjects.id')
            ->join('users', 'course_assignments.teacher_id', '=', 'users.id')
            ->leftJoin('student_course_grades', function ($join) use ($studentId) {
                $join->on('course_assignments.id', '=', 'student_course_grades.course_assignment_id')
                     ->where('student_course_grades.student_id', '=', $studentId);
            })
            ->where('course_assignments.class_id', $classId)
            ->where('course_assignments.academic_year_id', 1)
            ->select(
                'course_assignments.id as assignment_id',
                'course_assignments.kktp',
                'subjects.id as subject_id',
                'subjects.name as subject_name',
                'subjects.code as subject_code',
                'subjects.order_number',
                'subjects.parent_group',
                'users.name as teacher_name',
                'student_course_grades.final_score',
                'student_course_grades.final_predicate',
                'student_course_grades.narrative_description'
            )
            ->orderBy('subjects.order_number', 'asc')
            ->get();

        // TP Assessment details
        $tpScores = DB::table('assessment_scores')
            ->join('learning_objectives', 'assessment_scores.learning_objective_id', '=', 'learning_objectives.id')
            ->where('assessment_scores.student_id', $studentId)
            ->select(
                'assessment_scores.course_assignment_id',
                'learning_objectives.order_number',
                'learning_objectives.code',
                'learning_objectives.short_name',
                'assessment_scores.tp_final_score',
                'assessment_scores.predicate'
            )
            ->orderBy('learning_objectives.order_number', 'asc')
            ->get()
            ->groupBy('course_assignment_id');

        $subjectRows = [];
        $totalScores = 0;
        $scoredCount = 0;
        $passedCount = 0;
        $needImprovementCount = 0;

        foreach ($assignments as $a) {
            $score = $a->final_score !== null ? (float)$a->final_score : null;
            $kktp = (int)$a->kktp;
            $isPassed = $score !== null ? ($score >= $kktp) : null;

            if ($score !== null) {
                $totalScores += $score;
                $scoredCount++;
                if ($isPassed) {
                    $passedCount++;
                } else {
                    $needImprovementCount++;
                }
            }

            $tps = isset($tpScores[$a->assignment_id]) ? $tpScores[$a->assignment_id]->map(function ($tp) {
                return [
                    'order' => $tp->order_number,
                    'code' => $tp->code,
                    'name' => $tp->short_name,
                    'score' => $tp->tp_final_score,
                    'predicate' => $tp->predicate,
                ];
            })->values() : [];

            $subjectRows[] = [
                'assignment_id' => $a->assignment_id,
                'subject_id' => $a->subject_id,
                'subject_name' => $a->subject_name,
                'subject_code' => $a->subject_code,
                'teacher_name' => $a->teacher_name,
                'kktp' => $kktp,
                'final_score' => $score,
                'final_predicate' => $a->final_predicate,
                'is_passed' => $isPassed,
                'narrative' => $a->narrative_description,
                'tp_scores' => $tps,
            ];
        }

        $averageScore = $scoredCount > 0 ? round($totalScores / $scoredCount, 1) : null;

        // 3. Attendance & Conduct
        $att = DB::table('student_attendances')
            ->where('student_id', $studentId)
            ->where('class_id', $classId)
            ->first();

        $sakit = $att ? (int)$att->sakit : 0;
        $izin = $att ? (int)$att->izin : 0;
        $alpa = $att ? (int)$att->alpa : 0;
        $totalAbsence = $sakit + $izin + $alpa;

        $violations = DB::table('student_violations')
            ->where('student_id', $studentId)
            ->select(
                'id',
                'date',
                'violation_name',
                'violation_category',
                'points',
                'follow_up',
                'notes',
                'status'
            )
            ->orderBy('date', 'desc')
            ->get();

        $totalPoints = (int)$violations->sum('points');
        $conductPredicate = 'Sangat Baik (A)';
        if ($totalPoints > 50) {
            $conductPredicate = 'Perlu Pembinaan Khusus';
        } elseif ($totalPoints > 20) {
            $conductPredicate = 'Cukup (C)';
        } elseif ($totalPoints > 10) {
            $conductPredicate = 'Baik (B)';
        }

        // 4. Rapor Mini
        $raporMiniStudent = null;
        $raporMiniClass = null;
        try {
            $raporAll = $this->raporService->getRaporData($classId);
            $raporMiniClass = $raporAll['class'] ?? null;
            $studentsInRapor = $raporAll['students'] ?? [];
            foreach ($studentsInRapor as $st) {
                if ((int)$st['student_id'] === $studentId) {
                    $raporMiniStudent = $st;
                    break;
                }
            }
        } catch (\Throwable $e) {
            // Ignore rapor mini generation failure if not yet set up
        }

        return response()->json([
            'status' => 'success',
            'data' => [
                'student' => [
                    'id' => $student->id,
                    'nis' => $student->nis,
                    'nisn' => $student->nisn,
                    'name' => $student->full_name,
                    'email' => $user->email,
                    'gender' => $student->gender,
                    'class_id' => $classId,
                    'class_name' => $class ? $class->name : '-',
                    'class_level' => $class ? $class->level : '-',
                    'homeroom_teacher' => $class ? $class->homeroom_teacher_name : '-',
                    'academic_year' => '2026/2027 Ganjil',
                ],
                'academic_summary' => [
                    'average_score' => $averageScore,
                    'total_subjects' => count($assignments),
                    'scored_subjects' => $scoredCount,
                    'passed_subjects' => $passedCount,
                    'need_improvement_subjects' => $needImprovementCount,
                ],
                'subjects' => $subjectRows,
                'conduct_and_attendance' => [
                    'attendance' => [
                        'sakit' => $sakit,
                        'izin' => $izin,
                        'alpa' => $alpa,
                        'total_absent' => $totalAbsence,
                    ],
                    'conduct' => [
                        'total_points' => $totalPoints,
                        'predicate' => $conductPredicate,
                        'violations_count' => count($violations),
                        'violations' => $violations,
                    ],
                ],
                'rapor_mini' => [
                    'class' => $raporMiniClass,
                    'student' => $raporMiniStudent,
                ],
            ],
        ]);
    }
}
