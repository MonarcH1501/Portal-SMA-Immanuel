<?php

namespace App\Services;

use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Process;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Cache;

class RaporMiniService
{
    /**
     * Get consolidated data for Rapor Mini for a given class (Cached for 300s to avoid egress spikes)
     */
    public function getRaporData(int $classId): array
    {
        return Cache::remember("rapor_mini_class_{$classId}", 300, function () use ($classId) {
            return $this->computeRaporData($classId);
        });
    }

    /**
     * Compute Rapor Mini data directly from database
     */
    public function computeRaporData(int $classId): array
    {
        $class = DB::table('classes')
            ->join('academic_years', 'classes.academic_year_id', '=', 'academic_years.id')
            ->leftJoin('users', 'classes.homeroom_teacher_id', '=', 'users.id')
            ->where('classes.id', $classId)
            ->select(
                'classes.*',
                'academic_years.code as academic_year_code',
                'academic_years.semester as academic_year_semester',
                'users.name as homeroom_teacher_name'
            )
            ->first();

        if (!$class) {
            throw new \Exception("Kelas tidak ditemukan");
        }

        // 1. All Course Assignments and Subjects for this class ordered by order_number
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
                'subjects.order_number',
                'subjects.parent_group',
                'subjects.is_post_block',
                'users.name as teacher_name'
            )
            ->orderBy('subjects.order_number', 'asc')
            ->get();

        // 2. All Learning Objectives for each assignment
        $assignmentIds = $assignments->pluck('assignment_id')->toArray();
        $los = DB::table('learning_objectives')
            ->whereIn('course_assignment_id', $assignmentIds)
            ->orderBy('order_number', 'asc')
            ->get()
            ->groupBy('course_assignment_id');

        // 3. All Enrolled Students in this class
        $students = DB::table('class_students')
            ->join('students', 'class_students.student_id', '=', 'students.id')
            ->where('class_students.class_id', $classId)
            ->whereNull('students.deleted_at')
            ->orderBy('students.full_name', 'asc')
            ->select(
                'students.id as student_id',
                'students.nis',
                'students.nisn',
                'students.full_name',
                'class_students.roll_number'
            )
            ->get();

        // 4. Assessment Scores for this class (Egress-optimized: strictly columns used, non-null only, no heavy JSON)
        $scoresRaw = DB::table('assessment_scores')
            ->whereIn('course_assignment_id', $assignmentIds)
            ->where(function ($q) {
                $q->whereNotNull('tp_final_score')
                  ->orWhereNotNull('tp_daily_score')
                  ->orWhereNotNull('avg_uh');
            })
            ->select('student_id', 'course_assignment_id', 'learning_objective_id', 'tp_final_score', 'tp_daily_score', 'avg_uh')
            ->get();

        $scoresByStudentAndAssignment = [];
        foreach ($scoresRaw as $sc) {
            $scoresByStudentAndAssignment[$sc->student_id][$sc->course_assignment_id][$sc->learning_objective_id] = $sc;
        }

        // 4b. Official Course Grades from student_course_grades (authoritative source)
        $courseGradesRaw = DB::table('student_course_grades')
            ->whereIn('course_assignment_id', $assignmentIds)
            ->whereNotNull('final_score')
            ->select('student_id', 'course_assignment_id', 'final_score')
            ->get();

        $courseGradesByStudentAndAssignment = [];
        foreach ($courseGradesRaw as $cg) {
            $courseGradesByStudentAndAssignment[$cg->student_id][$cg->course_assignment_id] = (float)$cg->final_score;
        }

        // 5. Attendances
        $attendancesRaw = DB::table('student_attendances')
            ->where('class_id', $classId)
            ->get()
            ->keyBy('student_id');

        // 6. Build component subjects based on class level (X vs XI/XII)
        $isSeniorGrade = in_array($class->level, ['XI', 'XII']);

        $assignmentByCode = [];
        foreach ($assignments as $a) {
            $assignmentByCode[$a->subject_code] = $a;
        }

        $wajibCodes = ['PAK', 'PKN', 'BIND', 'MAT', 'SEJ', 'BING', 'SBK', 'PJOK'];
        $standardCodes = ['PAK', 'PKN', 'BIND', 'MAT', 'SBK', 'PJOK', 'INF', 'FIS', 'KIM', 'BIO', 'SEJ', 'GEO', 'SOS', 'EKO', 'BING', 'BMAND'];

