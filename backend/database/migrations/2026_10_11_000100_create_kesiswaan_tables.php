<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        // 1. Table for Buku Merah Violation Master Rules
        if (!Schema::hasTable('violation_rules')) {
            Schema::create('violation_rules', function (Blueprint $table) {
                $table->id();
                $table->string('code', 20)->unique(); // BRSH-01, DISP-01, etc.
                $table->string('category', 50); // Kebersihan, Kedisiplinan, Kejujuran, etc.
                $table->text('name'); // Deskripsi pelanggaran
                $table->integer('points')->default(5);
                $table->boolean('is_active')->default(true);
                $table->timestamps();
            });
        }

        // 2. Table for Daily Student Attendance (Kehadiran & Keterlambatan Harian)
        if (!Schema::hasTable('student_daily_attendances')) {
            Schema::create('student_daily_attendances', function (Blueprint $table) {
                $table->id();
                $table->foreignId('academic_year_id')->constrained()->cascadeOnDelete();
                $table->foreignId('class_id')->constrained()->cascadeOnDelete();
                $table->foreignId('student_id')->constrained()->cascadeOnDelete();
                $table->foreignId('recorded_by_user_id')->nullable()->constrained('users')->nullOnDelete();
                $table->date('date');
                $table->enum('status', ['H', 'S', 'I', 'A', 'B', 'T'])->default('H'); // Hadir, Sakit, Izin, Alpa, Bolos, Terlambat
                $table->integer('late_minutes')->default(0);
                $table->string('late_type', 10)->nullable(); // TP: Terlambat Pagi, TM: Terlambat Masuk Jam
                $table->text('notes')->nullable();
                $table->timestamps();

                $table->unique(['class_id', 'student_id', 'date'], 'unique_class_student_daily_attendance');
                $table->index(['date', 'class_id']);
            });
        }

        // 3. Table for Student Violations Log (Pencatatan Poin Sikap Siswa)
        if (!Schema::hasTable('student_violations')) {
            Schema::create('student_violations', function (Blueprint $table) {
                $table->id();
                $table->foreignId('academic_year_id')->constrained()->cascadeOnDelete();
                $table->foreignId('class_id')->constrained()->cascadeOnDelete();
                $table->foreignId('student_id')->constrained()->cascadeOnDelete();
                $table->foreignId('violation_rule_id')->nullable()->constrained('violation_rules')->nullOnDelete();
                $table->foreignId('recorded_by_user_id')->nullable()->constrained('users')->nullOnDelete();
                $table->date('date');
                $table->string('violation_code', 20)->nullable();
                $table->string('violation_category', 50);
                $table->text('violation_name');
                $table->integer('points')->default(5);
                $table->string('follow_up', 50)->default('nasihat'); // nasihat, kerja_sosial, guru_bk, panggilan_ortu, sp1, sp2, sp3
                $table->text('notes')->nullable();
                $table->enum('status', ['pending', 'pembinaan', 'selesai'])->default('selesai');
                $table->timestamps();

                $table->index(['student_id', 'academic_year_id']);
                $table->index(['class_id', 'date']);
            });
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('student_violations');
        Schema::dropIfExists('student_daily_attendances');
        Schema::dropIfExists('violation_rules');
    }
};
