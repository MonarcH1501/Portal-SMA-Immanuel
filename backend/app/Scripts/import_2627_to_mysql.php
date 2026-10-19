<?php

/**
 * Import X E 2627 parsed data into Laragon MySQL (and SQLite)
 */

$jsonPath = __DIR__ . '/2627_parsed_data.json';
if (!file_exists($jsonPath)) {
    die("Parsed JSON not found: {$jsonPath}\n");
}

$data = json_decode(file_get_contents($jsonPath), true);
if (!$data) {
    die("Invalid JSON data in {$jsonPath}\n");
}

$mysql = new PDO("mysql:host=127.0.0.1;port=3306;dbname=portal_ski;charset=utf8mb4", "root", "");
$mysql->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

// Also prepare sqlite connection
$sqlitePath = __DIR__ . '/../../database/database.sqlite';
$sqlite = file_exists($sqlitePath) ? new PDO("sqlite:{$sqlitePath}") : null;
if ($sqlite) {
    $sqlite->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
}

// 1. Get Class 1 info
$classStmt = $mysql->query("SELECT * FROM classes WHERE id = 1");
$class = $classStmt->fetch(PDO::FETCH_ASSOC);
if (!$class) {
    die("Class ID 1 not found in MySQL!\n");
}
echo "Target Class: ID {$class['id']} - {$class['name']} (Academic Year ID: {$class['academic_year_id']})\n";

