<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database with multi-role users, real teacher accounts,
     * official classes & students, and exactly ONE sample subject assignment.
     */
    public function run(): void
    {
        // 1. Leadership, Super Admin & Demo Accounts
        $superAdmin = User::firstOrCreate(
            ['email' => 'superadmin@ski.sch.id'],
            [
                'name' => 'Super Admin IT SKI',
                'role' => 'super_admin',
                'nip' => 'SA-001',
                'password' => Hash::make('Qwerty123'),
            ]
        );

        $superAdminSteven = User::firstOrCreate(
            ['email' => 'steven_e@ski.sch.id'],
            [
                'name' => 'Steven E',
                'role' => 'super_admin',
                'nip' => 'SA-002',
                'password' => Hash::make('@ZurM20382'),
            ]
        );

        // Waka Kurikulum (Pimpinan Akademik / Supervisi Kurikulum)
        $wakaKurikulum = User::firstOrCreate(
            ['email' => 'yanti.khang@ski.sch.id'],
            [
                'name' => 'Yanti, S.T., M.M.',
                'role' => 'waka_kurikulum',
                'nip' => 'WK-001',
                'password' => Hash::make('Qwerty123'),
            ]
        );

        // Waka Kesiswaan
        $wakaKesiswaan = User::firstOrCreate(
            ['email' => 'novita.arlinda@ski.sch.id'],
            [
                'name' => 'Novita Arlinda, S.Pd., B.Sc., Gr.',
                'role' => 'waka_kesiswaan',
                'nip' => 'WK-002',
                'password' => Hash::make('Qwerty123'),
            ]
        );

        // Admin Kurikulum (Staf Teknis Manajemen & Plotting Kurikulum)
        $adminKurikulum = User::firstOrCreate(
            ['email' => 'admin.kurikulum@ski.sch.id'],
            [
                'name' => 'Bambang Irawan, S.Kom.',
                'role' => 'kurikulum',
                'nip' => 'ADM-KUR-01',
                'password' => Hash::make('Qwerty123'),
            ]
        );

        // Alias for kurikulum@ski.sch.id
        User::firstOrCreate(
            ['email' => 'kurikulum@ski.sch.id'],
            [
                'name' => 'Bambang Irawan, S.Kom.',
                'role' => 'kurikulum',
                'nip' => 'ADM-KUR-01',
                'password' => Hash::make('Qwerty123'),
            ]
        );

        $kepsek = User::firstOrCreate(
            ['email' => 'siauw.leng@ski.sch.id'],
            [
                'name' => 'Siaw Leng, S.T., M.Si.',
                'role' => 'kepsek',
                'nip' => 'KS-001',
                'password' => Hash::make('Qwerty123'),
            ]
        );

        $teacherBudi = User::firstOrCreate(
            ['email' => 'budi@ski.sch.id'],
            [
                'name' => 'Budi Santoso, S.Pd.',
                'role' => 'wali_kelas', // Wali Kelas X E (Akun Demo)
                'nip' => 'G-02',
                'password' => Hash::make('Qwerty123'),
            ]
        );

        $teacherAnie = User::firstOrCreate(
            ['email' => 'anie@ski.sch.id'],
            [
                'name' => 'Anie, S.Th.',
                'role' => 'guru', // Guru Pengampu Mapel Sampel PAK
                'nip' => 'G-01',
                'password' => Hash::make('Qwerty123'),
            ]
        );

        // 2. Load extracted JSON (Classes, 640 Students, and 45 Teachers from CSV)
        $jsonPath = __DIR__ . '/extracted_seed.json';
        $seedData = [];
        if (file_exists($jsonPath)) {
            $seedData = json_decode(file_get_contents($jsonPath), true);
        }

        // Seed all 45 real teachers from CSV into Master Data Users (role: guru)
        $teachersList = $seedData['teachers'] ?? [];
        foreach ($teachersList as $t) {
            User::firstOrCreate(
                ['email' => $t['email']],
                [
                    'name' => $t['name'],
                    'role' => 'guru',
                    'nip' => $t['nip'] ?? null,
                    'password' => Hash::make('Qwerty123'),
                ]
            );
        }

        // 3. Academic Year
        $academicYearId = DB::table('academic_years')->insertGetId([
            'code' => '2026/2027',
            'semester' => 'ganjil',
            'is_active' => true,
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        // 4. Multi Subjects (Kurikulum Merdeka SMA)
        $subjectsData = [
            ['code' => 'PAK', 'name' => 'Pendidikan Agama Kristen', 'kktp' => 70],
            ['code' => 'MAT', 'name' => 'Matematika', 'kktp' => 70],
            ['code' => 'BING', 'name' => 'Bahasa Inggris', 'kktp' => 72],
            ['code' => 'BIND', 'name' => 'Bahasa Indonesia', 'kktp' => 75],
            ['code' => 'INF', 'name' => 'Informatika', 'kktp' => 75],
            ['code' => 'FIS', 'name' => 'Fisika', 'kktp' => 70],
            ['code' => 'BIO', 'name' => 'Biologi', 'kktp' => 70],
            ['code' => 'KIM', 'name' => 'Kimia', 'kktp' => 70],
            ['code' => 'PJOK', 'name' => 'Pendidikan Jasmani & Olahraga', 'kktp' => 75],
            ['code' => 'SEJ', 'name' => 'Sejarah Indonesia', 'kktp' => 72],
        ];

        $subjectMap = [];
        foreach ($subjectsData as $s) {
            $sid = DB::table('subjects')->insertGetId([
                'code' => $s['code'],
                'name' => $s['name'],
                'default_kktp' => $s['kktp'],
                'created_at' => now(),
                'updated_at' => now(),
            ]);
            $subjectMap[$s['code']] = $sid;
        }

        // 5. Seed 16 Official Classes (X E - X J, XI E - XI I, XII E - XII I)
        $classIdMap = [];
        $classesList = $seedData['classes'] ?? [];

        foreach ($classesList as $cls) {
            $level = explode(' ', $cls['name'])[0] ?? 'X';
            // Only assign homeroom for X E to allow demo Wali Kelas testing; others are unassigned
            $homeroomId = ($cls['name'] === 'X E') ? $teacherBudi->id : null;

            $cid = DB::table('classes')->insertGetId([
                'academic_year_id' => $academicYearId,
                'name' => $cls['name'],
                'level' => $level,
                'unit' => $cls['unit'] ?? 'Reguler',
                'jurusan' => $cls['jurusan'] ?? 'Kurnas',
                'homeroom_teacher_id' => $homeroomId,
                'created_at' => now(),
                'updated_at' => now(),
            ]);
            $classIdMap[$cls['name']] = $cid;
        }

        // 6. Seed All 640 Students and Class Enrollment
        $studentsByClass = $seedData['students'] ?? [];

        foreach ($studentsByClass as $className => $students) {
            if (!isset($classIdMap[$className])) {
                continue;
            }
            $currentClassId = $classIdMap[$className];
            $roll = 1;

            foreach ($students as $std) {
                $nis = $std['nis'];
                $existing = DB::table('students')->where('nis', $nis)->first();
                if ($existing) {
                    $studentId = $existing->id;
                } else {
                    $studentId = DB::table('students')->insertGetId([
                        'nis' => $nis,
                        'nisn' => $std['nisn'] ?: "NISN-{$nis}",
                        'full_name' => $std['name'],
                        'gender' => ($roll % 2 == 0) ? 'P' : 'L',
                        'created_at' => now(),
                        'updated_at' => now(),
                    ]);
                }

                DB::table('class_students')->updateOrInsert(
                    [
                        'class_id' => $currentClassId,
                        'student_id' => $studentId,
                    ],
                    [
                        'roll_number' => $roll++,
                        'updated_at' => now(),
                    ]
                );
            }
        }

        // 7. Exactly ONE Course Assignment as Working Sample (Kelas X E - PAK)
        // All real teachers have 0 assignments for now, and real classes have 0 grades.
        $xeClassId = $classIdMap['X E'] ?? 1;

        $sampleAssignmentId = DB::table('course_assignments')->insertGetId([
            'academic_year_id' => $academicYearId,
            'class_id' => $xeClassId,
            'subject_id' => $subjectMap['PAK'],
            'teacher_id' => $teacherAnie->id,
            'kktp' => 70,
            'weight_uh' => 0.70,
            'weight_assignment' => 0.30,
            'weight_tp_daily' => 0.80,
            'weight_block' => 0.20,
            'is_locked' => false,
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        $tps = [
            ['order' => 1, 'code' => 'TP 01', 'short' => 'Alkitab Firman Allah', 'desc' => 'Menganalisis Alkitab sebagai Firman Allah yang hidup dan pedoman hidup.'],
            ['order' => 2, 'code' => 'TP 02', 'short' => 'Hakikat Manusia Ciptaan Allah', 'desc' => 'Memahami hakikat manusia sebagai makhluk ciptaan Allah yang berharga.'],
            ['order' => 3, 'code' => 'TP 03', 'short' => 'Karya Keselamatan Kristus', 'desc' => 'Menghayati karya keselamatan Allah melalui pengorbanan Yesus Kristus.'],
            ['order' => 4, 'code' => 'TP 04', 'short' => 'Nilai Kristiani dalam Relasi', 'desc' => 'Menerapkan kasih dan kejujuran Kristiani dalam membangun relasi sesama.'],
            ['order' => 5, 'code' => 'TP 05', 'short' => 'Toleransi & Kebinekaan', 'desc' => 'Menunjukkan sikap toleran di tengah keberagaman bangsa Indonesia.'],
        ];

        $tpIds = [];
        foreach ($tps as $tp) {
            $tpId = DB::table('learning_objectives')->insertGetId([
                'course_assignment_id' => $sampleAssignmentId,
                'order_number' => $tp['order'],
                'code' => $tp['code'],
                'short_name' => $tp['short'],
                'description' => $tp['desc'],
                'material_scope' => $tp['short'],
                'created_at' => now(),
                'updated_at' => now(),
            ]);
            $tpIds[] = $tpId;
        }

        // Seed Sample Scores for X E students only (Demonstration of Gradebook & Legger)
        $sampleScoresBase = [
            ['uh_a' => 85, 'rem_a1' => null, 'tugas' => [88, 90, 85], 'blok' => 86],
            ['uh_a' => 62, 'rem_a1' => 74,   'tugas' => [75, 78, 80], 'blok' => 72],
            ['uh_a' => 92, 'rem_a1' => null, 'tugas' => [95, 90, 92], 'blok' => 94],
            ['uh_a' => 70, 'rem_a1' => null, 'tugas' => [82, 80, 85], 'blok' => 75],
            ['uh_a' => 58, 'rem_a1' => 68,   'tugas' => [70, 72, 75], 'blok' => 68],
        ];

        $studentsInXE = DB::table('class_students')
            ->where('class_id', $xeClassId)
            ->orderBy('roll_number')
            ->pluck('student_id')
            ->toArray();

        $kktp = 70;
        foreach ($studentsInXE as $idx => $studentId) {
            $preset = $sampleScoresBase[$idx % count($sampleScoresBase)];
            $lastTpFinal = 75;
            $lastPredicate = 'C';

            foreach ($tpIds as $tpIdx => $tpId) {
                $uhAOrig = max(55, min(100, $preset['uh_a'] + ($tpIdx * 2 - 3)));
                $remA1 = $preset['rem_a1'] ? max(60, min(85, $preset['rem_a1'] + $tpIdx)) : null;

                $effRem = $remA1 !== null ? ($remA1 >= $kktp ? $kktp : $remA1) : null;
                $finalUhA = max($uhAOrig, $effRem ?? $uhAOrig);
                $avgUh = $finalUhA;

                $tugasList = array_map(function($v) use ($tpIdx) {
                    return max(60, min(100, $v + ($tpIdx * 2)));
                }, $preset['tugas']);
                $avgTugas = count($tugasList) > 0 ? round(array_sum($tugasList) / count($tugasList), 1) : 0;

                $tpDaily = round(($avgUh * 0.70) + ($avgTugas * 0.30), 1);
                $blokScore = max(60, min(100, $preset['blok'] + ($tpIdx * 2)));
                $tpFinal = round(($tpDaily * 0.80) + ($blokScore * 0.20), 0);

                $interval = (100 - $kktp) / 3.0;
                $predicate = 'D';
                if ($tpFinal >= $kktp + 2 * $interval) {
                    $predicate = 'A';
                } elseif ($tpFinal >= $kktp + $interval) {
                    $predicate = 'B';
                } elseif ($tpFinal >= $kktp) {
                    $predicate = 'C';
                }

                $lastTpFinal = $tpFinal;
                $lastPredicate = $predicate;

                DB::table('assessment_scores')->insert([
                    'course_assignment_id' => $sampleAssignmentId,
                    'learning_objective_id' => $tpId,
                    'student_id' => $studentId,
                    'uh_scores' => json_encode([
                        'A' => ['orig' => $uhAOrig, 'rem1' => $remA1, 'rem2' => null],
                        'B' => ['orig' => null, 'rem1' => null, 'rem2' => null],
                        'C' => ['orig' => null, 'rem1' => null, 'rem2' => null],
                    ]),
                    'assignment_scores' => json_encode($tugasList),
                    'avg_uh' => $avgUh,
                    'avg_assignment' => $avgTugas,
                    'tp_daily_score' => $tpDaily,
                    'block_score' => $blokScore,
                    'tp_final_score' => $tpFinal,
                    'predicate' => $predicate,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
            }

            // Record course final grade for student in sample subject
            DB::table('student_course_grades')->updateOrInsert(
                [
                    'course_assignment_id' => $sampleAssignmentId,
                    'student_id' => $studentId,
                ],
                [
                    'final_score' => $lastTpFinal,
                    'final_predicate' => $lastPredicate,
                    'updated_at' => now(),
                ]
            );
        }
    }
}
