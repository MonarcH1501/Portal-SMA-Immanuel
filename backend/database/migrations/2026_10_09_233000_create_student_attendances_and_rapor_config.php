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
        // 1. Table for student attendances (Ketidakhadiran) per class per academic year
        if (!Schema::hasTable('student_attendances')) {
            Schema::create('student_attendances', function (Blueprint $table) {
                $table->id();
                $table->foreignId('academic_year_id')->nullable()->constrained()->nullOnDelete();
                $table->foreignId('class_id')->constrained()->cascadeOnDelete();
                $table->foreignId('student_id')->constrained()->cascadeOnDelete();
                $table->integer('sakit')->default(0);
                $table->integer('izin')->default(0);
                $table->integer('alpa')->default(0); // Tanpa Keterangan
                $table->text('notes')->nullable(); // Catatan Wali Kelas
                $table->timestamps();
                $table->unique(['class_id', 'student_id']);
            });
        }

        // 2. Add subject ordering, grouping, and post-block flag to subjects table
        Schema::table('subjects', function (Blueprint $table) {
            if (!Schema::hasColumn('subjects', 'order_number')) {
                $table->integer('order_number')->default(99)->after('default_kktp');
            }
            if (!Schema::hasColumn('subjects', 'parent_group')) {
                $table->string('parent_group', 20)->nullable()->after('order_number'); // 'IPA', 'IPS', null
            }
            if (!Schema::hasColumn('subjects', 'is_post_block')) {
                $table->boolean('is_post_block')->default(false)->after('parent_group'); // e.g. Pendidikan Pancasila, Seni Budaya
            }
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('student_attendances');

        Schema::table('subjects', function (Blueprint $table) {
            if (Schema::hasColumn('subjects', 'is_post_block')) {
                $table->dropColumn('is_post_block');
            }
            if (Schema::hasColumn('subjects', 'parent_group')) {
                $table->dropColumn('parent_group');
            }
            if (Schema::hasColumn('subjects', 'order_number')) {
                $table->dropColumn('order_number');
            }
        });
    }
};
