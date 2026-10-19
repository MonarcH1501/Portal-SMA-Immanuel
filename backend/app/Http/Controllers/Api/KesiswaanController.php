<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class KesiswaanController extends Controller
{
    /**
     * Resolve requesting user and verify role permissions.
     */
    protected function getAuthUser(Request $request): ?User
    {
        $userId = $request->header('X-User-Id');
        if ($userId) {
            $user = User::find($userId);
            if ($user) return $user;
        }

        $roleHeader = $request->header('X-User-Role');
        if ($roleHeader) {
            $user = User::where('role', $roleHeader)->first();
            if ($user) return $user;
        }

        return User::first();
    }

    /**
     * Strict check for Kesiswaan access.
     * Waka Kurikulum and Kurikulum (TU Admin) are strictly denied.
     */
    protected function checkKesiswaanAccess(Request $request, string $permission = 'view_kesiswaan'): ?JsonResponse
    {
        $user = $this->getAuthUser($request);
        if (!$user) {
            return response()->json([
                'status' => 'error',
                'message' => 'Unauthenticated user.',
            ], 401);
        }

        // Super Admin always has full access
        if (in_array($user->role, ['super_admin', 'admin'])) {
            return null;
        }

        // Strict boundary: Waka Kurikulum and Admin Kurikulum cannot access Kesiswaan
        if (in_array($user->role, ['waka_kurikulum', 'kurikulum'])) {
            return response()->json([
                'status' => 'error',
                'message' => 'Akses Ditolak: Fitur kesiswaan adalah ranah Waka Kesiswaan dan tidak dapat diakses oleh bagian Kurikulum.',
            ], 403);
        }

        // Check in role_permissions table
        $hasPerm = DB::table('role_permissions')
            ->where('role', $user->role)
            ->where('permission_key', $permission)
            ->value('is_granted');

        if ($hasPerm === false || ($hasPerm === null && !in_array($user->role, ['waka_kesiswaan', 'wali_kelas', 'guru', 'guru_piket', 'sekretaris', 'kepsek']))) {
            return response()->json([
                'status' => 'error',
                'message' => 'Akses Ditolak: Anda tidak memiliki wewenang untuk fitur kesiswaan ini.',
            ], 403);
        }

        return null;
    }

    /**
     * Resolve the class associated with a secretary user.
     */
    protected function getSecretaryClassId(User $user): ?int
    {
        if ($user->class_id) {
            return (int)$user->class_id;
        }
        return DB::table('classes')->where('secretary_id', $user->id)->value('id');
    }

    /**
     * Resolve the class associated with a homeroom teacher (Wali Kelas).
     */
    protected function getWaliKelasClassId(User $user): ?int
    {
        $classId = DB::table('classes')->where('homeroom_teacher_id', $user->id)->value('id');
        return $classId ? (int)$classId : null;
    }

    /**
     * Strict verification for Class-level access:
     * - Wali Kelas can ONLY access their own homeroom class.
     * - Sekretaris can ONLY access their own assigned class.
     * - Super Admin, Waka Kesiswaan, Kepsek, Guru Piket can access all classes.
     */
    protected function verifyClassAccess(User $user, int $classId): ?JsonResponse
    {
        if (in_array($user->role, ['super_admin', 'admin', 'waka_kesiswaan', 'kepsek', 'guru_piket', 'guru'])) {
            return null;
        }

        if ($user->role === 'wali_kelas') {
            $isHomeroom = DB::table('classes')
                ->where('id', $classId)
                ->where('homeroom_teacher_id', $user->id)
                ->exists();

            if (!$isHomeroom) {
                return response()->json([
                    'status' => 'error',
                    'message' => 'Akses Ditolak: Wali Kelas hanya berhak mengakses data absensi kelas binaannya sendiri.',
                ], 403);
            }
            return null;
        }

        if ($user->role === 'sekretaris') {
            $secClassId = $this->getSecretaryClassId($user);
            if (!$secClassId || (int)$secClassId !== (int)$classId) {
                return response()->json([
                    'status' => 'error',
                    'message' => 'Akses Ditolak: Akun Sekretaris hanya berhak mengakses data absensi kelasnya sendiri.',
                ], 403);
            }
            return null;
        }

        return response()->json([
            'status' => 'error',
            'message' => 'Akses Ditolak: Anda tidak memiliki izin untuk kelas ini.',
        ], 403);
    }

    /**
     * GET /kesiswaan/overview
     * High-level summary of school attendance today and behavior points.
     */
    public function getOverview(Request $request): JsonResponse
    {
        if ($deny = $this->checkKesiswaanAccess($request, 'view_kesiswaan')) {
            return $deny;
        }

        $user = $this->getAuthUser($request);
        if (!in_array($user->role, ['super_admin', 'admin', 'waka_kesiswaan'])) {
            return response()->json([
                'status' => 'error',
                'message' => 'Akses Ditolak: Ringkasan Kesiswaan hanya dapat diakses oleh Super Admin dan Waka Kesiswaan.',
            ], 403);
        }

        $activeYear = DB::table('academic_years')->where('is_active', true)->first();
        $yearId = $activeYear ? $activeYear->id : 1;
        $today = $request->query('date', date('Y-m-d'));

        // Total active students
        $totalStudents = DB::table('students')->where('status', 'aktif')->count();

        // Today's attendance stats
        $todayCounts = DB::table('student_daily_attendances')
            ->where('date', $today)
            ->select('status', DB::raw('count(*) as count'))
            ->groupBy('status')
            ->pluck('count', 'status')
            ->toArray();

        $hadir = $todayCounts['H'] ?? 0;
        $sakit = $todayCounts['S'] ?? 0;
        $izin = $todayCounts['I'] ?? 0;
        $alpa = $todayCounts['A'] ?? 0;
        $bolos = $todayCounts['B'] ?? 0;
        $terlambat = $todayCounts['T'] ?? 0;
        $totalRecorded = array_sum($todayCounts);

        $attendanceRate = $totalStudents > 0 ? round((($hadir + $terlambat) / max(1, $totalRecorded ?: $totalStudents)) * 100, 1) : 0;

        // Class completion status today
        $classes = DB::table('classes')
            ->leftJoin('users', 'classes.homeroom_teacher_id', '=', 'users.id')
            ->select(
                'classes.id',
                'classes.name',
                'classes.level',
                'users.name as homeroom_teacher_name',
                DB::raw('(SELECT count(*) FROM class_students WHERE class_students.class_id = classes.id) as total_students'),
                DB::raw("(SELECT count(*) FROM student_daily_attendances WHERE student_daily_attendances.class_id = classes.id AND student_daily_attendances.date = '{$today}') as recorded_today")
            )
            ->orderBy('classes.level')
            ->orderBy('classes.name')
            ->get();

        // Top 5 Students with Highest Violation Points this Academic Year
        $topViolations = DB::table('student_violations')
            ->join('students', 'student_violations.student_id', '=', 'students.id')
            ->join('classes', 'student_violations.class_id', '=', 'classes.id')
            ->where('student_violations.academic_year_id', $yearId)
            ->select(
                'students.id as student_id',
                'students.nis',
                'students.full_name',
                'classes.name as class_name',
                DB::raw('SUM(student_violations.points) as total_points'),
                DB::raw('COUNT(student_violations.id) as total_cases'),
                DB::raw("MAX(student_violations.date) as last_violation_date")
            )
            ->groupBy('students.id', 'students.nis', 'students.full_name', 'classes.name')
            ->orderByDesc('total_points')
            ->limit(6)
            ->get();

        // Total violations count this month
        $currentMonth = date('m');
        $currentYear = date('Y');
        $violationsThisMonth = DB::table('student_violations')
            ->whereYear('date', $currentYear)
            ->whereMonth('date', $currentMonth)
            ->count();

        // Total students requiring BK counseling / warning (points >= 20)
        $studentsNeedingCounseling = DB::table('student_violations')
            ->where('academic_year_id', $yearId)
            ->select('student_id', DB::raw('SUM(points) as pts'))
            ->groupBy('student_id')
            ->havingRaw('SUM(points) >= 20')
            ->get()
            ->count();

        return response()->json([
            'status' => 'success',
            'data' => [
                'date' => $today,
                'academic_year' => $activeYear ? "{$activeYear->code} ({$activeYear->semester})" : '2026/2027 Ganjil',
                'stats' => [
                    'total_students' => $totalStudents,
                    'total_recorded_today' => $totalRecorded,
                    'hadir' => $hadir,
                    'sakit' => $sakit,
                    'izin' => $izin,
                    'alpa' => $alpa,
                    'bolos' => $bolos,
                    'terlambat' => $terlambat,
                    'attendance_rate' => $attendanceRate,
                    'violations_this_month' => $violationsThisMonth,
                    'students_needing_counseling' => $studentsNeedingCounseling,
                ],
                'classes' => $classes,
                'top_violations' => $topViolations,
            ],
        ]);
    }

    /**
     * GET /kesiswaan/classes
     * List of active classes for dropdowns
     */
    public function getClasses(Request $request): JsonResponse
    {
        if ($deny = $this->checkKesiswaanAccess($request, 'view_kesiswaan')) {
            return $deny;
        }

        $user = $this->getAuthUser($request);

        $query = DB::table('classes')
            ->leftJoin('users as homeroom', 'classes.homeroom_teacher_id', '=', 'homeroom.id')
            ->leftJoin('users as sec', 'classes.secretary_id', '=', 'sec.id')
            ->select(
                'classes.id',
                'classes.name',
                'classes.level',
                'classes.homeroom_teacher_id',
                'classes.secretary_id',
                'homeroom.name as homeroom_teacher_name',
                'sec.name as secretary_name',
                DB::raw('(SELECT count(*) FROM class_students WHERE class_students.class_id = classes.id) as student_count')
            )
            ->orderBy('classes.level')
            ->orderBy('classes.name');

        // Strictly restrict classes based on role
        if ($user->role === 'wali_kelas') {
            $query->where('classes.homeroom_teacher_id', $user->id);
        } elseif ($user->role === 'sekretaris') {
            $secClassId = $this->getSecretaryClassId($user);
            $query->where('classes.id', $secClassId ?: -1);
        } elseif ($user->role === 'guru') {
            $taughtClassIds = DB::table('course_assignments')
                ->where('teacher_id', $user->id)
                ->pluck('class_id')
                ->unique();
            if ($taughtClassIds->isNotEmpty()) {
                $query->whereIn('classes.id', $taughtClassIds);
            }
        }

        $classes = $query->get();

        return response()->json([
            'status' => 'success',
            'data' => $classes,
        ]);
    }

    /**
     * GET /kesiswaan/attendance
     * Get attendance roster of a class on a specific date.
     */
    public function getAttendance(Request $request): JsonResponse
    {
        if ($deny = $this->checkKesiswaanAccess($request, 'view_kesiswaan')) {
            return $deny;
        }

        $user = $this->getAuthUser($request);
        $classId = (int)$request->query('class_id');
        $date = $request->query('date', date('Y-m-d'));

        if (!$classId) {
            if ($user->role === 'wali_kelas') {
                $classId = (int)DB::table('classes')->where('homeroom_teacher_id', $user->id)->value('id');
            } elseif ($user->role === 'sekretaris') {
                $classId = (int)$this->getSecretaryClassId($user);
            }

            if (!$classId) {
                $firstClass = DB::table('classes')->first();
                $classId = $firstClass ? (int)$firstClass->id : 1;
            }
        }

        // Strict backend verification of class access
        if ($deny = $this->verifyClassAccess($user, $classId)) {
            return $deny;
        }

        $class = DB::table('classes')
            ->leftJoin('users as homeroom', 'classes.homeroom_teacher_id', '=', 'homeroom.id')
            ->leftJoin('users as sec', 'classes.secretary_id', '=', 'sec.id')
            ->where('classes.id', $classId)
            ->select('classes.*', 'homeroom.name as homeroom_teacher_name', 'sec.name as secretary_name')
            ->first();

        if (!$class) {
            return response()->json(['status' => 'error', 'message' => 'Kelas tidak ditemukan.'], 404);
        }

        // Get all students enrolled in this class
        $students = DB::table('class_students')
            ->join('students', 'class_students.student_id', '=', 'students.id')
            ->where('class_students.class_id', $classId)
            ->where('students.status', 'aktif')
            ->select(
                'students.id',
                'students.nis',
                'students.nisn',
                'students.full_name',
                'students.gender',
                'class_students.roll_number'
            )
            ->orderBy('students.full_name')
            ->get();

        // Get existing attendance logs for this class & date
        $attendances = DB::table('student_daily_attendances')
            ->where('class_id', $classId)
            ->where('date', $date)
            ->get()
            ->keyBy('student_id');

        // Merge student with their attendance record
        $roster = $students->map(function ($st) use ($attendances) {
            $att = $attendances->get($st->id);
            return [
                'student_id' => $st->id,
                'nis' => $st->nis,
                'full_name' => $st->full_name,
                'gender' => $st->gender,
                'roll_number' => $st->roll_number,
                'status' => $att ? $att->status : 'H', // Default Hadir
                'late_minutes' => $att ? (int)$att->late_minutes : 0,
                'late_type' => $att ? $att->late_type : null,
                'notes' => $att ? $att->notes : null,
                'is_saved' => (bool)$att,
            ];
        });

        // Summary counts
        $summary = [
            'total' => $roster->count(),
            'H' => $roster->where('status', 'H')->count(),
            'S' => $roster->where('status', 'S')->count(),
            'I' => $roster->where('status', 'I')->count(),
            'A' => $roster->where('status', 'A')->count(),
            'B' => $roster->where('status', 'B')->count(),
            'T' => $roster->where('status', 'T')->count(),
        ];

        $totalStudents = $students->count();
        $savedCount = DB::table('student_daily_attendances')
            ->where('class_id', $classId)
            ->where('date', $date)
            ->count();

        // Class attendance is already saved if full roster is recorded or already submitted by this secretary
        $isAlreadySaved = ($totalStudents > 0 && $savedCount >= $totalStudents) ||
            DB::table('student_daily_attendances')
                ->where('class_id', $classId)
                ->where('date', $date)
                ->where('recorded_by_user_id', $user->id)
                ->exists();

        // Calculate edit and input permissions according to school rules:
        // - Super Admin, Admin, Waka Kesiswaan: can edit anytime
        // - Wali Kelas: can edit their own class anytime
        // - Sekretaris: can ONLY input if NOT already saved (cannot edit once saved)
        // - Guru Piket, Guru Mapel: read-only for daily class attendance
        $canEdit = false;
        $canInput = false;

        if (in_array($user->role, ['super_admin', 'admin', 'waka_kesiswaan'])) {
            $canEdit = true;
            $canInput = true;
        } elseif ($user->role === 'wali_kelas') {
            $isHomeroom = ((int)$class->homeroom_teacher_id === (int)$user->id);
            if ($isHomeroom) {
                $canEdit = true;
                $canInput = true;
            }
        } elseif ($user->role === 'sekretaris') {
            $secClassId = $this->getSecretaryClassId($user);
            if ((int)$secClassId === (int)$classId && !$isAlreadySaved) {
                $canInput = true;
            }
        }

        return response()->json([
            'status' => 'success',
            'data' => [
                'class' => $class,
                'date' => $date,
                'summary' => $summary,
                'roster' => $roster,
                'is_already_saved' => $isAlreadySaved,
                'can_edit' => $canEdit,
                'can_input' => $canInput,
                'user_role' => $user->role,
            ],
        ]);
    }

    /**
     * POST /kesiswaan/attendance/batch
     * Save/update full attendance roster for a class and date.
     */
    public function saveAttendanceBatch(Request $request): JsonResponse
    {
        if ($deny = $this->checkKesiswaanAccess($request, 'manage_attendance')) {
            return $deny;
        }

        $user = $this->getAuthUser($request);

        // Strict role permission for batch saving daily attendance:
        // Guru Piket, Guru Mapel, and Kepsek cannot save/edit daily class attendance.
        if (in_array($user->role, ['guru_piket', 'guru', 'kepsek', 'waka_kurikulum', 'kurikulum'])) {
            return response()->json([
                'status' => 'error',
                'message' => 'Akses Ditolak: Role ' . $user->role . ' tidak berhak mengedit data absensi harian kelas. Guru Piket mencatat keterlambatan melalui formulir piket.',
            ], 403);
        }

        $validated = $request->validate([
            'class_id' => 'required|integer|exists:classes,id',
            'date' => 'required|date',
            'roster' => 'required|array',
            'roster.*.student_id' => 'required|integer|exists:students,id',
            'roster.*.status' => 'required|in:H,S,I,A,B,T',
            'roster.*.late_minutes' => 'nullable|integer|min:0',
            'roster.*.late_type' => 'nullable|string|in:TP,TM',
            'roster.*.notes' => 'nullable|string|max:255',
            'trigger_auto_violation' => 'nullable|boolean',
        ]);

        $classId = (int)$validated['class_id'];
        $date = $validated['date'];
        $roster = $validated['roster'];
        $triggerViolation = $validated['trigger_auto_violation'] ?? true;

        // Strict Class Access Verification (Wali Kelas and Sekretaris can only access their own class)
        if ($deny = $this->verifyClassAccess($user, $classId)) {
            return $deny;
        }

        // Rule for Sekretaris: ONLY allowed to input if NOT already saved.
        // Editing saved data is strictly prohibited for Sekretaris!
        if ($user->role === 'sekretaris') {
            $totalStudents = DB::table('class_students')->where('class_id', $classId)->count();
            $savedCount = DB::table('student_daily_attendances')
                ->where('class_id', $classId)
                ->where('date', $date)
                ->count();

            $alreadySaved = ($totalStudents > 0 && $savedCount >= $totalStudents) ||
                DB::table('student_daily_attendances')
                    ->where('class_id', $classId)
                    ->where('date', $date)
                    ->where('recorded_by_user_id', $user->id)
                    ->exists();

            if ($alreadySaved) {
                return response()->json([
                    'status' => 'error',
                    'message' => "Akses Ditolak: Data absensi kelas ini untuk tanggal {$date} sudah tersimpan. Akun Sekretaris hanya berwenang mengisi di awal hari dan tidak boleh mengedit data yang sudah tersimpan. Hubungi Wali Kelas atau Waka Kesiswaan untuk melakukan koreksi.",
                ], 403);
            }
        }

        $activeYear = DB::table('academic_years')->where('is_active', true)->first();
        $yearId = $activeYear ? $activeYear->id : 1;

        $alpaRule = DB::table('violation_rules')->where('code', 'DISP-16')->first();
        $lateRule = DB::table('violation_rules')->where('code', 'DISP-14')->first();

        DB::beginTransaction();
        try {
            foreach ($roster as $item) {
                $status = $item['status'];
                $lateMin = isset($item['late_minutes']) ? (int)$item['late_minutes'] : 0;
                $lateType = $item['late_type'] ?? null;
                $notes = $item['notes'] ?? null;

                DB::table('student_daily_attendances')->updateOrInsert(
                    [
                        'class_id' => $classId,
                        'student_id' => $item['student_id'],
                        'date' => $date,
                    ],
                    [
                        'academic_year_id' => $yearId,
                        'recorded_by_user_id' => $user->id,
                        'status' => $status,
                        'late_minutes' => $lateMin,
                        'late_type' => $lateType,
                        'notes' => $notes,
                        'updated_at' => now(),
                    ]
                );

                // Auto-trigger violation point if Alpa ('A') or Bolos ('B')
                if ($triggerViolation && in_array($status, ['A', 'B'])) {
                    $vCode = $status === 'A' ? 'DISP-16' : 'DISP-02';
                    $rule = DB::table('violation_rules')->where('code', $vCode)->first() ?? $alpaRule;
                    if ($rule) {
                        DB::table('student_violations')->updateOrInsert(
                            [
                                'academic_year_id' => $yearId,
                                'class_id' => $classId,
                                'student_id' => $item['student_id'],
                                'date' => $date,
                                'violation_code' => $rule->code,
                            ],
                            [
                                'violation_rule_id' => $rule->id,
                                'recorded_by_user_id' => $user->id,
                                'violation_category' => $rule->category,
                                'violation_name' => $rule->name,
                                'points' => $rule->points,
                                'follow_up' => 'nasihat',
                                'notes' => "Otomatis dicatat dari absensi: " . ($status === 'A' ? 'Tanpa Keterangan (Alpa)' : 'Bolos'),
                                'status' => 'selesai',
                                'updated_at' => now(),
                            ]
                        );
                    }
                }
            }

            DB::commit();

            return response()->json([
                'status' => 'success',
                'message' => 'Data absensi kelas berhasil disimpan dengan rapi!',
            ]);
        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'status' => 'error',
                'message' => 'Gagal menyimpan absensi: ' . $e->getMessage(),
            ], 500);
        }
    }

    /**
     * GET /kesiswaan/attendance/monthly
     * Monthly or semester aggregated attendance recap per student in class.
     */
    public function getMonthlyRecap(Request $request): JsonResponse
    {
        if ($deny = $this->checkKesiswaanAccess($request, 'view_kesiswaan')) {
            return $deny;
        }

        $user = $this->getAuthUser($request);
        $classId = (int)$request->query('class_id', 1);
        $month = (int)$request->query('month', date('n'));
        $year = (int)$request->query('year', date('Y'));

        // Strict class access verification
        if ($deny = $this->verifyClassAccess($user, $classId)) {
            return $deny;
        }

        $class = DB::table('classes')->where('id', $classId)->first();
        if (!$class) {
            return response()->json(['status' => 'error', 'message' => 'Kelas tidak ditemukan.'], 404);
        }

        $students = DB::table('class_students')
            ->join('students', 'class_students.student_id', '=', 'students.id')
            ->where('class_students.class_id', $classId)
            ->where('students.status', 'aktif')
            ->select('students.id', 'students.nis', 'students.full_name', 'students.gender', 'class_students.roll_number')
            ->orderBy('students.full_name')
            ->get();

        // Get all attendances in month
        $records = DB::table('student_daily_attendances')
            ->where('class_id', $classId)
            ->whereYear('date', $year)
            ->whereMonth('date', $month)
            ->get();

        $grouped = $records->groupBy('student_id');

        $recap = $students->map(function ($st) use ($grouped) {
            $studentRecords = $grouped->get($st->id) ?: collect();
            $h = $studentRecords->where('status', 'H')->count();
            $s = $studentRecords->where('status', 'S')->count();
            $i = $studentRecords->where('status', 'I')->count();
            $a = $studentRecords->where('status', 'A')->count();
            $b = $studentRecords->where('status', 'B')->count();
            $t = $studentRecords->where('status', 'T')->count();
            $totalDays = $studentRecords->count();
            $effectiveHadir = $h + $t;
            $rate = $totalDays > 0 ? round(($effectiveHadir / $totalDays) * 100, 1) : 100.0;

            return [
                'student_id' => $st->id,
                'nis' => $st->nis,
                'full_name' => $st->full_name,
                'gender' => $st->gender,
                'roll_number' => $st->roll_number,
                'hadir' => $h,
                'sakit' => $s,
                'izin' => $i,
                'alpa' => $a,
                'bolos' => $b,
                'terlambat' => $t,
                'total_days' => $totalDays,
                'attendance_rate' => $rate,
            ];
        });

        return response()->json([
            'status' => 'success',
            'data' => [
                'class' => $class,
                'month' => $month,
                'year' => $year,
                'recap' => $recap,
            ],
        ]);
    }

    /**
     * GET /kesiswaan/rules
     * List all 50 Buku Merah rules (with category filter and search)
     */
    public function getViolationRules(Request $request): JsonResponse
    {
        if ($deny = $this->checkKesiswaanAccess($request, 'view_kesiswaan')) {
            return $deny;
        }

        $category = $request->query('category');
        $search = $request->query('search');

        $query = DB::table('violation_rules')->where('is_active', true);

        if ($category && $category !== 'all') {
            $query->where('category', $category);
        }

        if ($search) {
            $query->where(function ($q) use ($search) {
                $q->where('code', 'LIKE', "%{$search}%")
                  ->orWhere('name', 'LIKE', "%{$search}%")
                  ->orWhere('category', 'LIKE', "%{$search}%");
            });
        }

        $rules = $query->orderBy('category')->orderBy('code')->get();

        // Distinct categories
        $categories = DB::table('violation_rules')->distinct()->pluck('category')->toArray();

        return response()->json([
            'status' => 'success',
            'data' => [
                'categories' => $categories,
                'rules' => $rules,
            ],
        ]);
    }

    /**
     * POST /kesiswaan/rules
     * Add new Buku Merah violation rule (Super Admin / Waka Kesiswaan only)
     */
    public function storeViolationRule(Request $request): JsonResponse
    {
        if ($deny = $this->checkKesiswaanAccess($request, 'manage_violation_rules')) {
            return $deny;
        }

        $validated = $request->validate([
            'code' => 'required|string|max:20|unique:violation_rules,code',
            'category' => 'required|string|max:50',
            'name' => 'required|string',
            'points' => 'required|integer|min:1|max:100',
        ]);

        $id = DB::table('violation_rules')->insertGetId([
            'code' => strtoupper($validated['code']),
            'category' => $validated['category'],
            'name' => $validated['name'],
            'points' => $validated['points'],
            'is_active' => true,
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        return response()->json([
            'status' => 'success',
            'message' => 'Aturan pelanggaran baru berhasil ditambahkan.',
            'data' => array_merge($validated, ['id' => $id]),
        ]);
    }

    /**
     * GET /kesiswaan/violations
     * Get violation log entries with filtering & pagination
     */
    public function getViolations(Request $request): JsonResponse
    {
        if ($deny = $this->checkKesiswaanAccess($request, 'view_kesiswaan')) {
            return $deny;
        }

        $user = $this->getAuthUser($request);

        // Sekretaris & Guru Mapel are not permitted to view the school disciplinary log
        if (in_array($user->role, ['sekretaris', 'guru'])) {
            return response()->json([
                'status' => 'error',
                'message' => 'Akses Ditolak: Anda tidak memiliki wewenang mengakses rekap pelanggaran dan poin sikap siswa.',
            ], 403);
        }

        $classId = $request->query('class_id');
        $studentId = $request->query('student_id');
        $category = $request->query('category');
        $search = $request->query('search');
        $perPage = (int)$request->query('per_page', 25);

        $query = DB::table('student_violations')
            ->join('students', 'student_violations.student_id', '=', 'students.id')
            ->join('classes', 'student_violations.class_id', '=', 'classes.id')
            ->leftJoin('users', 'student_violations.recorded_by_user_id', '=', 'users.id')
            ->select(
                'student_violations.*',
                'students.nis',
                'students.full_name as student_name',
                'classes.name as class_name',
                'users.name as recorded_by_name'
            );

        // Wali Kelas is strictly restricted to their homeroom class only
        if ($user->role === 'wali_kelas') {
            $homeroomClassId = $this->getWaliKelasClassId($user);
            if (!$homeroomClassId) {
                return response()->json([
                    'status' => 'success',
                    'data' => [
                        'current_page' => 1,
                        'data' => [],
                        'from' => null,
                        'last_page' => 1,
                        'per_page' => $perPage,
                        'to' => null,
                        'total' => 0,
                    ],
                ]);
            }
            $query->where('student_violations.class_id', $homeroomClassId);
        } elseif ($classId && $classId !== 'all') {
            $query->where('student_violations.class_id', $classId);
        }

        if ($studentId) {
            $query->where('student_violations.student_id', $studentId);
        }

        if ($category && $category !== 'all') {
            $query->where('student_violations.violation_category', $category);
        }

        if ($search) {
            $query->where(function ($q) use ($search) {
                $q->where('students.full_name', 'LIKE', "%{$search}%")
                  ->orWhere('students.nis', 'LIKE', "%{$search}%")
                  ->orWhere('student_violations.violation_name', 'LIKE', "%{$search}%")
                  ->orWhere('student_violations.violation_code', 'LIKE', "%{$search}%");
            });
        }

        $violations = $query->orderByDesc('student_violations.date')
            ->orderByDesc('student_violations.id')
            ->paginate($perPage);

        return response()->json([
            'status' => 'success',
            'data' => $violations,
        ]);
    }

    /**
     * POST /kesiswaan/violations
     * Record a new violation for a student.
     */
    public function storeViolation(Request $request): JsonResponse
    {
        if ($deny = $this->checkKesiswaanAccess($request, 'manage_violations')) {
            return $deny;
        }

        $user = $this->getAuthUser($request);

        // Sekretaris (siswa) cannot record violations
        if ($user->role === 'sekretaris') {
            return response()->json([
                'status' => 'error',
                'message' => 'Akses Ditolak: Akun Sekretaris (siswa) tidak berwenang mencatat pelanggaran tata tertib.',
            ], 403);
        }

        $validated = $request->validate([
            'student_id' => 'required|integer|exists:students,id',
            'class_id' => 'required|integer|exists:classes,id',
            'date' => 'required|date',
            'violation_rule_id' => 'nullable|integer|exists:violation_rules,id',
            'violation_code' => 'nullable|string|max:20',
            'violation_category' => 'required|string|max:50',
            'violation_name' => 'required|string',
            'points' => 'required|integer|min:1',
            'follow_up' => 'required|string|in:nasihat,kerja_sosial,guru_bk,panggilan_ortu,sp1,sp2,sp3',
            'notes' => 'nullable|string',
            'status' => 'nullable|string|in:pending,pembinaan,selesai',
        ]);

        $activeYear = DB::table('academic_years')->where('is_active', true)->first();
        $yearId = $activeYear ? $activeYear->id : 1;

        $id = DB::table('student_violations')->insertGetId([
            'academic_year_id' => $yearId,
            'class_id' => $validated['class_id'],
            'student_id' => $validated['student_id'],
            'violation_rule_id' => $validated['violation_rule_id'] ?? null,
            'recorded_by_user_id' => $user->id,
            'date' => $validated['date'],
            'violation_code' => $validated['violation_code'] ?? null,
            'violation_category' => $validated['violation_category'],
            'violation_name' => $validated['violation_name'],
            'points' => $validated['points'],
            'follow_up' => $validated['follow_up'],
            'notes' => $validated['notes'] ?? null,
            'status' => $validated['status'] ?? 'selesai',
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        // Calculate student's updated cumulative points
        $totalPoints = DB::table('student_violations')
            ->where('student_id', $validated['student_id'])
            ->where('academic_year_id', $yearId)
            ->sum('points');

        return response()->json([
            'status' => 'success',
            'message' => 'Catatan pelanggaran siswa berhasil disimpan.',
            'data' => [
                'id' => $id,
                'cumulative_points' => (int)$totalPoints,
            ],
        ]);
    }

    /**
     * PUT /kesiswaan/violations/{id}
     * Update violation record (e.g. follow-up progress or status).
     */
    public function updateViolation(Request $request, int $id): JsonResponse
    {
        if ($deny = $this->checkKesiswaanAccess($request, 'manage_violations')) {
            return $deny;
        }

        $validated = $request->validate([
            'follow_up' => 'nullable|string|in:nasihat,kerja_sosial,guru_bk,panggilan_ortu,sp1,sp2,sp3',
            'notes' => 'nullable|string',
            'status' => 'nullable|string|in:pending,pembinaan,selesai',
            'points' => 'nullable|integer|min:1',
        ]);

        $exists = DB::table('student_violations')->where('id', $id)->first();
        if (!$exists) {
            return response()->json(['status' => 'error', 'message' => 'Data pelanggaran tidak ditemukan.'], 404);
        }

        $updateData = array_filter($validated, fn($val) => !is_null($val));
        $updateData['updated_at'] = now();

        DB::table('student_violations')->where('id', $id)->update($updateData);

        return response()->json([
            'status' => 'success',
            'message' => 'Pembaruan data pelanggaran berhasil disimpan.',
        ]);
    }

    /**
     * DELETE /kesiswaan/violations/{id}
     * Delete violation record (Super Admin or Waka Kesiswaan only)
     */
    public function deleteViolation(Request $request, int $id): JsonResponse
    {
        if ($deny = $this->checkKesiswaanAccess($request, 'manage_violations')) {
            return $deny;
        }

        $user = $this->getAuthUser($request);
        if (!in_array($user->role, ['super_admin', 'admin', 'waka_kesiswaan'])) {
            return response()->json([
                'status' => 'error',
                'message' => 'Hanya Waka Kesiswaan atau Super Admin yang berhak menghapus catatan pelanggaran.',
            ], 403);
        }

        DB::table('student_violations')->where('id', $id)->delete();

        return response()->json([
            'status' => 'success',
            'message' => 'Catatan pelanggaran telah dihapus.',
        ]);
    }

    /**
     * GET /kesiswaan/students/{studentId}/summary
     * Comprehensive behavioral & attendance portfolio of an individual student.
     */
    public function getStudentSummary(Request $request, int $studentId): JsonResponse
    {
        if ($deny = $this->checkKesiswaanAccess($request, 'view_kesiswaan')) {
            return $deny;
        }

        $user = $this->getAuthUser($request);
        if (in_array($user->role, ['sekretaris', 'guru'])) {
            return response()->json([
                'status' => 'error',
                'message' => 'Akses Ditolak: Anda tidak memiliki wewenang mengakses rekap poin sikap siswa.',
            ], 403);
        }

        $student = DB::table('students')
            ->leftJoin('class_students', 'students.id', '=', 'class_students.student_id')
            ->leftJoin('classes', 'class_students.class_id', '=', 'classes.id')
            ->leftJoin('users as wali', 'classes.homeroom_teacher_id', '=', 'wali.id')
            ->where('students.id', $studentId)
            ->select(
                'students.*',
                'classes.id as class_id',
                'classes.name as class_name',
                'classes.level as class_level',
                'wali.name as homeroom_teacher_name'
            )
            ->first();

        if (!$student) {
            return response()->json(['status' => 'error', 'message' => 'Siswa tidak ditemukan.'], 404);
        }

        if ($user->role === 'wali_kelas') {
            $homeroomClassId = $this->getWaliKelasClassId($user);
            if ((int)$student->class_id !== (int)$homeroomClassId) {
                return response()->json([
                    'status' => 'error',
                    'message' => 'Akses Ditolak: Wali Kelas hanya dapat melihat rekam jejak siswa dari kelas binaannya sendiri.',
                ], 403);
            }
        }

        $activeYear = DB::table('academic_years')->where('is_active', true)->first();
        $yearId = $activeYear ? $activeYear->id : 1;

        // Attendance stats
        $attendanceStats = DB::table('student_daily_attendances')
            ->where('student_id', $studentId)
            ->where('academic_year_id', $yearId)
            ->select('status', DB::raw('count(*) as count'))
            ->groupBy('status')
            ->pluck('count', 'status')
            ->toArray();

        // Violation history
        $violations = DB::table('student_violations')
            ->leftJoin('users', 'student_violations.recorded_by_user_id', '=', 'users.id')
            ->where('student_violations.student_id', $studentId)
            ->where('student_violations.academic_year_id', $yearId)
            ->select('student_violations.*', 'users.name as recorded_by_name')
            ->orderByDesc('student_violations.date')
            ->get();

        $totalPoints = $violations->sum('points');

        // Counseling status level based on points
        $counselingLevel = 'Aman';
        $badgeColor = 'emerald';
        if ($totalPoints >= 50) {
            $counselingLevel = 'Panggilan Orang Tua & SP';
            $badgeColor = 'rose';
        } elseif ($totalPoints >= 30) {
            $counselingLevel = 'Pembinaan Khusus Guru BK';
            $badgeColor = 'amber';
        } elseif ($totalPoints >= 15) {
            $counselingLevel = 'Peringatan Wali Kelas';
            $badgeColor = 'blue';
        }

        return response()->json([
            'status' => 'success',
            'data' => [
                'student' => $student,
                'attendance' => [
                    'hadir' => $attendanceStats['H'] ?? 0,
                    'sakit' => $attendanceStats['S'] ?? 0,
                    'izin' => $attendanceStats['I'] ?? 0,
                    'alpa' => $attendanceStats['A'] ?? 0,
                    'bolos' => $attendanceStats['B'] ?? 0,
                    'terlambat' => $attendanceStats['T'] ?? 0,
                ],
                'violations' => $violations,
                'total_points' => $totalPoints,
                'counseling_level' => $counselingLevel,
                'badge_color' => $badgeColor,
            ],
        ]);
    }

    /**
     * POST /kesiswaan/attendance/record-late
     * Specialized action for Guru Piket (and Waka/Wali) to record tardiness:
     * - TP (Terlambat Pagi saat masuk gerbang sekolah)
     * - TM (Terlambat Masuk kelas setelah jam istirahat)
     */
    public function recordLateArrival(Request $request): JsonResponse
    {
        $user = $this->getAuthUser($request);
        if (!$user) {
            return response()->json(['status' => 'error', 'message' => 'Unauthenticated.'], 401);
        }

        // Allowed roles: Super Admin, Admin, Waka Kesiswaan, Guru Piket, and Wali Kelas
        if (!in_array($user->role, ['super_admin', 'admin', 'waka_kesiswaan', 'guru_piket', 'wali_kelas'])) {
            return response()->json([
                'status' => 'error',
                'message' => 'Akses Ditolak: Hanya Guru Piket, Waka Kesiswaan, atau Wali Kelas yang dapat mencatat keterlambatan.',
            ], 403);
        }

        $validated = $request->validate([
            'student_id' => 'required|integer|exists:students,id',
            'class_id' => 'required|integer|exists:classes,id',
            'date' => 'required|date',
            'late_minutes' => 'required|integer|min:1',
            'late_type' => 'required|string|in:TP,TM',
            'notes' => 'nullable|string|max:255',
        ]);

        $classId = (int)$validated['class_id'];
        $studentId = (int)$validated['student_id'];
        $date = $validated['date'];
        $lateType = $validated['late_type'];
        $lateMin = (int)$validated['late_minutes'];

        // If Wali Kelas, check that student belongs to their class
        if ($user->role === 'wali_kelas') {
            if ($deny = $this->verifyClassAccess($user, $classId)) {
                return $deny;
            }
        }

        $activeYear = DB::table('academic_years')->where('is_active', true)->first();
        $yearId = $activeYear ? $activeYear->id : 1;

        $notes = $validated['notes'] ?: ($lateType === 'TP' ? 'Terlambat Datang ke Sekolah (TP)' : 'Terlambat Masuk Kelas Setelah Istirahat (TM)');

        // 1. Update/insert attendance record with status 'T'
        DB::table('student_daily_attendances')->updateOrInsert(
            [
                'class_id' => $classId,
                'student_id' => $studentId,
                'date' => $date,
            ],
            [
                'academic_year_id' => $yearId,
                'recorded_by_user_id' => $user->id,
                'status' => 'T',
                'late_minutes' => $lateMin,
                'late_type' => $lateType,
                'notes' => $notes,
                'updated_at' => now(),
            ]
        );

        // 2. Automatically log violation into Buku Merah
        $ruleCode = $lateType === 'TP' ? 'DISP-14' : 'DISP-15';
        $rule = DB::table('violation_rules')->where('code', $ruleCode)->first();
        $vName = $lateType === 'TP'
            ? 'Terlambat datang ke sekolah (Terlambat Pagi / TP)'
            : 'Terlambat masuk kelas setelah jam istirahat (Terlambat Masuk / TM)';
        $points = $lateType === 'TP' ? 6 : 3;

        $violationId = DB::table('student_violations')->insertGetId([
            'academic_year_id' => $yearId,
            'class_id' => $classId,
            'student_id' => $studentId,
            'violation_rule_id' => $rule ? $rule->id : null,
            'recorded_by_user_id' => $user->id,
            'date' => $date,
            'violation_code' => $ruleCode,
            'violation_category' => 'Kedisiplinan',
            'violation_name' => $vName,
            'points' => $points,
            'follow_up' => 'nasihat',
            'notes' => "Keterlambatan {$lateMin} menit ({$lateType}) dicatat oleh " . ($user->role === 'guru_piket' ? 'Guru Piket' : $user->name) . ": " . $notes,
            'status' => 'selesai',
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        return response()->json([
            'status' => 'success',
            'message' => "Keterlambatan ({$lateType} - {$lateMin} menit) berhasil dicatat ke absensi dan Buku Merah!",
            'data' => [
                'student_id' => $studentId,
                'class_id' => $classId,
                'date' => $date,
                'status' => 'T',
                'late_minutes' => $lateMin,
                'late_type' => $lateType,
                'violation_id' => $violationId,
                'points' => $points,
            ],
        ]);
    }
}