        // For senior grade, determine the 4 elective assignments for this class
        $pilihanAssignments = $assignments->filter(function ($a) use ($wajibCodes) {
            return !in_array($a->subject_code, $wajibCodes);
        })->values();

        $defaultClassKkm = \App\Http\Controllers\Api\AcademicSetupController::getDefaultKktpByLevel($class->level);

        // Helper to calculate score for a subject assignment and student
        $computeScore = function ($assign, $studentId, $fallbackPostBlock = false) use ($los, $scoresByStudentAndAssignment, $courseGradesByStudentAndAssignment, $defaultClassKkm) {
            $kkm = $assign ? (int)$assign->kktp : $defaultClassKkm;
            $isPostBlock = $assign ? (bool)$assign->is_post_block : $fallbackPostBlock;

            $tpScores = [];
            $validNumbers = [];

            if ($assign) {
                $assignLos = $los->get($assign->assignment_id) ?? collect();
                $studentScores = $scoresByStudentAndAssignment[$studentId][$assign->assignment_id] ?? [];

                for ($tpIdx = 1; $tpIdx <= 7; $tpIdx++) {
                    $lo = $assignLos->firstWhere('order_number', $tpIdx);
                    if ($lo && isset($studentScores[$lo->id])) {
                        $sc = $studentScores[$lo->id];
                        $val = $sc->tp_final_score ?? $sc->tp_daily_score ?? $sc->avg_uh;
                        if ($val !== null && $val !== '') {
                            $num = round((float)$val, 0);
                            $tpScores[] = $num;
                            $validNumbers[] = $num;
                        } else {
                            $tpScores[] = '-';
                        }
                    } else {
                        $tpScores[] = '-';
                    }
                }
            } else {
                $tpScores = array_fill(0, 7, '-');
            }

            $officialCourseScore = ($assign && isset($courseGradesByStudentAndAssignment[$studentId][$assign->assignment_id]))
                ? $courseGradesByStudentAndAssignment[$studentId][$assign->assignment_id]
                : null;

            $rerata = '-';
            if ($isPostBlock && empty($validNumbers) && $officialCourseScore === null) {
                $rerata = '-';
            } elseif ($officialCourseScore !== null) {
                $rerata = (int)round($officialCourseScore, 0);
            } elseif (!empty($validNumbers)) {
                $rerata = (int)round(array_sum($validNumbers) / count($validNumbers), 0);
            }

            return [
                'kkm' => $kkm,
                'tp' => $tpScores,
                'rerata' => $rerata,
                'is_post_block' => $isPostBlock,
            ];
        };

