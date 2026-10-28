<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

class AcademicSetupController extends Controller
{
    /**
     * Get all master data needed for academic year setup
     */
    public function getSetupData(): JsonResponse
    {
        $academicYears = DB::table('academic_years')->orderByDesc('id')->get();
        $classes = DB::table('classes')
            ->join('academic_years', 'classes.academic_year_id', '=', 'academic_years.id')
            ->leftJoin('users', 'classes.homeroom_teacher_id', '=', 'users.id')
            ->select(
                'classes.*',
                'academic_years.code as academic_year',
                'academic_years.semester as semester',
                'academic_years.is_active as is_active_year',
                'users.name as homeroom_teacher_name'
            )
            ->orderByDesc('academic_years.code')
            ->orderBy('classes.level')
            ->orderBy('classes.name')
            ->get();

        $studentCounts = DB::table('class_students')
            ->select('class_id', DB::raw('count(*) as count'))
            ->groupBy('class_id')
            ->pluck('count', 'class_id');

        $classes = $classes->map(function ($c) use ($studentCounts) {
            $c->total_students = $studentCounts[$c->id] ?? 0;
            return $c;
        });

        $subjects = DB::table('subjects')->orderBy('name')->get();
        $teachers = DB::table('users')
            ->select('id', 'name', 'email', 'role', 'nip')
            ->orderBy('name')
            ->get();

        $studentsCount = DB::table('students')->count();

        $assignments = DB::table('course_assignments')
            ->join('classes', 'course_assignments.class_id', '=', 'classes.id')
            ->join('subjects', 'course_assignments.subject_id', '=', 'subjects.id')
            ->join('users', 'course_assignments.teacher_id', '=', 'users.id')
            ->select(
                'course_assignments.id',
                'course_assignments.academic_year_id',
                'course_assignments.class_id',
                'classes.name as class_name',
                'course_assignments.subject_id',
                'subjects.name as subject_name',
                'subjects.code as subject_code',
                'course_assignments.teacher_id',
                'users.name as teacher_name',
                'course_assignments.kktp'
            )
            ->orderBy('classes.name')
            ->orderBy('subjects.name')
            ->get();

        return response()->json([
            'status' => 'success',
            'data' => [
                'academic_years' => $academicYears,
                'classes' => $classes,
                'subjects' => $subjects,
                'teachers' => $teachers,
                'assignments' => $assignments,
                'total_students' => $studentsCount,
            ],
        ]);
    }

