<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Student;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

class MasterDataController extends Controller
{
    /**
     * Helper to verify if the requesting user has the super admin role
     */
    protected function isUserSuperAdmin(Request $request): bool
    {
        $userId = $request->header('X-User-Id');
        if ($userId) {
            $user = User::find($userId);
            if ($user) {
                return in_array($user->role, ['super_admin', 'admin']);
            }
        }

        $roleHeader = $request->header('X-User-Role');
        if ($roleHeader) {
            return in_array($roleHeader, ['super_admin', 'admin']);
        }

        return false;
    }

    /**
     * Backward-compatible helper for admin checks (including Waka Kurikulum and TU Admin)
     */
    protected function isUserAdmin(Request $request): bool
    {
        $userId = $request->header('X-User-Id');
        if ($userId) {
            $user = User::find($userId);
            if ($user) {
                return in_array($user->role, ['super_admin', 'admin', 'waka_kurikulum', 'kurikulum']);
            }
        }

        $roleHeader = $request->header('X-User-Role');
        if ($roleHeader) {
            return in_array($roleHeader, ['super_admin', 'admin', 'waka_kurikulum', 'kurikulum']);
        }

        return false;
    }

    /**
     * Get complete Master Data overview for Super Admin dashboard
     */
    public function getOverview(): JsonResponse
    {
        $totalStudents = DB::table('students')->whereNull('deleted_at')->count();
        $maleStudents = DB::table('students')->whereNull('deleted_at')->where('gender', 'L')->count();
        $femaleStudents = DB::table('students')->whereNull('deleted_at')->where('gender', 'P')->count();
        $trashedStudents = DB::table('students')->whereNotNull('deleted_at')->count();

        $totalTeachers = DB::table('users')->count();
        $totalSubjects = DB::table('subjects')->count();
        $totalClasses = DB::table('classes')->count();
        $totalAssignments = DB::table('course_assignments')->count();

        $academicYear = DB::table('academic_years')->where('is_active', true)->first()
            ?? DB::table('academic_years')->orderByDesc('id')->first();

        // Users / Teachers list
        $users = DB::table('users')
            ->select('id', 'name', 'email', 'nip', 'role', 'created_at')
            ->orderBy('name')
            ->get();

        // Subjects list with assignment count
        $subjects = DB::table('subjects')
            ->leftJoin('course_assignments', 'subjects.id', '=', 'course_assignments.subject_id')
            ->select(
                'subjects.id',
                'subjects.code',
                'subjects.name',
                'subjects.default_kktp',
                DB::raw('COUNT(course_assignments.id) as total_assignments')
            )
            ->groupBy('subjects.id', 'subjects.code', 'subjects.name', 'subjects.default_kktp')
            ->orderBy('subjects.name')
            ->get();

        // Classes list with homeroom teacher and student count
        $classes = DB::table('classes')
            ->leftJoin('users', 'classes.homeroom_teacher_id', '=', 'users.id')
            ->leftJoin('class_students', 'classes.id', '=', 'class_students.class_id')
            ->select(
                'classes.id',
                'classes.academic_year_id',
                'classes.name',
                'classes.level',
                'classes.unit',
                'classes.jurusan',
                'classes.homeroom_teacher_id',
                'users.name as homeroom_teacher_name',
                DB::raw('COUNT(class_students.id) as total_students')
            )
            ->groupBy(
                'classes.id',
                'classes.academic_year_id',
                'classes.name',
                'classes.level',
                'classes.unit',
                'classes.jurusan',
                'classes.homeroom_teacher_id',
                'users.name'
            )
            ->orderBy('classes.name')
            ->get();

        return response()->json([
            'status' => 'success',
            'data' => [
                'stats' => [
                    'total_students' => $totalStudents,
                    'male_students' => $maleStudents,
                    'female_students' => $femaleStudents,
                    'trashed_students' => $trashedStudents,
                    'total_users' => $totalTeachers,
                    'total_subjects' => $totalSubjects,
                    'total_classes' => $totalClasses,
                    'total_assignments' => $totalAssignments,
                    'active_academic_year' => $academicYear ? "{$academicYear->code} ({$academicYear->semester})" : '2026/2027 Ganjil',
                ],
                'users' => $users,
                'subjects' => $subjects,
                'classes' => $classes,
            ],
        ]);
    }