        $formattedStudents = [];
        foreach ($students as $st) {
            $subjectScores = [];
            $subjectsForDocx = [];
            $kelompokA = [];
            $kelompokB = [];

            if ($isSeniorGrade) {
                // 1. Kelompok A (Wajib - 8 mapel)
                $wajibNames = [
                    'PAK' => 'Pendidikan Agama dan Budi Pekerti',
                    'PKN' => 'Pendidikan Pancasila',
                    'BIND' => 'Bahasa Indonesia',
                    'MAT' => 'Matematika',
                    'SEJ' => 'Sejarah Indonesia',
                    'BING' => 'Bahasa Inggris',
                    'SBK' => 'Seni Budaya',
                    'PJOK' => 'Penjasorkes',
                ];

                foreach ($wajibCodes as $code) {
                    $assign = $assignmentByCode[$code] ?? null;
                    $scoreData = $computeScore($assign, $st->student_id, in_array($code, ['SBK']));
                    $name = $wajibNames[$code] ?? ($assign ? $assign->subject_name : $code);

                    $subjectScores[$code] = $scoreData;

                    $item = [
                        'code' => $code,
                        'name' => $name,
                        'kkm' => $scoreData['kkm'],
                        'tp' => $scoreData['tp'],
                        'rerata' => $scoreData['rerata'],
                        'is_post_block' => $scoreData['is_post_block'],
                    ];
                    $kelompokA[] = $item;
                    $subjectsForDocx[] = $item;
                }

                // 2. Kelompok B (Pilihan / Peminatan - 4 mapel)
                foreach ($pilihanAssignments as $assign) {
                    $scoreData = $computeScore($assign, $st->student_id);
                    $subjectScores[$assign->subject_code] = $scoreData;

                    $item = [
                        'code' => $assign->subject_code,
                        'name' => $assign->subject_name,
                        'kkm' => $scoreData['kkm'],
                        'tp' => $scoreData['tp'],
                        'rerata' => $scoreData['rerata'],
                        'is_post_block' => $scoreData['is_post_block'],
                    ];
                    $kelompokB[] = $item;
                    $subjectsForDocx[] = $item;
                }

                $ipaRerata = '-';
                $ipsRerata = '-';
            } else {
                // Grade 10 logic (16 mapel standar)
                foreach ($standardCodes as $code) {
                    $assign = $assignmentByCode[$code] ?? null;
                    $scoreData = $computeScore($assign, $st->student_id, in_array($code, ['PKN', 'SBK']));

                    $subjectScores[$code] = $scoreData;
                    $subjectsForDocx[] = [
                        'code' => $code,
                        'name' => $assign ? $assign->subject_name : $code,
                        'kkm' => $scoreData['kkm'],
                        'tp' => $scoreData['tp'],
                        'rerata' => $scoreData['rerata'],
                    ];
                }

                // Compute IPA group average (FIS, KIM, BIO)
                $ipaScores = [];
                foreach (['FIS', 'KIM', 'BIO'] as $c) {
                    if (isset($subjectScores[$c]) && is_numeric($subjectScores[$c]['rerata'])) {
                        $ipaScores[] = (int)$subjectScores[$c]['rerata'];
                    }
                }
                $ipaRerata = !empty($ipaScores) ? (int)round(array_sum($ipaScores) / count($ipaScores), 0) : '-';

                // Compute IPS group average (SEJ, GEO, SOS, EKO)
                $ipsScores = [];
                foreach (['SEJ', 'GEO', 'SOS', 'EKO'] as $c) {
                    if (isset($subjectScores[$c]) && is_numeric($subjectScores[$c]['rerata'])) {
                        $ipsScores[] = (int)$subjectScores[$c]['rerata'];
                    }
                }
                $ipsRerata = !empty($ipsScores) ? (int)round(array_sum($ipsScores) / count($ipsScores), 0) : '-';
            }

            // Attendance
            $attRecord = $attendancesRaw->get($st->student_id);
            $attendance = [
                'sakit' => $attRecord ? (int)$attRecord->sakit : 0,
                'izin' => $attRecord ? (int)$attRecord->izin : 0,
                'alpa' => $attRecord ? (int)$attRecord->alpa : 0,
                'notes' => $attRecord ? $attRecord->notes : null,
            ];

            $formattedStudents[] = [
                'student_id' => $st->student_id,
                'roll_number' => $st->roll_number,
                'nis' => $st->nis,
                'nisn' => $st->nisn,
                'full_name' => $st->full_name,
                'subject_scores' => $subjectScores,
                'kelompok_a' => $kelompokA,
                'kelompok_b' => $kelompokB,
                'subjects_for_docx' => $subjectsForDocx,
                'ipa_rerata' => $ipaRerata,
                'ips_rerata' => $ipsRerata,
                'attendance' => $attendance,
            ];
        }

