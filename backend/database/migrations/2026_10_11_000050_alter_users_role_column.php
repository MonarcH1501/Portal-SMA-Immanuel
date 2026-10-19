<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        $driver = DB::getDriverName();
        if ($driver === 'pgsql') {
            DB::statement("ALTER TABLE users DROP CONSTRAINT IF EXISTS users_role_check;");
            DB::statement("ALTER TABLE users ALTER COLUMN role TYPE VARCHAR(50);");
            DB::statement("ALTER TABLE users ALTER COLUMN role SET DEFAULT 'guru';");
        } elseif ($driver === 'mysql') {
            DB::statement("ALTER TABLE `users` MODIFY COLUMN `role` VARCHAR(50) NOT NULL DEFAULT 'guru'");
        } else {
            Schema::table('users', function (Blueprint $table) {
                $table->string('role', 50)->default('guru')->change();
            });
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        $driver = DB::getDriverName();
        if ($driver === 'mysql') {
            DB::statement("ALTER TABLE `users` MODIFY COLUMN `role` ENUM('super_admin', 'admin', 'waka_kurikulum', 'kurikulum', 'guru', 'wali_kelas', 'kepsek') NOT NULL DEFAULT 'guru'");
        }
    }
};