    /**
     * Get paginated or filtered list of students
     */
    public function getStudents(Request $request): JsonResponse
    {
        $search = $request->query('search');
        $classId = $request->query('class_id');
        $trashed = $request->query('trashed') === 'true' || $request->query('status') === 'trashed';
        $page = max(1, (int) $request->query('page', 1));
        $limit = min(200, max(1, (int) $request->query('limit', 10)));
        $offset = ($page - 1) * $limit;

        $query = DB::table('students')
            ->leftJoin('class_students', 'students.id', '=', 'class_students.student_id')
            ->leftJoin('classes', 'class_students.class_id', '=', 'classes.id')
            ->select(
                'students.id',
                'students.nis',
                'students.nisn',
                'students.full_name',
                'students.gender',
                'students.status',
                'students.deleted_at',
                'classes.id as class_id',
                'classes.name as class_name',
                'class_students.roll_number'
            );

        if ($trashed) {
            $query->whereNotNull('students.deleted_at');
        } else {
            $query->whereNull('students.deleted_at');
        }

        if ($search) {
            $query->where(function ($q) use ($search) {
                $q->where('students.full_name', 'like', "%{$search}%")
                    ->orWhere('students.nis', 'like', "%{$search}%")
                    ->orWhere('students.nisn', 'like', "%{$search}%");
            });
        }

        if ($classId) {
            $query->where('class_students.class_id', $classId);
        }

        $total = $query->count();
        $students = $query->orderBy('classes.name')
            ->orderBy('class_students.roll_number')
            ->orderBy('students.full_name', 'asc')
            ->offset($offset)
            ->limit($limit)
            ->get();

        return response()->json([
            'status' => 'success',
            'data' => [
                'total' => $total,
                'page' => $page,
                'limit' => $limit,
                'students' => $students,
            ],
        ]);
    }

    /**
     * Update assignment KKM / Kesepakatan KKM
     */
    public function updateAssignmentKkm(Request $request, int $id): JsonResponse
    {
        $validated = $request->validate([
            'kkm' => 'required|integer|min:50|max:100',
        ]);

        $affected = DB::table('course_assignments')
            ->where('id', $id)
            ->update([
                'kktp' => $validated['kkm'],
                'updated_at' => now(),
            ]);

        if (!$affected) {
            return response()->json([
                'status' => 'error',
                'message' => 'Penugasan tidak ditemukan.',
            ], 404);
        }

        return response()->json([
            'status' => 'success',
            'message' => 'Kesepakatan KKM berhasil disimpan!',
            'data' => [
                'assignment_id' => $id,
                'kkm' => $validated['kkm'],
            ],
        ]);
    }

    // ==========================================
    // USER / GURU MANAGEMENT
    // ==========================================

