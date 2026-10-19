<?php
try {
    $mysql = new PDO("mysql:host=127.0.0.1;port=3306;dbname=portal_ski;charset=utf8mb4", "root", "");
    $mysql->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    echo "MySQL (port 3306) connected successfully!\n";
    
    $classes = $mysql->query("SELECT id, name, level, academic_year_id FROM classes")->fetchAll(PDO::FETCH_ASSOC);
    echo "Classes count in MySQL: " . count($classes) . "\n";
    foreach ($classes as $c) {
        echo "  [{$c['id']}] {$c['name']} (Level: {$c['level']}, Year: {$c['academic_year_id']})\n";
    }

    $subjects = $mysql->query("SELECT id, code, name, default_kktp FROM subjects")->fetchAll(PDO::FETCH_ASSOC);
    echo "\nSubjects count in MySQL: " . count($subjects) . "\n";
    foreach ($subjects as $s) {
        echo "  [{$s['id']}] {$s['code']} - {$s['name']} (KKTP: {$s['default_kktp']})\n";
    }

    $studentsCount = $mysql->query("SELECT count(*) FROM students")->fetchColumn();
    $classStudentsCount = $mysql->query("SELECT count(*) FROM class_students")->fetchColumn();
    echo "\nStudents count in MySQL: {$studentsCount}\n";
    echo "Class-Students mappings in MySQL: {$classStudentsCount}\n";

    $academicYears = $mysql->query("SELECT * FROM academic_years")->fetchAll(PDO::FETCH_ASSOC);
    echo "\nAcademic Years in MySQL:\n";
    foreach ($academicYears as $ay) {
        echo "  [{$ay['id']}] {$ay['code']} - {$ay['semester']} (Active: {$ay['is_active']})\n";
    }

} catch (Exception $e) {
    echo "MySQL Error: " . $e->getMessage() . "\n";
}

$sqlitePath = __DIR__ . '/../../database/database.sqlite';
if (file_exists($sqlitePath)) {
    try {
        $sqlite = new PDO("sqlite:{$sqlitePath}");
        $sqlite->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        echo "\n--- SQLite Database Inspection ---\n";
        
        $classes = $sqlite->query("SELECT id, name, level, academic_year_id FROM classes")->fetchAll(PDO::FETCH_ASSOC);
        echo "Classes count in SQLite: " . count($classes) . "\n";
        foreach ($classes as $c) {
            echo "  [{$c['id']}] {$c['name']} (Level: {$c['level']}, Year: {$c['academic_year_id']})\n";
        }

        $subjects = $sqlite->query("SELECT id, code, name, default_kktp FROM subjects")->fetchAll(PDO::FETCH_ASSOC);
        echo "\nSubjects count in SQLite: " . count($subjects) . "\n";
        foreach ($subjects as $s) {
            echo "  [{$s['id']}] {$s['code']} - {$s['name']} (KKTP: {$s['default_kktp']})\n";
        }

        $studentsCount = $sqlite->query("SELECT count(*) FROM students")->fetchColumn();
        $classStudentsCount = $sqlite->query("SELECT count(*) FROM class_students")->fetchColumn();
        $courseAssignmentsCount = $sqlite->query("SELECT count(*) FROM course_assignments")->fetchColumn();
        $assessmentScoresCount = $sqlite->query("SELECT count(*) FROM assessment_scores")->fetchColumn();
        $studentCourseGradesCount = $sqlite->query("SELECT count(*) FROM student_course_grades")->fetchColumn();
        
        echo "\nStudents count in SQLite: {$studentsCount}\n";
        echo "Class-Students mappings: {$classStudentsCount}\n";
        echo "Course Assignments: {$courseAssignmentsCount}\n";
        echo "Assessment Scores: {$assessmentScoresCount}\n";
        echo "Student Course Grades: {$studentCourseGradesCount}\n";

        $users = $sqlite->query("SELECT id, name, email, role FROM users")->fetchAll(PDO::FETCH_ASSOC);
        echo "\nUsers count: " . count($users) . "\n";

    } catch (Exception $e) {
        echo "SQLite Error: " . $e->getMessage() . "\n";
    }
}