// 2. Student map: nis -> id
$studentStmt = $mysql->query("
    SELECT s.id, s.nis, s.full_name 
    FROM class_students cs 
    JOIN students s ON cs.student_id = s.id 
    WHERE cs.class_id = 1
");
$students = [];
while ($row = $studentStmt->fetch(PDO::FETCH_ASSOC)) {
    $students[$row['nis']] = $row;
}
echo "Loaded " . count($students) . " students enrolled in Class 1.\n";

// 3. User map: name/keyword -> id
$userStmt = $mysql->query("SELECT id, name, email FROM users");
$allUsers = $userStmt->fetchAll(PDO::FETCH_ASSOC);

function findTeacherId($nameKeyword, $allUsers, $defaultId = 1) {
    if (!$nameKeyword) return $defaultId;
    $cleanKey = strtolower(trim($nameKeyword));
    
    // Exact or substring match
    foreach ($allUsers as $u) {
        $uName = strtolower($u['name']);
        if (str_contains($uName, $cleanKey) || str_contains($cleanKey, $uName)) {
            return $u['id'];
        }
    }
    // Match parts
    $parts = explode(' ', $cleanKey);
    foreach ($parts as $p) {
        if (strlen($p) > 3) {
            foreach ($allUsers as $u) {
                if (str_contains(strtolower($u['name']), $p)) {
                    return $u['id'];
                }
            }
        }
    }
    return $defaultId;
}

$defaultTeacherByCode = [
    'MAT' => 'Jessica Arista',
    'SBK' => 'Handoyo',
    'SEJ' => 'Yosef Arif Gunawan',
    'SOS' => 'Radha Novelina',
    'EKO' => 'Desniat Ratnasari',
    'BING' => 'Suhendra',
    'BMAND' => 'Ang Kian Chye',
];

$now = date('Y-m-d H:i:s');
$totalTpCreated = 0;
$totalScoresImported = 0;
$totalGradesImported = 0;

foreach ($data as $code => $subData) {
    echo "\n=== Importing {$code} ({$subData['file']}) ===\n";
    $subId = $subData['subject_id'];
    $kktp = $subData['kktp'] ?: 70;
    
    // Determine teacher
    $rawTeacher = $subData['teacher_name'];
    if (!$rawTeacher || str_contains(strtoupper($rawTeacher), 'DIISI')) {
        $rawTeacher = $defaultTeacherByCode[$code] ?? 'Budi Santoso';
    }
    $teacherId = findTeacherId($rawTeacher, $allUsers, 6);
    
    echo "Teacher: {$rawTeacher} -> User ID {$teacherId}, KKTP: {$kktp}\n";
    
    // Ensure course_assignment exists
    $caStmt = $mysql->prepare("SELECT id FROM course_assignments WHERE class_id = 1 AND subject_id = ?");
    $caStmt->execute([$subId]);
    $ca = $caStmt->fetch(PDO::FETCH_ASSOC);
    
    if ($ca) {
        $caId = $ca['id'];
        $updCa = $mysql->prepare("UPDATE course_assignments SET teacher_id = ?, kktp = ?, updated_at = ? WHERE id = ?");
        $updCa->execute([$teacherId, $kktp, $now, $caId]);
    } else {
        $insCa = $mysql->prepare("
            INSERT INTO course_assignments (academic_year_id, class_id, subject_id, teacher_id, kktp, weight_uh, weight_assignment, weight_tp_daily, weight_block, is_locked, created_at, updated_at) 
            VALUES (1, 1, ?, ?, ?, 0.70, 0.30, 0.80, 0.20, 0, ?, ?)
        ");
        $insCa->execute([$subId, $teacherId, $kktp, $now, $now]);
        $caId = $mysql->lastInsertId();
    }
    
    // Also update SQLite if connected
    if ($sqlite) {
        $sqlite->exec("UPDATE course_assignments SET teacher_id = {$teacherId}, kktp = {$kktp} WHERE class_id = 1 AND subject_id = {$subId}");
    }
    
    // 4. Learning Objectives (TPs)
    $tps = $subData['tps'] ?? [];
    $loIdMap = []; // order_number -> lo_id
    
    foreach ($tps as $orderNum => $tpInfo) {
        $orderInt = (int)$orderNum;
        $tpCode = $tpInfo['code'] ?: "TP-{$orderInt}";
        $desc = $tpInfo['description'] ?: "Tujuan Pembelajaran {$orderInt}";
        $shortName = mb_substr($desc, 0, 50);
        
        $loStmt = $mysql->prepare("SELECT id FROM learning_objectives WHERE course_assignment_id = ? AND order_number = ?");
        $loStmt->execute([$caId, $orderInt]);
        $lo = $loStmt->fetch(PDO::FETCH_ASSOC);
        
        if ($lo) {
            $loId = $lo['id'];
            $updLo = $mysql->prepare("UPDATE learning_objectives SET code = ?, description = ?, short_name = ?, updated_at = ? WHERE id = ?");
            $updLo->execute([$tpCode, $desc, $shortName, $now, $loId]);
        } else {
            $insLo = $mysql->prepare("
                INSERT INTO learning_objectives (course_assignment_id, order_number, code, short_name, description, material_scope, created_at, updated_at) 
                VALUES (?, ?, ?, ?, ?, '', ?, ?)
            ");
            $insLo->execute([$caId, $orderInt, $tpCode, $shortName, $desc, $now, $now]);
            $loId = $mysql->lastInsertId();
            $totalTpCreated++;
        }
        $loIdMap[$orderInt] = $loId;
    }
    echo "Synchronized " . count($loIdMap) . " Learning Objectives (TPs).\n";
    
    // 5. Assessment Scores
    $teoriSummary = $subData['teori_summary'] ?? [];
    $scoreCount = 0;
    
    foreach ($tps as $orderNum => $tpInfo) {
        $orderInt = (int)$orderNum;
        $loId = $loIdMap[$orderInt] ?? null;
        if (!$loId) continue;
        
        $tpStudents = $tpInfo['students'] ?? [];
        
        foreach ($tpStudents as $nis => $sScores) {
            $st = $students[$nis] ?? null;
            if (!$st) continue;
            $studentId = $st['id'];
            
            // Check if there are any scores
            $uhScores = $sScores['uh_scores'] ?? [];
            $assignScores = $sScores['assignment_scores'] ?? [];
            $avgUh = $sScores['avg_uh'] ?? null;
            $avgAssign = $sScores['avg_assignment'] ?? null;
            $tpDaily = $sScores['tp_daily_score'] ?? null;
            $blockScore = $sScores['block_score'] ?? null;
            
            // Also check teori_summary for this student & TP
            $tpFinalFromTeori = $teoriSummary[$nis]['tp_scores'][$orderInt] ?? null;
            
            $tpFinal = null;
            if ($tpFinalFromTeori !== null) {
                $tpFinal = (float)$tpFinalFromTeori;
            } elseif ($tpDaily !== null && $blockScore !== null) {
                $tpFinal = round(((2 * (float)$tpDaily) + (1 * (float)$blockScore)) / 3, 0);
            } elseif ($tpDaily !== null) {
                $tpFinal = round((float)$tpDaily, 0);
            } elseif ($avgUh !== null) {
                $tpFinal = round((float)$avgUh, 0);
            }
            
            $hasAnyData = !empty($assignScores) || $avgUh !== null || $tpDaily !== null || $blockScore !== null || $tpFinal !== null;
            foreach ($uhScores as $uhKey => $uhObj) {
                if (($uhObj['orig'] ?? null) !== null || ($uhObj['rem1'] ?? null) !== null) {
                    $hasAnyData = true;
                    break;
                }
            }
            
            if (!$hasAnyData) {
                continue;
            }
            
            $predicate = null;
            if ($tpFinal !== null) {
                if ($tpFinal >= 90) $predicate = 'A';
                elseif ($tpFinal >= 80) $predicate = 'B';
                elseif ($tpFinal >= $kktp) $predicate = 'C';
                else $predicate = 'D';
            }
            
            // Upsert into assessment_scores
            $chkScore = $mysql->prepare("
                SELECT id FROM assessment_scores 
                WHERE course_assignment_id = ? AND learning_objective_id = ? AND student_id = ?
            ");
            $chkScore->execute([$caId, $loId, $studentId]);
            $existingScore = $chkScore->fetch(PDO::FETCH_ASSOC);
            
            $jsonUh = json_encode($uhScores);
            $jsonAssign = json_encode($assignScores);
            
            if ($existingScore) {
                $updScore = $mysql->prepare("
                    UPDATE assessment_scores 
                    SET uh_scores = ?, assignment_scores = ?, avg_uh = ?, avg_assignment = ?, 
                        tp_daily_score = ?, block_score = ?, tp_final_score = ?, predicate = ?, updated_at = ?
                    WHERE id = ?
                ");
                $updScore->execute([$jsonUh, $jsonAssign, $avgUh, $avgAssign, $tpDaily, $blockScore, $tpFinal, $predicate, $now, $existingScore['id']]);
            } else {
                $insScore = $mysql->prepare("
                    INSERT INTO assessment_scores 
                    (course_assignment_id, learning_objective_id, student_id, uh_scores, assignment_scores, avg_uh, avg_assignment, tp_daily_score, block_score, tp_final_score, predicate, created_at, updated_at)
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                ");
                $insScore->execute([$caId, $loId, $studentId, $jsonUh, $jsonAssign, $avgUh, $avgAssign, $tpDaily, $blockScore, $tpFinal, $predicate, $now, $now]);
            }
            $scoreCount++;
        }
    }
    echo "Upserted {$scoreCount} TP assessment score rows.\n";
    $totalScoresImported += $scoreCount;
    
    // 6. Student Course Grades (Final Score and Narrative from Teori)
    $gradeCount = 0;
    foreach ($teoriSummary as $nis => $tRow) {
        $st = $students[$nis] ?? null;
        if (!$st) continue;
        $studentId = $st['id'];
        
        $finalScore = $tRow['final_score'] ?? null;
        $narrative = $tRow['narrative'] ?? null;
        
        if ($finalScore === null && empty($narrative)) {
            continue;
        }
        
        $finalPred = null;
        if ($finalScore !== null) {
            if ($finalScore >= 90) $finalPred = 'A';
            elseif ($finalScore >= 80) $finalPred = 'B';
            elseif ($finalScore >= $kktp) $finalPred = 'C';
            else $finalPred = 'D';
        }
        
        $chkGrade = $mysql->prepare("
            SELECT id FROM student_course_grades 
            WHERE course_assignment_id = ? AND student_id = ?
        ");
        $chkGrade->execute([$caId, $studentId]);
        $existingGrade = $chkGrade->fetch(PDO::FETCH_ASSOC);
        
        if ($existingGrade) {
            $updGrade = $mysql->prepare("
                UPDATE student_course_grades 
                SET final_score = ?, final_predicate = ?, narrative_description = ?, updated_at = ?
                WHERE id = ?
            ");
            $updGrade->execute([$finalScore, $finalPred, $narrative, $now, $existingGrade['id']]);
        } else {
            $insGrade = $mysql->prepare("
                INSERT INTO student_course_grades 
                (course_assignment_id, student_id, final_score, final_predicate, highest_tp_id, lowest_tp_id, narrative_description, created_at, updated_at)
                VALUES (?, ?, ?, ?, NULL, NULL, ?, ?, ?)
            ");
            $insGrade->execute([$caId, $studentId, $finalScore, $finalPred, $narrative, $now, $now]);
        }
        $gradeCount++;
    }
    echo "Upserted {$gradeCount} final course grade records.\n";
    $totalGradesImported += $gradeCount;
}

echo "\n============================================\n";
echo "IMPORT COMPLETE TO LARAGON MYSQL (portal_ski)!\n";
echo "Total TP assessment scores imported: {$totalScoresImported}\n";
echo "Total student course grades imported: {$totalGradesImported}\n";
echo "============================================\n";

// Also run SQLite sync if SQLite exists
if ($sqlite) {
    echo "Now mirroring data to SQLite backup...\n";
    require_once __DIR__ . '/../../vendor/autoload.php';
    // Transfer from mysql to sqlite
    $tables = ['course_assignments', 'learning_objectives', 'assessment_scores', 'student_course_grades'];
    $sqlite->exec("PRAGMA foreign_keys = OFF;");
    foreach ($tables as $t) {
        $whereCol = ($t === 'course_assignments') ? 'id' : 'course_assignment_id';
        $sqlite->exec("DELETE FROM `{$t}` WHERE {$whereCol} IN (SELECT id FROM course_assignments WHERE class_id = 1)");
        $mRows = $mysql->query("SELECT * FROM `{$t}` WHERE {$whereCol} IN (SELECT id FROM course_assignments WHERE class_id = 1)")->fetchAll(PDO::FETCH_ASSOC);
        if (!empty($mRows)) {
            $cols = array_keys($mRows[0]);
            $qCols = implode(', ', array_map(fn($c) => "`{$c}`", $cols));
            $qVals = implode(', ', array_map(fn($c) => ":{$c}", $cols));
            $insStmt = $sqlite->prepare("INSERT OR REPLACE INTO `{$t}` ({$qCols}) VALUES ({$qVals})");
            foreach ($mRows as $r) {
                $insStmt->execute($r);
            }
        }
    }
    $sqlite->exec("PRAGMA foreign_keys = ON;");
    echo "SQLite backup mirrored successfully!\n";
}