        return [
            'class' => [
                'id' => $class->id,
                'name' => $class->name,
                'level' => $class->level,
                'unit' => $class->unit,
                'academic_year' => $class->academic_year_code,
                'semester' => strtoupper($class->academic_year_semester),
                'homeroom_teacher' => $class->homeroom_teacher_name ?: 'Wali Kelas',
                'school_name' => 'SMA K. Immanuel Pontianak',
                'curriculum' => 'Merdeka',
                'city' => 'Pontianak',
                'date' => '6 Oktober 2025',
            ],
            'subjects' => $assignments,
            'students' => $formattedStudents,
        ];
    }

    /**
     * Save student attendances in bulk
     */
    public function saveAttendance(int $classId, array $records): void
    {
        $class = DB::table('classes')->where('id', $classId)->first();
        if (!$class) {
            throw new \Exception("Kelas tidak ditemukan");
        }

        $now = now();
        foreach ($records as $item) {
            $studentId = $item['student_id'] ?? null;
            if (!$studentId) continue;

            DB::table('student_attendances')->updateOrInsert(
                [
                    'class_id' => $classId,
                    'student_id' => $studentId,
                ],
                [
                    'academic_year_id' => $class->academic_year_id,
                    'sakit' => max(0, (int)($item['sakit'] ?? 0)),
                    'izin' => max(0, (int)($item['izin'] ?? 0)),
                    'alpa' => max(0, (int)($item['alpa'] ?? 0)),
                    'notes' => $item['notes'] ?? null,
                    'updated_at' => $now,
                ]
            );
        }

        // Invalidate cached Rapor Mini data for this class
        Cache::forget("rapor_mini_class_{$classId}");
    }

    /**
     * Generate Rapor Mini DOCX
     */
    public function generateDocx(int $classId, ?int $studentId = null): string
    {
        $raporData = $this->getRaporData($classId);

        $selectedStudents = $raporData['students'];
        if ($studentId) {
            $selectedStudents = array_values(array_filter($selectedStudents, function ($s) use ($studentId) {
                return $s['student_id'] == $studentId;
            }));
            if (empty($selectedStudents)) {
                throw new \Exception("Siswa tidak ditemukan dalam kelas ini");
            }
        }

        $isSeniorGrade = in_array($raporData['class']['level'], ['XI', 'XII']);

        if ($isSeniorGrade) {
            $templatePath = storage_path('templates/rapor_mini_template_grade11_12.docx');
            if (!file_exists($templatePath)) {
                $fallback = base_path('../0. Rapor Mini - XI G.docx');
                if (file_exists($fallback)) {
                    $templatePath = $fallback;
                } else {
                    throw new \Exception("Template DOCX Kelas 11/12 tidak ditemukan di storage");
                }
            }
        } else {
            $templatePath = storage_path('templates/rapor_mini_template_grade10.docx');
            if (!file_exists($templatePath)) {
                $templatePath = storage_path('templates/rapor_mini_template.docx');
                if (!file_exists($templatePath)) {
                    $fallback = base_path('../X E/0. Rapor Mini - 10E.docx');
                    if (file_exists($fallback)) {
                        $templatePath = $fallback;
                    } else {
                        throw new \Exception("Template DOCX Kelas 10 tidak ditemukan di storage");
                    }
                }
            }
        }

        $studentsPayload = [];
        foreach ($selectedStudents as $st) {
            $studentsPayload[] = [
                'nama' => $st['full_name'],
                'nis' => $st['nis'],
                'kelas' => $raporData['class']['name'],
                'level' => $raporData['class']['level'],
                'tahun' => $raporData['class']['academic_year'],
                'semester' => $raporData['class']['semester'],
                'tanggal' => $raporData['class']['date'],
                'wali_kelas' => $raporData['class']['homeroom_teacher'],
                'subjects' => $st['subjects_for_docx'],
                'ipa_rerata' => $st['ipa_rerata'],
                'ips_rerata' => $st['ips_rerata'],
                'attendance' => $st['attendance'],
                'template_type' => $isSeniorGrade ? 'grade11_12' : 'grade10',
            ];
        }

        $tempDir = storage_path('app/temp');
        if (!file_exists($tempDir)) {
            mkdir($tempDir, 0777, true);
        }

        $jsonInputPath = $tempDir . '/rapor_input_' . uniqid() . '.json';
        file_put_contents($jsonInputPath, json_encode(['students' => $studentsPayload], JSON_UNESCAPED_UNICODE));

        $outputFileName = count($studentsPayload) === 1
            ? 'Rapor_Mini_' . str_replace(' ', '_', $studentsPayload[0]['nama']) . '.docx'
            : 'Rapor_Mini_Kelas_' . str_replace(' ', '_', $raporData['class']['name']) . '.docx';

        $outputDocxPath = $tempDir . '/' . uniqid() . '_' . $outputFileName;

        $scriptPath = app_path('Scripts/generate_rapor_mini.py');

        $command = [
            'python',
            $scriptPath,
            '--template',
            $templatePath,
            '--input',
            $jsonInputPath,
            '--output',
            $outputDocxPath,
        ];

        $process = Process::run($command);

        // Clean up input json
        if (file_exists($jsonInputPath)) {
            @unlink($jsonInputPath);
        }

        if (!$process->successful() || !file_exists($outputDocxPath)) {
            Log::error("Failed to generate Rapor Mini docx: " . $process->errorOutput());
            throw new \Exception("Gagal mengenerate Rapor Mini DOCX: " . $process->errorOutput());
        }

        return $outputDocxPath;
    }
}