    public function storeUser(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email',
            'nip' => 'nullable|string|max:50',
            'role' => 'required|in:super_admin,admin,waka_kurikulum,waka_kesiswaan,kurikulum,guru,wali_kelas,kepsek,guru_piket,sekretaris,siswa',
            'password' => 'nullable|string|min:6',
        ]);

        $studentId = null;
        if ($validated['role'] === 'siswa' && !empty($validated['nip'])) {
            $student = DB::table('students')
                ->where('nis', $validated['nip'])
                ->orWhere('nis', preg_replace('/^(\d{2})(\d{4})$/', '$1-$2', $validated['nip']))
                ->first();
            if ($student) {
                $studentId = $student->id;
            }
        }

        $userId = DB::table('users')->insertGetId([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'nip' => $validated['nip'] ?? null,
            'role' => $validated['role'],
            'student_id' => $studentId,
            'password' => Hash::make($validated['password'] ?? 'password'),
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        return response()->json([
            'status' => 'success',
            'message' => 'Pengguna baru berhasil ditambahkan!',
            'data' => ['id' => $userId],
        ]);
    }

    public function updateUser(Request $request, int $id): JsonResponse
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => "required|email|unique:users,email,{$id}",
            'nip' => 'nullable|string|max:50',
            'role' => 'required|in:super_admin,admin,waka_kurikulum,waka_kesiswaan,kurikulum,guru,wali_kelas,kepsek,guru_piket,sekretaris,siswa',
            'password' => 'nullable|string|min:6',
        ]);

        $updateData = [
            'name' => $validated['name'],
            'email' => $validated['email'],
            'nip' => $validated['nip'] ?? null,
            'role' => $validated['role'],
            'updated_at' => now(),
        ];

        if ($validated['role'] === 'siswa' && !empty($validated['nip'])) {
            $student = DB::table('students')
                ->where('nis', $validated['nip'])
                ->orWhere('nis', preg_replace('/^(\d{2})(\d{4})$/', '$1-$2', $validated['nip']))
                ->first();
            if ($student) {
                $updateData['student_id'] = $student->id;
            }
        }

        if (!empty($validated['password'])) {
            $updateData['password'] = Hash::make($validated['password']);
        }

        DB::table('users')->where('id', $id)->update($updateData);

        return response()->json([
            'status' => 'success',
            'message' => 'Data pengguna berhasil diperbarui!',
        ]);
    }

    public function deleteUser(int $id, Request $request): JsonResponse
    {
        if (!$this->isUserSuperAdmin($request)) {
            return response()->json([
                'status' => 'error',
                'message' => 'Akses ditolak: Hanya Super Admin yang berhak menghapus akun pengguna.',
            ], 403);
        }

        $user = DB::table('users')->where('id', $id)->first();
        if (!$user) {
            return response()->json(['status' => 'error', 'message' => 'Pengguna tidak ditemukan.'], 404);
        }

        if (in_array($user->role, ['super_admin', 'admin']) && DB::table('users')->whereIn('role', ['super_admin', 'admin'])->count() <= 1) {
            return response()->json([
                'status' => 'error',
                'message' => 'Tidak dapat menghapus satu-satunya akun Super Administrator!',
            ], 422);
        }

        DB::table('users')->where('id', $id)->delete();

        return response()->json([
            'status' => 'success',
            'message' => 'Pengguna berhasil dihapus.',
        ]);
    }

    // ==========================================
    // SUBJECT (MATA PELAJARAN) MANAGEMENT
    // ==========================================

    public function storeSubject(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'code' => 'required|string|max:20|unique:subjects,code',
            'name' => 'required|string|max:255',
            'default_kktp' => 'required|integer|min:50|max:100',
        ]);

        $subjectId = DB::table('subjects')->insertGetId([
            'code' => strtoupper($validated['code']),
            'name' => $validated['name'],
            'default_kktp' => $validated['default_kktp'],
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        return response()->json([
            'status' => 'success',
            'message' => 'Mata pelajaran baru berhasil ditambahkan!',
            'data' => ['id' => $subjectId],
        ]);
    }

    public function updateSubject(Request $request, int $id): JsonResponse
    {
        $validated = $request->validate([
            'code' => "required|string|max:20|unique:subjects,code,{$id}",
            'name' => 'required|string|max:255',
            'default_kktp' => 'required|integer|min:50|max:100',
        ]);

        DB::table('subjects')->where('id', $id)->update([
            'code' => strtoupper($validated['code']),
            'name' => $validated['name'],
            'default_kktp' => $validated['default_kktp'],
            'updated_at' => now(),
        ]);

        return response()->json([
            'status' => 'success',
            'message' => 'Mata pelajaran berhasil diperbarui!',
        ]);
    }

    public function deleteSubject(int $id): JsonResponse
    {
        DB::table('subjects')->where('id', $id)->delete();

        return response()->json([
            'status' => 'success',
            'message' => 'Mata pelajaran berhasil dihapus.',
        ]);
    }

    // ==========================================
    // CLASS (ROMBEL) MANAGEMENT
    // ==========================================

    public function storeClass(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => 'required|string|max:50',
            'level' => 'required|in:X,XI,XII',
            'academic_year_id' => 'nullable|integer|exists:academic_years,id',
            'unit' => 'nullable|string|max:50',
            'jurusan' => 'nullable|string|max:50',
            'homeroom_teacher_id' => 'nullable|integer|exists:users,id',
        ]);

        $activeYear = DB::table('academic_years')->where('is_active', true)->first();
        $academicYearId = $validated['academic_year_id'] ?? ($activeYear ? $activeYear->id : 1);

        $classId = DB::table('classes')->insertGetId([
            'academic_year_id' => $academicYearId,
            'name' => $validated['name'],
            'level' => $validated['level'],
            'unit' => $validated['unit'] ?? 'Reguler',
            'jurusan' => $validated['jurusan'] ?? 'Umum / Kurnas',
            'homeroom_teacher_id' => $validated['homeroom_teacher_id'] ?? null,
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        return response()->json([
            'status' => 'success',
            'message' => 'Kelas baru berhasil ditambahkan!',
            'data' => ['id' => $classId],
        ]);
    }

    public function updateClass(Request $request, int $id): JsonResponse
    {
        $validated = $request->validate([
            'name' => 'required|string|max:50',
            'level' => 'required|in:X,XI,XII',
            'academic_year_id' => 'nullable|integer|exists:academic_years,id',
            'unit' => 'nullable|string|max:50',
            'jurusan' => 'nullable|string|max:50',
            'homeroom_teacher_id' => 'nullable|integer|exists:users,id',
        ]);

        $updateData = [
            'name' => $validated['name'],
            'level' => $validated['level'],
            'unit' => $validated['unit'] ?? 'Reguler',
            'jurusan' => $validated['jurusan'] ?? 'Umum / Kurnas',
            'homeroom_teacher_id' => $validated['homeroom_teacher_id'] ?? null,
            'updated_at' => now(),
        ];

        if (!empty($validated['academic_year_id'])) {
            $updateData['academic_year_id'] = $validated['academic_year_id'];
        }

        DB::table('classes')->where('id', $id)->update($updateData);

        return response()->json([
            'status' => 'success',
            'message' => 'Data Kelas berhasil diperbarui!',
        ]);
    }

    public function deleteClass(int $id): JsonResponse
    {
        DB::table('classes')->where('id', $id)->delete();

        return response()->json([
            'status' => 'success',
            'message' => 'Kelas berhasil dihapus.',
        ]);
    }

    // ==========================================
    // STUDENT MANAGEMENT
    // ==========================================

    public function updateStudent(Request $request, int $id): JsonResponse
    {
        $validated = $request->validate([
            'nis' => "required|string|unique:students,nis,{$id}",
            'nisn' => "required|string|unique:students,nisn,{$id}",
            'full_name' => 'required|string|max:255',
            'gender' => 'required|in:L,P',
            'class_id' => 'nullable|integer|exists:classes,id',
        ]);

        DB::table('students')->where('id', $id)->update([
            'nis' => $validated['nis'],
            'nisn' => $validated['nisn'],
            'full_name' => $validated['full_name'],
            'gender' => $validated['gender'],
            'updated_at' => now(),
        ]);

        if (isset($validated['class_id'])) {
            $currentClassStudent = DB::table('class_students')->where('student_id', $id)->first();
            if ($currentClassStudent) {
                if ($currentClassStudent->class_id !== $validated['class_id']) {
                    $oldClassId = $currentClassStudent->class_id;
                    $nextRoll = (DB::table('class_students')->where('class_id', $validated['class_id'])->max('roll_number') ?? 0) + 1;
                    DB::table('class_students')->where('student_id', $id)->update([
                        'class_id' => $validated['class_id'],
                        'roll_number' => $nextRoll,
                        'updated_at' => now(),
                    ]);
                    $this->reorderClassStudents($validated['class_id'], true);
                    $this->reorderClassStudents($oldClassId, true);
                } else {
                    $this->reorderClassStudents($validated['class_id'], true);
                }
            } else {
                $nextRoll = (DB::table('class_students')->where('class_id', $validated['class_id'])->max('roll_number') ?? 0) + 1;
                DB::table('class_students')->insert([
                    'class_id' => $validated['class_id'],
                    'student_id' => $id,
                    'roll_number' => $nextRoll,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
                $this->reorderClassStudents($validated['class_id'], true);
            }
        } else {
            // If name changed, reorder their existing class if any
            $currentClassStudent = DB::table('class_students')->where('student_id', $id)->first();
            if ($currentClassStudent) {
                $this->reorderClassStudents($currentClassStudent->class_id, true);
            }
        }

        return response()->json([
            'status' => 'success',
            'message' => 'Data siswa berhasil diperbarui!',
        ]);
    }

    /**
     * Soft Delete Student from System (Admin Only)
     */
    public function deleteStudent(int $id, Request $request): JsonResponse
    {
        if (!$this->isUserAdmin($request)) {
            return response()->json([
                'status' => 'error',
                'message' => 'Akses ditolak: Hanya Administrator yang berhak menghapus data master siswa dari sistem. Guru hanya diperbolehkan mengeluarkan siswa dari kelas.',
            ], 403);
        }

        $student = Student::find($id);
        if (!$student) {
            return response()->json([
                'status' => 'error',
                'message' => 'Data siswa tidak ditemukan atau sudah dihapus.',
            ], 404);
        }

        $studentName = $student->full_name;

        // Perform Soft Delete
        $student->delete();

        // Also remove enrollment from current class
        DB::table('class_students')->where('student_id', $id)->delete();

        return response()->json([
            'status' => 'success',
            'message' => "Data siswa {$studentName} berhasil dihapus (soft delete) dan dipindahkan ke tong sampah.",
            'data' => [
                'id' => $id,
                'full_name' => $studentName,
                'is_deleted' => true,
            ],
        ]);
    }

    /**
     * Restore Soft Deleted Student (Admin Only)
     */
    public function restoreStudent(int $id, Request $request): JsonResponse
    {
        if (!$this->isUserAdmin($request)) {
            return response()->json([
                'status' => 'error',
                'message' => 'Akses ditolak: Hanya Administrator yang berhak memulihkan data siswa.',
            ], 403);
        }

        $student = Student::onlyTrashed()->find($id);
        if (!$student) {
            return response()->json([
                'status' => 'error',
                'message' => 'Data siswa tidak ditemukan di tong sampah atau sudah aktif.',
            ], 404);
        }

        $student->restore();

        return response()->json([
            'status' => 'success',
            'message' => "Data siswa {$student->full_name} berhasil dipulihkan dari tong sampah!",
            'data' => [
                'id' => $student->id,
                'full_name' => $student->full_name,
            ],
        ]);
    }

    /**
     * Permanent Force Delete Student (Admin Only)
     */
    public function forceDeleteStudent(int $id, Request $request): JsonResponse
    {
        if (!$this->isUserAdmin($request)) {
            return response()->json([
                'status' => 'error',
                'message' => 'Akses ditolak: Hanya Administrator yang berhak menghapus data siswa secara permanen.',
            ], 403);
        }

        $student = Student::withTrashed()->find($id);
        if (!$student) {
            return response()->json([
                'status' => 'error',
                'message' => 'Data siswa tidak ditemukan.',
            ], 404);
        }

        $studentName = $student->full_name;

        // Cascade delete relations
        DB::table('class_students')->where('student_id', $id)->delete();
        DB::table('assessment_scores')->where('student_id', $id)->delete();
        DB::table('student_course_grades')->where('student_id', $id)->delete();

        $student->forceDelete();

        return response()->json([
            'status' => 'success',
            'message' => "Data siswa {$studentName} telah dihapus secara permanen dari sistem.",
        ]);
    }

    /**
     * Remove Student from Class Only (Guru & Admin)
     * This does NOT delete the student from the master database!
     */
    public function removeStudentFromClass(int $classId, int $studentId, Request $request): JsonResponse
    {
        $classStudent = DB::table('class_students')
            ->where('class_id', $classId)
            ->where('student_id', $studentId)
            ->first();

        if (!$classStudent) {
            return response()->json([
                'status' => 'error',
                'message' => 'Siswa tidak terdaftar di kelas ini.',
            ], 404);
        }

        $student = DB::table('students')->where('id', $studentId)->first();
        $class = DB::table('classes')->where('id', $classId)->first();

        // Delete only from class_students table in MySQL
        DB::table('class_students')
            ->where('class_id', $classId)
            ->where('student_id', $studentId)
            ->delete();

        // Also delete from SQLite if exists
        try {
            $sqlitePath = database_path('database.sqlite');
            if (file_exists($sqlitePath)) {
                $sqlite = new \PDO("sqlite:{$sqlitePath}");
                $del = $sqlite->prepare("DELETE FROM class_students WHERE class_id = ? AND student_id = ?");
                $del->execute([$classId, $studentId]);
            }
        } catch (\Throwable $e) {}

        // Re-order roll numbers in the class
        $this->reorderClassStudents($classId, false);

        $studentName = $student ? $student->full_name : 'Siswa';
        $className = $class ? $class->name : 'kelas';

        $remainingCount = DB::table('class_students')->where('class_id', $classId)->count();

        return response()->json([
            'status' => 'success',
            'message' => "{$studentName} berhasil dikeluarkan dari Kelas {$className}.",
            'data' => [
                'class_id' => $classId,
                'student_id' => $studentId,
                'remaining_students' => $remainingCount,
            ],
        ]);
    }

    /**
     * Bulk Remove Students from Class (Guru & Admin)
     */
    public function bulkRemoveStudentsFromClass(int $classId, Request $request): JsonResponse
    {
        $validated = $request->validate([
            'student_ids' => 'required|array|min:1',
            'student_ids.*' => 'integer|exists:students,id',
        ]);

        $class = DB::table('classes')->where('id', $classId)->first();
        if (!$class) {
            return response()->json(['status' => 'error', 'message' => 'Kelas tidak ditemukan.'], 404);
        }

        $studentIds = $validated['student_ids'];

        $count = DB::table('class_students')
            ->where('class_id', $classId)
            ->whereIn('student_id', $studentIds)
            ->delete();

        // Also delete from SQLite
        try {
            $sqlitePath = database_path('database.sqlite');
            if (file_exists($sqlitePath)) {
                $sqlite = new \PDO("sqlite:{$sqlitePath}");
                $inQuery = implode(',', array_fill(0, count($studentIds), '?'));
                $del = $sqlite->prepare("DELETE FROM class_students WHERE class_id = ? AND student_id IN ($inQuery)");
                $del->execute(array_merge([$classId], $studentIds));
            }
        } catch (\Throwable $e) {}

        // Re-index remaining roll numbers
        $this->reorderClassStudents($classId, false);

        return response()->json([
            'status' => 'success',
            'message' => "Berhasil mengeluarkan {$count} siswa dari Kelas {$class->name}.",
            'data' => [
                'removed_count' => $count,
            ],
        ]);
    }

    /**
     * Sort and re-index class students alphabetically (A-Z)
     */
    public function sortClassStudentsAlphabetical(int $classId): JsonResponse
    {
        $class = DB::table('classes')->where('id', $classId)->first();
        if (!$class) {
            return response()->json(['status' => 'error', 'message' => 'Kelas tidak ditemukan.'], 404);
        }

        $count = $this->reorderClassStudents($classId, true);

        return response()->json([
            'status' => 'success',
            'message' => "Nomor urut {$count} siswa Kelas {$class->name} berhasil dirapikan sesuai abjad (A-Z).",
        ]);
    }

    /**
     * Helper to re-index roll numbers for a class
     */
    protected function reorderClassStudents(int $classId, bool $alphabetical = true): int
    {
        $query = DB::table('class_students')
            ->join('students', 'class_students.student_id', '=', 'students.id')
            ->where('class_students.class_id', $classId)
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

        // Also update SQLite if connected
        try {
            $sqlitePath = database_path('database.sqlite');
            if (file_exists($sqlitePath)) {
                $sqlite = new \PDO("sqlite:{$sqlitePath}");
                $orderClause = $alphabetical ? 's.full_name ASC' : 'cs.roll_number ASC';
                $sStmt = $sqlite->prepare("
                    SELECT cs.id 
                    FROM class_students cs 
                    JOIN students s ON cs.student_id = s.id 
                    WHERE cs.class_id = ? 
                    ORDER BY {$orderClause}
                ");
                $sStmt->execute([$classId]);
                $sRows = $sStmt->fetchAll(\PDO::FETCH_ASSOC);
                $upd = $sqlite->prepare("UPDATE class_students SET roll_number = ? WHERE id = ?");
                foreach ($sRows as $idx => $r) {
                    $upd->execute([$idx + 1, $r['id']]);
                }
            }
        } catch (\Throwable $e) {}

        return count($rows);
    }
}