    /**
     * Store single student and enroll to class
     */
    public function storeStudent(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'nis' => 'required|string|unique:students,nis',
            'nisn' => 'required|string|unique:students,nisn',
            'full_name' => 'required|string',
            'gender' => 'nullable|in:L,P',
            'class_id' => 'required|integer|exists:classes,id',
        ]);

        $studentId = DB::table('students')->insertGetId([
            'nis' => $validated['nis'],
            'nisn' => $validated['nisn'],
            'full_name' => $validated['full_name'],
            'gender' => $validated['gender'] ?? 'L',
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        $nextRoll = (DB::table('class_students')
            ->where('class_id', $validated['class_id'])
            ->max('roll_number') ?? 0) + 1;

        DB::table('class_students')->insert([
            'class_id' => $validated['class_id'],
            'student_id' => $studentId,
            'roll_number' => $nextRoll,
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        $this->reorderClassStudents($validated['class_id'], true);

        return response()->json([
            'status' => 'success',
            'message' => 'Siswa berhasil ditambahkan ke kelas!',
            'data' => [
                'id' => $studentId,
                'full_name' => $validated['full_name'],
                'roll_number' => $nextRoll,
            ],
        ]);
    }

    /**
     * Batch import students into a class (e.g. from Excel/CSV upload or JSON list)
     */
    public function batchImportStudents(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'class_id' => 'required|integer|exists:classes,id',
            'students' => 'required|array|min:1',
            'students.*.nis' => 'required|string',
            'students.*.nisn' => 'required|string',
            'students.*.full_name' => 'required|string',
            'students.*.gender' => 'nullable|string',
        ]);

        $classId = $validated['class_id'];
        $studentsList = $validated['students'];

        $currentRoll = DB::table('class_students')->where('class_id', $classId)->max('roll_number') ?? 0;
        $insertedCount = 0;

        foreach ($studentsList as $st) {
            $existing = DB::table('students')->where('nis', $st['nis'])->first();
            if ($existing) {
                $studentId = $existing->id;
            } else {
                $studentId = DB::table('students')->insertGetId([
                    'nis' => $st['nis'],
                    'nisn' => $st['nisn'],
                    'full_name' => $st['full_name'],
                    'gender' => in_array($st['gender'] ?? '', ['L', 'P']) ? $st['gender'] : 'L',
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
            }

            $alreadyEnrolled = DB::table('class_students')
                ->where('class_id', $classId)
                ->where('student_id', $studentId)
                ->exists();

            if (!$alreadyEnrolled) {
                $currentRoll++;
                DB::table('class_students')->insert([
                    'class_id' => $classId,
                    'student_id' => $studentId,
                    'roll_number' => $currentRoll,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
                $insertedCount++;
            }
        }

        $this->reorderClassStudents($classId, true);

        return response()->json([
            'status' => 'success',
            'message' => "Berhasil mengimpor {$insertedCount} siswa ke dalam kelas!",
            'inserted_count' => $insertedCount,
        ]);
    }

    /**
     * Store new teacher user
     */
    public function storeTeacher(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => 'required|string',
            'email' => 'required|email|unique:users,email',
            'nip' => 'nullable|string',
            'role' => 'required|in:admin,kurikulum,guru,wali_kelas,kepsek',
            'password' => 'nullable|string|min:6',
        ]);

        $userId = DB::table('users')->insertGetId([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'nip' => $validated['nip'] ?? null,
            'role' => $validated['role'],
            'password' => Hash::make($validated['password'] ?? 'password'),
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        return response()->json([
            'status' => 'success',
            'message' => 'Guru/Pengguna baru berhasil didaftarkan!',
            'data' => [
                'id' => $userId,
                'name' => $validated['name'],
                'role' => $validated['role'],
            ],
        ]);
    }

    /**
     * Get default standard KKTP based on class level (Kelas 10: 70, Kelas 11: 71, Kelas 12: 72)
     */
    public static function getDefaultKktpByLevel(?string $level): int
    {
        if (!$level) return 70;
        $clean = strtoupper(trim($level));
        if ($clean === 'X' || $clean === '10') return 70;
        if ($clean === 'XI' || $clean === '11') return 71;
        if ($clean === 'XII' || $clean === '12') return 72;
        return 70;
    }

    /**
     * Plotting: Assign teacher to subject & class
     */
    public function storeAssignment(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'academic_year_id' => 'required|integer|exists:academic_years,id',
            'class_id' => 'required|integer|exists:classes,id',
            'subject_id' => 'required|integer|exists:subjects,id',
            'teacher_id' => 'required|integer|exists:users,id',
            'kktp' => 'nullable|integer|min:50|max:100',
        ]);

        $class = DB::table('classes')->where('id', $validated['class_id'])->first();
        $defaultKktp = self::getDefaultKktpByLevel($class?->level);
        $kktp = $validated['kktp'] ?? $defaultKktp;

        $assignmentId = DB::table('course_assignments')->updateOrInsert(
            [
                'academic_year_id' => $validated['academic_year_id'],
                'class_id' => $validated['class_id'],
                'subject_id' => $validated['subject_id'],
            ],
            [
                'teacher_id' => $validated['teacher_id'],
                'kktp' => $kktp,
                'weight_uh' => 0.70,
                'weight_assignment' => 0.30,
                'weight_tp_daily' => 0.80,
                'weight_block' => 0.20,
                'updated_at' => now(),
            ]
        );

        return response()->json([
            'status' => 'success',
            'message' => 'Penugasan mengajar berhasil disimpan!',
        ]);
    }

    /**
     * Remove course assignment plotting
     */
    public function deleteAssignment(int $id): JsonResponse
    {
        DB::table('course_assignments')->where('id', $id)->delete();

        return response()->json([
            'status' => 'success',
            'message' => 'Penugasan mengajar berhasil dihapus!',
        ]);
    }

    /**
     * Get available students who can be added to this class
     */
    public function getAvailableStudents(int $classId, Request $request): JsonResponse
    {
        $currentEnrolledIds = DB::table('class_students')
            ->where('class_id', $classId)
            ->pluck('student_id');

        $search = $request->query('search');

        $query = DB::table('students')
            ->leftJoin('class_students', 'students.id', '=', 'class_students.student_id')
            ->leftJoin('classes', 'class_students.class_id', '=', 'classes.id')
            ->whereNull('students.deleted_at')
            ->whereNotIn('students.id', $currentEnrolledIds)
            ->select(
                'students.id',
                'students.nis',
                'students.nisn',
                'students.full_name',
                'students.gender',
                'classes.name as current_class_name',
                'classes.id as current_class_id'
            );

        if ($search) {
            $query->where(function ($q) use ($search) {
                $q->where('students.full_name', 'like', "%{$search}%")
                  ->orWhere('students.nis', 'like', "%{$search}%")
                  ->orWhere('students.nisn', 'like', "%{$search}%");
            });
        }

        $available = $query->orderBy('students.full_name')->limit(50)->get();

        return response()->json([
            'status' => 'success',
            'data' => $available,
        ]);
    }

    /**
     * Enroll existing student or create new student into class (Guru & Admin)
     */
    public function enrollOrAddStudent(int $classId, Request $request): JsonResponse
    {
        $class = DB::table('classes')->where('id', $classId)->first();
        if (!$class) {
            return response()->json(['status' => 'error', 'message' => 'Kelas tidak ditemukan.'], 404);
        }

        // Option 1: Existing student ID provided
        if ($request->has('student_id') && $request->filled('student_id')) {
            $studentId = (int)$request->input('student_id');
            $student = DB::table('students')->where('id', $studentId)->whereNull('deleted_at')->first();
            if (!$student) {
                return response()->json(['status' => 'error', 'message' => 'Data siswa tidak ditemukan.'], 404);
            }

            $exists = DB::table('class_students')
                ->where('class_id', $classId)
                ->where('student_id', $studentId)
                ->exists();

            if ($exists) {
                return response()->json(['status' => 'error', 'message' => 'Siswa sudah terdaftar di kelas ini.'], 422);
            }

            if ($request->boolean('transfer', true)) {
                DB::table('class_students')->where('student_id', $studentId)->delete();
            }

            $nextRoll = (DB::table('class_students')->where('class_id', $classId)->max('roll_number') ?? 0) + 1;
            DB::table('class_students')->insert([
                'class_id' => $classId,
                'student_id' => $studentId,
                'roll_number' => $nextRoll,
                'created_at' => now(),
                'updated_at' => now(),
            ]);

            $this->reorderClassStudents($classId, true);

            return response()->json([
                'status' => 'success',
                'message' => "Siswa {$student->full_name} berhasil dimasukkan ke Kelas {$class->name}!",
                'data' => [
                    'student_id' => $studentId,
                    'class_id' => $classId,
                    'roll_number' => $nextRoll,
                ],
            ]);
        }

        // Option 2: New student registration form (or by existing NIS/NISN)
        $nis = $request->input('nis');
        $nisn = $request->input('nisn');
        
        $existingStudent = DB::table('students')
            ->where(function($q) use ($nis, $nisn) {
                if ($nis) $q->where('nis', $nis);
                if ($nisn) $q->orWhere('nisn', $nisn);
            })
            ->whereNull('deleted_at')
            ->first();

        if ($existingStudent) {
            $alreadyInClass = DB::table('class_students')
                ->where('class_id', $classId)
                ->where('student_id', $existingStudent->id)
                ->exists();

            if ($alreadyInClass) {
                return response()->json([
                    'status' => 'error',
                    'message' => "Siswa {$existingStudent->full_name} ({$existingStudent->nis}) sudah ada di Kelas {$class->name}."
                ], 422);
            }

            if ($request->boolean('transfer', true)) {
                DB::table('class_students')->where('student_id', $existingStudent->id)->delete();
            }

            $nextRoll = (DB::table('class_students')->where('class_id', $classId)->max('roll_number') ?? 0) + 1;
            DB::table('class_students')->insert([
                'class_id' => $classId,
                'student_id' => $existingStudent->id,
                'roll_number' => $nextRoll,
                'created_at' => now(),
                'updated_at' => now(),
            ]);

            $this->reorderClassStudents($classId, true);

            return response()->json([
                'status' => 'success',
                'message' => "Siswa {$existingStudent->full_name} berhasil dimasukkan ke Kelas {$class->name}!",
                'data' => [
                    'student_id' => $existingStudent->id,
                    'class_id' => $classId,
                    'roll_number' => $nextRoll,
                ],
            ]);
        }

        $validated = $request->validate([
            'nis' => 'required|string|unique:students,nis',
            'nisn' => 'required|string|unique:students,nisn',
            'full_name' => 'required|string',
            'gender' => 'nullable|in:L,P',
        ]);

        $studentId = DB::table('students')->insertGetId([
            'nis' => $validated['nis'],
            'nisn' => $validated['nisn'],
            'full_name' => $validated['full_name'],
            'gender' => $validated['gender'] ?? 'L',
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        $nextRoll = (DB::table('class_students')->where('class_id', $classId)->max('roll_number') ?? 0) + 1;
        DB::table('class_students')->insert([
            'class_id' => $classId,
            'student_id' => $studentId,
            'roll_number' => $nextRoll,
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        $this->reorderClassStudents($classId, true);

        return response()->json([
            'status' => 'success',
            'message' => "Siswa baru {$validated['full_name']} berhasil didaftarkan dan dimasukkan ke Kelas {$class->name}!",
            'data' => [
                'student_id' => $studentId,
                'class_id' => $classId,
                'roll_number' => $nextRoll,
            ],
        ]);
    }

    /**
     * Assign or change homeroom teacher for a specific class
     */
    public function updateHomeroomTeacher(int $classId, Request $request): JsonResponse
    {
        $validated = $request->validate([
            'homeroom_teacher_id' => 'nullable|integer|exists:users,id',
        ]);

        $teacherId = $validated['homeroom_teacher_id'] ?? null;

        DB::table('classes')->where('id', $classId)->update([
            'homeroom_teacher_id' => $teacherId,
            'updated_at' => now(),
        ]);

        $teacherName = $teacherId ? DB::table('users')->where('id', $teacherId)->value('name') : null;
        $className = DB::table('classes')->where('id', $classId)->value('name');

        return response()->json([
            'status' => 'success',
            'message' => $teacherName 
                ? "Berhasil menetapkan {$teacherName} sebagai Wali Kelas {$className}!"
                : "Wali kelas untuk Kelas {$className} berhasil dikosongkan.",
            'data' => [
                'class_id' => $classId,
                'homeroom_teacher_id' => $teacherId,
                'homeroom_teacher_name' => $teacherName,
            ],
        ]);
    }

    /**
     * Batch assign homeroom teachers for multiple classes
     */
    public function batchUpdateHomeroom(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'assignments' => 'required|array|min:1',
            'assignments.*.class_id' => 'required|integer|exists:classes,id',
            'assignments.*.homeroom_teacher_id' => 'nullable|integer|exists:users,id',
        ]);

        $count = 0;
        DB::transaction(function () use ($validated, &$count) {
            foreach ($validated['assignments'] as $item) {
                DB::table('classes')->where('id', $item['class_id'])->update([
                    'homeroom_teacher_id' => $item['homeroom_teacher_id'] ?? null,
                    'updated_at' => now(),
                ]);
                $count++;
            }
        });

        return response()->json([
            'status' => 'success',
            'message' => "Berhasil memperbarui data Wali Kelas untuk {$count} rombel!",
            'updated_count' => $count,
        ]);
    }

    /**
     * Get curriculum (subjects & teacher assignments) for a specific class
     */
    public function getClassCurriculum(int $classId): JsonResponse
    {
        $class = DB::table('classes')->where('id', $classId)->first();
        if (!$class) {
            return response()->json(['status' => 'error', 'message' => 'Kelas tidak ditemukan'], 404);
        }

        $allSubjects = DB::table('subjects')->orderBy('name')->get();
        $allTeachers = DB::table('users')
            ->select('id', 'name', 'nip', 'role')
            ->orderBy('name')
            ->get();

        $currentAssignments = DB::table('course_assignments')
            ->leftJoin('users', 'course_assignments.teacher_id', '=', 'users.id')
            ->leftJoin('subjects', 'course_assignments.subject_id', '=', 'subjects.id')
            ->where('course_assignments.class_id', $classId)
            ->select(
                'course_assignments.id as assignment_id',
                'course_assignments.subject_id',
                'subjects.name as subject_name',
                'subjects.code as subject_code',
                'subjects.default_kktp',
                'course_assignments.teacher_id',
                'users.name as teacher_name',
                'course_assignments.kktp'
            )
            ->orderBy('subjects.name')
            ->get();

        $assignedSubjectIds = $currentAssignments->pluck('subject_id')->toArray();

        return response()->json([
            'status' => 'success',
            'data' => [
                'class' => $class,
                'all_subjects' => $allSubjects,
                'all_teachers' => $allTeachers,
                'assigned_subject_ids' => $assignedSubjectIds,
                'assignments' => $currentAssignments,
            ],
        ]);
    }

    /**
     * Sync subjects for a class (Step 2: Pilih mapel apa saja untuk kelas ini)
     */
    public function syncClassSubjects(int $classId, Request $request): JsonResponse
    {
        $validated = $request->validate([
            'subject_ids' => 'present|array',
            'subject_ids.*' => 'integer|exists:subjects,id',
        ]);

        $class = DB::table('classes')->where('id', $classId)->first();
        if (!$class) {
            return response()->json(['status' => 'error', 'message' => 'Kelas tidak ditemukan'], 404);
        }

        $academicYearId = $class->academic_year_id ?? 1;
        $subjectIds = $validated['subject_ids'];

        $existingAssignments = DB::table('course_assignments')
            ->where('class_id', $classId)
            ->get();

        $existingSubjectIds = $existingAssignments->pluck('subject_id')->toArray();

        // Add new subjects
        $class = DB::table('classes')->where('id', $classId)->first();
        $levelDefaultKktp = self::getDefaultKktpByLevel($class?->level);

        $toAdd = array_diff($subjectIds, $existingSubjectIds);
        foreach ($toAdd as $subId) {
            $defaultKktp = DB::table('subjects')->where('id', $subId)->value('default_kktp') ?? $levelDefaultKktp;
            DB::table('course_assignments')->insert([
                'academic_year_id' => $academicYearId,
                'class_id' => $classId,
                'subject_id' => $subId,
                'teacher_id' => null,
                'kktp' => $defaultKktp,
                'weight_uh' => 0.70,
                'weight_assignment' => 0.30,
                'weight_tp_daily' => 0.80,
                'weight_block' => 0.20,
                'created_at' => now(),
                'updated_at' => now(),
            ]);
        }

        // Remove unselected subjects
        $toRemove = array_diff($existingSubjectIds, $subjectIds);
        if (!empty($toRemove)) {
            DB::table('course_assignments')
                ->where('class_id', $classId)
                ->whereIn('subject_id', $toRemove)
                ->delete();
        }

        return response()->json([
            'status' => 'success',
            'message' => "Berhasil memperbarui daftar mapel untuk Kelas {$class->name} (" . count($subjectIds) . " mapel aktif)!",
            'active_count' => count($subjectIds),
        ]);
    }

    /**
     * Batch assign teachers and KKTP to subjects in a class (Step 3: Plot guru pengampu)
     */
    public function batchAssignClassTeachers(int $classId, Request $request): JsonResponse
    {
        $validated = $request->validate([
            'assignments' => 'required|array',
            'assignments.*.subject_id' => 'required|integer|exists:subjects,id',
            'assignments.*.teacher_id' => 'nullable|integer|exists:users,id',
            'assignments.*.kktp' => 'nullable|integer|min:50|max:100',
        ]);

        $class = DB::table('classes')->where('id', $classId)->first();
        if (!$class) {
            return response()->json(['status' => 'error', 'message' => 'Kelas tidak ditemukan'], 404);
        }

        $academicYearId = $class->academic_year_id ?? 1;
        $levelDefaultKktp = self::getDefaultKktpByLevel($class->level);
        $updatedCount = 0;

        DB::transaction(function () use ($validated, $classId, $academicYearId, $levelDefaultKktp, &$updatedCount) {
            foreach ($validated['assignments'] as $item) {
                $subId = $item['subject_id'];
                $teacherId = $item['teacher_id'] ?? null;
                $kktp = $item['kktp'] ?? $levelDefaultKktp;

                DB::table('course_assignments')->updateOrInsert(
                    [
                        'academic_year_id' => $academicYearId,
                        'class_id' => $classId,
                        'subject_id' => $subId,
                    ],
                    [
                        'teacher_id' => $teacherId,
                        'kktp' => $kktp,
                        'updated_at' => now(),
                    ]
                );
                $updatedCount++;
            }
        });

        return response()->json([
            'status' => 'success',
            'message' => "Berhasil menyimpan plotting guru pengampu untuk {$updatedCount} mapel di Kelas {$class->name}!",
            'updated_count' => $updatedCount,
        ]);
    }

    /**
     * Helper to re-index roll numbers for a class alphabetically
     */
    protected function reorderClassStudents(int $classId, bool $alphabetical = true): int
    {
        $query = DB::table('class_students')
            ->join('students', 'class_students.student_id', '=', 'students.id')
            ->where('class_students.class_id', $classId)
            ->whereNull('students.deleted_at')
            ->select('class_students.id');

        if ($alphabetical) {
            $query->orderBy('students.full_name', 'asc');
        } else {
            $query->orderBy('class_students.roll_number', 'asc');
        }

        $rows = $query->get();
        foreach ($rows as $idx => $row) {
            DB::table('class_students')
                ->where('id', $row->id)
                ->update(['roll_number' => $idx + 1]);
        }

        return count($rows);
    }
}
