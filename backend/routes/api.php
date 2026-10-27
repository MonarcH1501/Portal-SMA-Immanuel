<?php

use App\Http\Controllers\Api\AcademicSetupController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\GradebookController;
use App\Http\Controllers\Api\MasterDataController;
use App\Http\Controllers\Api\PromotionController;
use App\Http\Controllers\Api\RolePermissionController;
use App\Http\Controllers\Api\RaporMiniController;
use App\Http\Controllers\Api\KesiswaanController;
use App\Http\Controllers\Api\StudentPortalController;
use Illuminate\Support\Facades\Route;

Route::prefix('v1')->group(function () {
    // Authentication & Authorization
    Route::post('/auth/login', [AuthController::class, 'login']);
    Route::get('/auth/me', [AuthController::class, 'me']);
    Route::post('/auth/change-password', [AuthController::class, 'changePassword']);

    // Student Portal Routes (Read-only access for students)
    Route::get('/student/dashboard', [StudentPortalController::class, 'getDashboard']);

    // Gradebook & TP (Tujuan Pembelajaran) Management by Guru Mapel
    Route::get('/users', [GradebookController::class, 'indexUsers']);
    Route::get('/assignments', [GradebookController::class, 'indexAssignments']);
    Route::get('/assignments/{id}/gradebook', [GradebookController::class, 'getGradebook']);
    Route::post('/assignments/{id}/tps', [GradebookController::class, 'storeLearningObjective']);
    Route::put('/tps/{id}', [GradebookController::class, 'updateLearningObjective']);
    Route::delete('/tps/{id}', [GradebookController::class, 'deleteLearningObjective']);
    Route::post('/scores/update-cell', [GradebookController::class, 'updateCell']);
    Route::post('/gradebook/import-excel', [GradebookController::class, 'importExcel']);
    Route::patch('/assignments/{id}/kkm', [MasterDataController::class, 'updateAssignmentKkm']);
    Route::get('/assignments/{id}/analytics', [GradebookController::class, 'getAnalytics']);
    Route::get('/classes/{classId}/legger', [GradebookController::class, 'getLegger'])->middleware('curriculum.access');
    Route::get('/supervision/overview', [GradebookController::class, 'getSupervisionOverview'])->middleware('curriculum.access');

    // Academic Year Onboarding & Setup (Waka Kurikulum / Admin)
    Route::get('/setup-data', [AcademicSetupController::class, 'getSetupData']);
    Route::post('/students', [AcademicSetupController::class, 'storeStudent']);
    Route::post('/students/batch-import', [AcademicSetupController::class, 'batchImportStudents']);
    Route::post('/teachers', [AcademicSetupController::class, 'storeTeacher']);
    Route::post('/subjects', [MasterDataController::class, 'storeSubject']);
    Route::put('/subjects/{id}', [MasterDataController::class, 'updateSubject']);
    Route::delete('/subjects/{id}', [MasterDataController::class, 'deleteSubject']);
    Route::post('/assignments/assign', [AcademicSetupController::class, 'storeAssignment']);
    Route::delete('/assignments/{id}', [AcademicSetupController::class, 'deleteAssignment']);

    // Master Data & Control Center (Super Admin)
    Route::get('/master/overview', [MasterDataController::class, 'getOverview']);
    Route::get('/master/students', [MasterDataController::class, 'getStudents']);
    Route::post('/master/users', [MasterDataController::class, 'storeUser']);
    Route::put('/master/users/{id}', [MasterDataController::class, 'updateUser']);
    Route::delete('/master/users/{id}', [MasterDataController::class, 'deleteUser']);
    Route::post('/master/subjects', [MasterDataController::class, 'storeSubject']);
    Route::put('/master/subjects/{id}', [MasterDataController::class, 'updateSubject']);
    Route::delete('/master/subjects/{id}', [MasterDataController::class, 'deleteSubject']);
    Route::post('/master/classes', [MasterDataController::class, 'storeClass']);
    Route::put('/master/classes/{id}', [MasterDataController::class, 'updateClass']);
    Route::delete('/master/classes/{id}', [MasterDataController::class, 'deleteClass']);
    Route::put('/master/students/{id}', [MasterDataController::class, 'updateStudent']);
    Route::delete('/master/students/{id}', [MasterDataController::class, 'deleteStudent']);
    Route::post('/master/students/{id}/restore', [MasterDataController::class, 'restoreStudent']);
    Route::delete('/master/students/{id}/force', [MasterDataController::class, 'forceDeleteStudent']);
    Route::get('/classes/{classId}/available-students', [AcademicSetupController::class, 'getAvailableStudents']);
    Route::post('/classes/{classId}/students', [AcademicSetupController::class, 'enrollOrAddStudent']);
    Route::delete('/classes/{classId}/students/{studentId}', [MasterDataController::class, 'removeStudentFromClass']);
    Route::post('/classes/{classId}/students/bulk-remove', [MasterDataController::class, 'bulkRemoveStudentsFromClass']);
    Route::post('/classes/{classId}/students/sort-alphabetical', [MasterDataController::class, 'sortClassStudentsAlphabetical']);

    // Curriculum Management & Promotions (Denied for Waka Kesiswaan)
    Route::middleware('curriculum.access')->group(function () {
        // Class Curriculum & Subject/Teacher Assignments (Plotting Kurikulum Rombel)
        Route::get('/classes/{classId}/curriculum', [AcademicSetupController::class, 'getClassCurriculum']);
        Route::post('/classes/{classId}/curriculum', [AcademicSetupController::class, 'syncClassSubjects']);
        Route::post('/classes/{classId}/teachers', [AcademicSetupController::class, 'batchAssignClassTeachers']);

        // Promotion & Graduation (Kenaikan Kelas & Kelulusan)
        Route::get('/promotions/summary', [PromotionController::class, 'getSummary']);
        Route::get('/promotions/classes/{classId}/students', [PromotionController::class, 'getClassStudents']);
        Route::post('/promotions/graduate-twelfth', [PromotionController::class, 'graduateTwelfthGrade']);
        Route::post('/promotions/promote', [PromotionController::class, 'promoteClass']);
        Route::post('/promotions/distribute-electives', [PromotionController::class, 'distributeElectives']);
        Route::post('/promotions/rollover-batch', [PromotionController::class, 'rolloverBatch']);

        // Homeroom Teacher Assignment (Plotting Wali Kelas)
        Route::post('/classes/{classId}/homeroom', [AcademicSetupController::class, 'updateHomeroomTeacher']);
        Route::post('/classes/batch-homeroom', [AcademicSetupController::class, 'batchUpdateHomeroom']);

        // Rapor Mini (Tengah Semester / PTS / STS) Generation & Attendance
        Route::get('/rapor-mini/{classId}', [RaporMiniController::class, 'getRaporData']);
        Route::post('/rapor-mini/{classId}/attendance', [RaporMiniController::class, 'saveAttendance']);
        Route::get('/rapor-mini/{classId}/export-docx', [RaporMiniController::class, 'downloadDocx']);
        Route::post('/rapor-mini/{classId}/sync-rekap', [RaporMiniController::class, 'syncRekap']);
    });

    // Role Authorization & Permissions Matrix (Super Admin)
    Route::get('/roles/matrix', [RolePermissionController::class, 'getMatrix']);
    Route::post('/roles/matrix', [RolePermissionController::class, 'updateMatrix']);
    Route::post('/roles/matrix/reset', [RolePermissionController::class, 'resetMatrix']);
    Route::put('/roles/users/{id}/role', [RolePermissionController::class, 'updateUserRole']);

    // Kesiswaan (Waka Kesiswaan: Absensi & Poin Sikap Siswa)
    Route::get('/kesiswaan/overview', [KesiswaanController::class, 'getOverview']);
    Route::get('/kesiswaan/classes', [KesiswaanController::class, 'getClasses']);
    Route::get('/kesiswaan/attendance', [KesiswaanController::class, 'getAttendance']);
    Route::post('/kesiswaan/attendance/batch', [KesiswaanController::class, 'saveAttendanceBatch']);
    Route::post('/kesiswaan/attendance/record-late', [KesiswaanController::class, 'recordLateArrival']);
    Route::get('/kesiswaan/attendance/monthly', [KesiswaanController::class, 'getMonthlyRecap']);
    Route::get('/kesiswaan/rules', [KesiswaanController::class, 'getViolationRules']);
    Route::post('/kesiswaan/rules', [KesiswaanController::class, 'storeViolationRule']);
    Route::get('/kesiswaan/violations', [KesiswaanController::class, 'getViolations']);
    Route::post('/kesiswaan/violations', [KesiswaanController::class, 'storeViolation']);
    Route::put('/kesiswaan/violations/{id}', [KesiswaanController::class, 'updateViolation']);
    Route::delete('/kesiswaan/violations/{id}', [KesiswaanController::class, 'deleteViolation']);
    Route::get('/kesiswaan/students/{studentId}/summary', [KesiswaanController::class, 'getStudentSummary']);
});

