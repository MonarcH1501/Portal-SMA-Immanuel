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
        Schema::create('academic_years', function (Blueprint $table) {
            $table->id();
            $table->string('code')->default('2026/2027');
            $table->enum('semester', ['ganjil', 'genap'])->default('ganjil');
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        Schema::create('subjects', function (Blueprint $table) {
            $table->id();
            $table->string('code')->unique();
            $table->string('name');
            $table->integer('default_kktp')->default(70);
            $table->timestamps();
        });

        Schema::create('classes', function (Blueprint $table) {
            $table->id();
            $table->foreignId('academic_year_id')->constrained()->cascadeOnDelete();
            $table->string('name'); // X E, X F, etc.
            $table->string('level')->default('X'); // X, XI, XII
            $table->string('unit')->default('Reguler');
            $table->string('jurusan')->default('Kurnas');
            $table->foreignId('homeroom_teacher_id')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();
        });

        Schema::create('students', function (Blueprint $table) {
            $table->id();
            $table->string('nis')->unique();
            $table->string('nisn')->unique();
            $table->string('full_name');
            $table->enum('gender', ['L', 'P'])->nullable();
            $table->enum('status', ['aktif', 'lulus', 'mutasi'])->default('aktif');
            $table->timestamps();
            $table->softDeletes();
        });

        Schema::create('class_students', function (Blueprint $table) {
            $table->id();
            $table->foreignId('class_id')->constrained()->cascadeOnDelete();
            $table->foreignId('student_id')->constrained()->cascadeOnDelete();
            $table->integer('roll_number')->default(1);
            $table->timestamps();
            $table->unique(['class_id', 'student_id']);
        });

        Schema::create('course_assignments', function (Blueprint $table) {
            $table->id();
            $table->foreignId('academic_year_id')->constrained()->cascadeOnDelete();
            $table->foreignId('class_id')->constrained()->cascadeOnDelete();
            $table->foreignId('subject_id')->constrained()->cascadeOnDelete();
            $table->foreignId('teacher_id')->nullable()->constrained('users')->nullOnDelete();
            $table->integer('kktp')->default(70);
            $table->decimal('weight_uh', 4, 2)->default(0.70);
            $table->decimal('weight_assignment', 4, 2)->default(0.30);
            $table->decimal('weight_tp_daily', 4, 2)->default(0.80);
            $table->decimal('weight_block', 4, 2)->default(0.20);
            $table->boolean('is_locked')->default(false);
            $table->timestamps();
            $table->unique(['academic_year_id', 'class_id', 'subject_id']);
        });

        Schema::create('learning_objectives', function (Blueprint $table) {
            $table->id();
            $table->foreignId('course_assignment_id')->constrained()->cascadeOnDelete();
            $table->integer('order_number')->default(1); // 1 to 10
            $table->string('code')->default('TP 01');
            $table->string('short_name')->nullable();
            $table->text('description')->nullable();
            $table->string('material_scope')->nullable();
            $table->timestamps();
            $table->unique(['course_assignment_id', 'order_number']);
        });

        Schema::create('assessment_scores', function (Blueprint $table) {
            $table->id();
            $table->foreignId('course_assignment_id')->constrained()->cascadeOnDelete();
            $table->foreignId('learning_objective_id')->constrained()->cascadeOnDelete();
            $table->foreignId('student_id')->constrained()->cascadeOnDelete();
            $table->json('uh_scores')->nullable(); // format: {"A": {"orig": 80, "rem1": null, "rem2": null}, ...}
            $table->json('assignment_scores')->nullable(); // format: [80, 85, null, ...]
            $table->decimal('avg_uh', 5, 2)->nullable();
            $table->decimal('avg_assignment', 5, 2)->nullable();
            $table->decimal('tp_daily_score', 5, 2)->nullable();
            $table->decimal('block_score', 5, 2)->nullable();
            $table->decimal('tp_final_score', 5, 2)->nullable();
            $table->string('predicate', 2)->nullable(); // A, B, C, D
            $table->timestamps();
            $table->unique(['course_assignment_id', 'learning_objective_id', 'student_id'], 'unique_assessment_score');
        });

        Schema::create('student_course_grades', function (Blueprint $table) {
            $table->id();
            $table->foreignId('course_assignment_id')->constrained()->cascadeOnDelete();
            $table->foreignId('student_id')->constrained()->cascadeOnDelete();
            $table->decimal('final_score', 5, 2)->nullable();
            $table->string('final_predicate', 2)->nullable();
            $table->foreignId('highest_tp_id')->nullable()->constrained('learning_objectives')->nullOnDelete();
            $table->foreignId('lowest_tp_id')->nullable()->constrained('learning_objectives')->nullOnDelete();
            $table->text('narrative_description')->nullable();
            $table->timestamps();
            $table->unique(['course_assignment_id', 'student_id']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('student_course_grades');
        Schema::dropIfExists('assessment_scores');
        Schema::dropIfExists('learning_objectives');
        Schema::dropIfExists('course_assignments');
        Schema::dropIfExists('class_students');
        Schema::dropIfExists('students');
        Schema::dropIfExists('classes');
        Schema::dropIfExists('subjects');
        Schema::dropIfExists('academic_years');
    }
};
