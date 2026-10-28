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
        Schema::table('assessment_scores', function (Blueprint $table) {
            $table->index('course_assignment_id', 'idx_assessment_scores_ca_id');
            $table->index(['course_assignment_id', 'student_id'], 'idx_assessment_scores_ca_student');
            $table->index('learning_objective_id', 'idx_assessment_scores_lo_id');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('assessment_scores', function (Blueprint $table) {
            $table->dropIndex('idx_assessment_scores_ca_id');
            $table->dropIndex('idx_assessment_scores_ca_student');
            $table->dropIndex('idx_assessment_scores_lo_id');
        });
    }
};
