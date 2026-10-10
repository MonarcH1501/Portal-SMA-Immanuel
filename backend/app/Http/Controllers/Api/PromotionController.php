<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class PromotionController extends Controller
{
    /**
     * Get summary of students per level for promotion wizard
     */
    public function getSummary(): JsonResponse
    {
        $classes = DB::table('classes')
            ->leftJoin('users', 'classes.homeroom_teacher_id', '=', 'users.id')
            ->select('classes.*', 'users.name as homeroom_teacher_name')
            ->orderBy('classes.level')
            ->orderBy('classes.name')
            ->get();

        $assignmentsByClass = DB::table('course_assignments')
            ->join('subjects', 'course_assignments.subject_id', '=', 'subjects.id')
            ->select('course_assignments.class_id', 'subjects.id as subject_id', 'subjects.code', 'subjects.name')
            ->orderBy('subjects.name')
            ->get()
            ->groupBy('class_id');

        $classDetails = [];
        foreach ($classes as $c) {
            $studentCount = DB::table('class_students')->where('class_id', $c->id)->count();
            $classSubs = $assignmentsByClass->get($c->id, collect());
            $subjectCodes = $classSubs->pluck('code')->toArray();
            $subjectNames = $classSubs->pluck('name')->toArray();

            $classDetails[] = [
                'id' => $c->id,
                'name' => $c->name,
                'level' => $c->level,
                'unit' => $c->unit,
                'jurusan' => $c->jurusan ?? 'Umum / Kurnas',
                'academic_year_id' => $c->academic_year_id,
                'homeroom_teacher_id' => $c->homeroom_teacher_id,
                'homeroom_teacher_name' => $c->homeroom_teacher_name,
                'student_count' => $studentCount,
                'subject_count' => $classSubs->count(),
                'subject_codes' => $subjectCodes,
                'subject_names' => $subjectNames,
            ];
        }

        $graduatedCount = DB::table('students')->where('status', 'lulus')->count();
        $totalActive = DB::table('students')->where('status', 'aktif')->count();

        return response()->json([
            'status' => 'success',
            'data' => [
                'classes' => $classDetails,
                'total_active' => $totalActive,
                'graduated_count' => $graduatedCount,
            ],
        ]);
    }

    /**
     * Process graduation for all Grade XII classes
     */
    public function graduateTwelfthGrade(): JsonResponse
    {
        $twelfthClasses = DB::table('classes')->where('level', 'XII')->pluck('id');

        $studentIds = DB::table('class_students')
            ->whereIn('class_id', $twelfthClasses)
            ->pluck('student_id');

        $updated = DB::table('students')
            ->whereIn('id', $studentIds)
            ->update([
                'status' => 'lulus',
                'updated_at' => now(),
            ]);

        // Clear twelfth grade enrollments so classes can receive promoted eleventh graders
        DB::table('class_students')
            ->whereIn('class_id', $twelfthClasses)
            ->delete();

        return response()->json([
            'status' => 'success',
            'message' => "Selamat! Sebanyak {$updated} siswa kelas XII telah berhasil diproses LULUS (Alumni).",
            'graduated_count' => $updated,
        ]);
    }

    /**
     * Promote a class from X -> XI or XI -> XII
     */
    public function promoteClass(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'source_class_id' => 'required|integer|exists:classes,id',
            'target_class_id' => 'required|integer|exists:classes,id',
            'student_ids' => 'required|array|min:1',
            'student_ids.*' => 'integer|exists:students,id',
        ]);

        $sourceClassId = $validated['source_class_id'];
        $targetClassId = $validated['target_class_id'];
        $studentIds = $validated['student_ids'];

        $currentRoll = DB::table('class_students')->where('class_id', $targetClassId)->max('roll_number') ?? 0;
        $promotedCount = 0;

        foreach ($studentIds as $sid) {
            // Remove from source class
            DB::table('class_students')
                ->where('class_id', $sourceClassId)
                ->where('student_id', $sid)
                ->delete();

            $alreadyEnrolled = DB::table('class_students')
                ->where('class_id', $targetClassId)
                ->where('student_id', $sid)
                ->exists();

            if (!$alreadyEnrolled) {
                $currentRoll++;
                DB::table('class_students')->insert([
                    'class_id' => $targetClassId,
                    'student_id' => $sid,
                    'roll_number' => $currentRoll,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
                $promotedCount++;
            }
        }

        $sourceClass = DB::table('classes')->where('id', $sourceClassId)->value('name');
        $targetClass = DB::table('classes')->where('id', $targetClassId)->value('name');

        return response()->json([
            'status' => 'success',
            'message' => "Berhasil menaikkan {$promotedCount} siswa dari kelas {$sourceClass} ke kelas {$targetClass}!",
            'promoted_count' => $promotedCount,
        ]);
    }

    /**
     * Get students in a specific class for promotion checklist
     */
    public function getClassStudents(int $classId): JsonResponse
    {
        $students = DB::table('class_students')
            ->join('students', 'class_students.student_id', '=', 'students.id')
            ->where('class_students.class_id', $classId)
            ->where('students.status', 'aktif')
            ->orderBy('class_students.roll_number')
            ->select('students.id', 'students.nis', 'students.nisn', 'students.full_name', 'students.gender', 'class_students.roll_number')
            ->get();

        return response()->json([
            'status' => 'success',
            'data' => $students,
        ]);
    }

    /**
     * Distribute students from Grade 10 to different Grade 11 elective classes (Kurikulum Merdeka Peminatan)
     */
    public function distributeElectives(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'distributions' => 'required|array|min:1',
            'distributions.*.student_id' => 'required|integer|exists:students,id',
            'distributions.*.target_class_id' => 'required|integer|exists:classes,id',
            'source_class_id' => 'nullable|integer|exists:classes,id',
        ]);

        $distributions = $validated['distributions'];
        $sourceClassId = $validated['source_class_id'] ?? null;

        $targetCounts = [];
        $movedCount = 0;

        DB::transaction(function () use ($distributions, $sourceClassId, &$targetCounts, &$movedCount) {
            foreach ($distributions as $item) {
                $studentId = $item['student_id'];
                $targetClassId = $item['target_class_id'];

                // Remove from source class or any existing class_students
                if ($sourceClassId) {
                    DB::table('class_students')
                        ->where('class_id', $sourceClassId)
                        ->where('student_id', $studentId)
                        ->delete();
                } else {
                    DB::table('class_students')
                        ->where('student_id', $studentId)
                        ->delete();
                }

                $maxRoll = DB::table('class_students')
                    ->where('class_id', $targetClassId)
                    ->max('roll_number') ?? 0;

                DB::table('class_students')->insert([
                    'class_id' => $targetClassId,
                    'student_id' => $studentId,
                    'roll_number' => $maxRoll + 1,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);

                $movedCount++;
                $targetCounts[$targetClassId] = ($targetCounts[$targetClassId] ?? 0) + 1;
            }
        });

        return response()->json([
            'status' => 'success',
            'message' => "Berhasil memetakan {$movedCount} siswa ke kelas peminatan tujuan!",
            'moved_count' => $movedCount,
            'target_breakdown' => $targetCounts,
        ]);
    }

    /**
     * 1-Click batch rollover from Grade 11 to Grade 12 (cohorts stay together)
     */
    public function rolloverBatch(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'pairs' => 'required|array|min:1',
            'pairs.*.source_class_id' => 'required|integer|exists:classes,id',
            'pairs.*.target_class_id' => 'required|integer|exists:classes,id',
        ]);

        $totalRolledOver = 0;
        $classCount = 0;

        DB::transaction(function () use ($validated, &$totalRolledOver, &$classCount) {
            foreach ($validated['pairs'] as $pair) {
                $sourceId = $pair['source_class_id'];
                $targetId = $pair['target_class_id'];

                $students = DB::table('class_students')
                    ->join('students', 'class_students.student_id', '=', 'students.id')
                    ->where('class_students.class_id', $sourceId)
                    ->where('students.status', 'aktif')
                    ->orderBy('class_students.roll_number')
                    ->select('students.id as student_id', 'class_students.roll_number')
                    ->get();

                if ($students->isEmpty()) {
                    continue;
                }

                // Delete enrollments from source class
                DB::table('class_students')->where('class_id', $sourceId)->delete();

                // Insert into target class
                $newRoll = 0;
                foreach ($students as $st) {
                    $newRoll++;
                    DB::table('class_students')->insert([
                        'class_id' => $targetId,
                        'student_id' => $st->student_id,
                        'roll_number' => $newRoll,
                        'created_at' => now(),
                        'updated_at' => now(),
                    ]);
                    $totalRolledOver++;
                }
                $classCount++;
            }
        });

        return response()->json([
            'status' => 'success',
            'message' => "Sukses melakukan rollover untuk {$classCount} kelas ({$totalRolledOver} siswa) naik dari Kelas XI ke Kelas XII!",
            'total_students' => $totalRolledOver,
            'classes_count' => $classCount,
        ]);
    }
}
