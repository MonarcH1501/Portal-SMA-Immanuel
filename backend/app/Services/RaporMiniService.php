<?php

namespace App\Services;

use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Process;
use Illuminate\Support\Facades\Log;

class RaporMiniService
{
    /**
     * Get consolidated data for Rapor Mini for a given class
     */
    public function getRaporData(int $classId): array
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
            ->orderBy('class_students.roll_number', 'asc')
            ->select(
                'students.id as student_id',
                'students.nis',
                'students.nisn',
                'students.full_name',
                'class_students.roll_number'
            )
            ->get();

        // 4. Assessment Scores for this class
        $scoresRaw = DB::table('assessment_scores')
            ->whereIn('course_assignment_id', $assignmentIds)
            ->get();

        $scoresByStudentAndAssignment = [];
        foreach ($scoresRaw as $sc) {
            $scoresByStudentAndAssignment[$sc->student_id][$sc->course_assignment_id][$sc->learning_objective_id] = $sc;
        }

        // 5. Attendances
        $attendancesRaw = DB::table('student_attendances')
            ->where('class_id', $classId)
            ->get()
            ->keyBy('student_id');

        // 6. Build the 16 standard component subjects
        // In Immanuel Rapor Mini:
        // 1: PAK, 2: PKN, 3: BIND, 4: MAT, 5: SBK, 6: PJOK, 7: INF
        // 8: IPA (FIS, KIM, BIO)
        // 9: IPS (SEJ, GEO, SOS, EKO)
        // 10: BING, 11: BMAND
        $standardCodes = ['PAK', 'PKN', 'BIND', 'MAT', 'SBK', 'PJOK', 'INF', 'FIS', 'KIM', 'BIO', 'SEJ', 'GEO', 'SOS', 'EKO', 'BING', 'BMAND'];
        $assignmentByCode = [];
        foreach ($assignments as $a) {
            $assignmentByCode[$a->subject_code] = $a;
        }

        $formattedStudents = [];
        foreach ($students as $st) {
            $subjectScores = [];
            $subjectsForDocx = [];

            // Compute scores for each standard code
            foreach ($standardCodes as $code) {
                $assign = $assignmentByCode[$code] ?? null;
                $kkm = $assign ? (int)$assign->kktp : 70;
                $isPostBlock = $assign ? (bool)$assign->is_post_block : in_array($code, ['PKN', 'SBK']);

                $tpScores = [];
                $validNumbers = [];

                if ($assign) {
                    $assignLos = $los->get($assign->assignment_id) ?? collect();
                    $studentScores = $scoresByStudentAndAssignment[$st->student_id][$assign->assignment_id] ?? [];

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

                $rerata = '-';
                if ($isPostBlock && empty($validNumbers)) {
                    $rerata = '-';
                } elseif (!empty($validNumbers)) {
                    $rerata = (int)round(array_sum($validNumbers) / count($validNumbers), 0);
                }

                $subjectScores[$code] = [
                    'kkm' => $kkm,
                    'tp' => $tpScores,
                    'rerata' => $rerata,
                    'is_post_block' => $isPostBlock,
                ];

                $subjectsForDocx[] = [
                    'kkm' => $kkm,
                    'tp' => $tpScores,
                    'rerata' => $rerata,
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

        $templatePath = storage_path('templates/rapor_mini_template.docx');
        if (!file_exists($templatePath)) {
            // fallback to workspace X E
            $fallback = base_path('../X E/0. Rapor Mini - 10E.docx');
            if (file_exists($fallback)) {
                $templatePath = $fallback;
            } else {
                throw new \Exception("Template DOCX tidak ditemukan di storage");
            }
        }

        $studentsPayload = [];
        foreach ($selectedStudents as $st) {
            $studentsPayload[] = [
                'nama' => $st['full_name'],
                'nis' => $st['nis'],
                'kelas' => $raporData['class']['name'],
                'tahun' => $raporData['class']['academic_year'],
                'semester' => $raporData['class']['semester'],
                'tanggal' => $raporData['class']['date'],
                'wali_kelas' => $raporData['class']['homeroom_teacher'],
                'subjects' => $st['subjects_for_docx'],
                'ipa_rerata' => $st['ipa_rerata'],
                'ips_rerata' => $st['ips_rerata'],
                'attendance' => $st['attendance'],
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
