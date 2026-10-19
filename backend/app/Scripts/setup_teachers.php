<?php

function setupDatabase($pdo, $driver) {
    echo "Configuring {$driver}...\n";
    
    // 1. Ensure MTKL subject exists
    $stmt = $pdo->query("SELECT id FROM subjects WHERE code = 'MTKL'");
    if (!$stmt->fetch()) {
        $now = date('Y-m-d H:i:s');
        $pdo->exec("INSERT INTO subjects (id, code, name, default_kktp, created_at, updated_at) VALUES (17, 'MTKL', 'Matematika Tingkat Lanjut', 75, '{$now}', '{$now}')");
        echo "  [+] Inserted MTKL subject (ID 17)\n";
    } else {
        echo "  [OK] MTKL subject exists\n";
    }

    // 2. Ensure Rajudin and Novita Arlinda exist in users
    $newTeachers = [
        ['name' => 'Rajudin, S.Pd.', 'email' => 'rajudin@ski.sch.id'],
        ['name' => 'Novita Arlinda, S.Pd.', 'email' => 'novita.arlinda@ski.sch.id'],
    ];

    foreach ($newTeachers as $t) {
        $check = $pdo->prepare("SELECT id FROM users WHERE email = ?");
        $check->execute([$t['email']]);
        if (!$check->fetch()) {
            $now = date('Y-m-d H:i:s');
            $password = password_hash('password', PASSWORD_BCRYPT);
            $ins = $pdo->prepare("INSERT INTO users (name, email, role, password, created_at, updated_at) VALUES (?, ?, 'guru', ?, ?, ?)");
            $ins->execute([$t['name'], $t['email'], $password, $now, $now]);
            echo "  [+] Inserted teacher: {$t['name']} ({$t['email']})\n";
        } else {
            echo "  [OK] Teacher {$t['name']} exists\n";
        }
    }
}

try {
    $mysql = new PDO("mysql:host=127.0.0.1;port=3306;dbname=portal_ski;charset=utf8mb4", "root", "");
    $mysql->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    setupDatabase($mysql, "MySQL");
} catch (Exception $e) {
    echo "MySQL Error: " . $e->getMessage() . "\n";
}

$sqlitePath = __DIR__ . '/../../database/database.sqlite';
if (file_exists($sqlitePath)) {
    try {
        $sqlite = new PDO("sqlite:{$sqlitePath}");
        $sqlite->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        setupDatabase($sqlite, "SQLite");
    } catch (Exception $e) {
        echo "SQLite Error: " . $e->getMessage() . "\n";
    }
}
echo "Done setting up teachers and subjects.\n";
