<?php

/**
 * Migration Script: Transfer SQLite data to Laragon MySQL (portal_ski)
 */

$sqlitePath = __DIR__ . '/../../database/database.sqlite';
if (!file_exists($sqlitePath)) {
    die("SQLite database not found at: {$sqlitePath}\n");
}

$sqlite = new PDO("sqlite:{$sqlitePath}");
$sqlite->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

$mysql = new PDO("mysql:host=127.0.0.1;port=3306;dbname=portal_ski;charset=utf8mb4", "root", "");
$mysql->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

// Disable foreign key checks
$mysql->exec("SET FOREIGN_KEY_CHECKS = 0;");

$tables = [
    'academic_years',
    'users',
    'classes',
    'subjects',
    'course_assignments',
    'students',
    'class_students',
    'learning_objectives',
    'assessment_scores',
    'student_attendances',
    'student_course_grades',
    'role_permissions',
];

foreach ($tables as $table) {
    echo "Transferring table: {$table} ... ";

    // Truncate MySQL table
    $mysql->exec("TRUNCATE TABLE `{$table}`;");

    // Fetch from SQLite
    $stmt = $sqlite->query("SELECT * FROM `{$table}`");
    $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);

    if (empty($rows)) {
        echo "0 rows (empty).\n";
        continue;
    }

    $firstRow = $rows[0];
    $columns = array_keys($firstRow);
    $quotedColumns = array_map(fn($c) => "`{$c}`", $columns);
    $placeholders = array_map(fn($c) => ":{$c}", $columns);

    $sql = "INSERT INTO `{$table}` (" . implode(', ', $quotedColumns) . ") VALUES (" . implode(', ', $placeholders) . ")";
    $insertStmt = $mysql->prepare($sql);

    $count = 0;
    foreach ($rows as $row) {
        $insertStmt->execute($row);
        $count++;
    }

    echo "OK ({$count} rows transferred).\n";
}

// Re-enable foreign key checks
$mysql->exec("SET FOREIGN_KEY_CHECKS = 1;");

echo "\nAll tables transferred successfully to Laragon MySQL (portal_ski)!\n";
