<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\RaporMiniService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

class RaporMiniController extends Controller
{
    protected RaporMiniService $raporService;

    public function __construct(RaporMiniService $raporService)
    {
        $this->raporService = $raporService;
    }

    /**
     * Check if user has permission to view/manage this class Rapor Mini
     */
    protected function checkClassAccess(int $classId): ?\Illuminate\Http\JsonResponse
    {
        $userId = request()->header('X-User-Id') ?? request()->query('user_id');
        if (!$userId) return null;

        $user = \Illuminate\Support\Facades\DB::table('users')->where('id', $userId)->first();
        if (!$user) return null;

        if (in_array($user->role, ['super_admin', 'admin', 'waka_kurikulum', 'kurikulum', 'kepsek'])) {
            return null;
        }

        if ($user->role === 'wali_kelas') {
            $class = \Illuminate\Support\Facades\DB::table('classes')->where('id', $classId)->first();
            if (!$class || (int)$class->homeroom_teacher_id !== (int)$user->id) {
                return response()->json([
                    'status' => 'error',
                    'message' => 'Hanya Wali Kelas dari rombel ini yang berhak mengakses atau mengelola Rapor Mini.',
                ], 403);
            }
            return null;
        }

        return response()->json([
            'status' => 'error',
            'message' => 'Anda tidak memiliki hak akses ke Rapor Mini kelas ini.',
        ], 403);
    }

    /**
     * Get Rapor Mini data for a class
     */
    public function getRaporData(int $classId)
    {
        if ($denied = $this->checkClassAccess($classId)) {
            return $denied;
        }

        try {
            $data = $this->raporService->getRaporData($classId);
            return response()->json([
                'status' => 'success',
                'data' => $data,
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'status' => 'error',
                'message' => $e->getMessage(),
            ], 404);
        }
    }

    /**
     * Save/update attendance records
     */
    public function saveAttendance(Request $request, int $classId)
    {
        if ($denied = $this->checkClassAccess($classId)) {
            return $denied;
        }

        $validated = $request->validate([
            'attendances' => 'required|array',
            'attendances.*.student_id' => 'required|integer',
            'attendances.*.sakit' => 'nullable|integer|min:0',
            'attendances.*.izin' => 'nullable|integer|min:0',
            'attendances.*.alpa' => 'nullable|integer|min:0',
            'attendances.*.notes' => 'nullable|string',
        ]);

        try {
            $this->raporService->saveAttendance($classId, $validated['attendances']);
            return response()->json([
                'status' => 'success',
                'message' => 'Data ketidakhadiran berhasil disimpan',
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'status' => 'error',
                'message' => $e->getMessage(),
            ], 500);
        }
    }

    /**
     * Download Rapor Mini DOCX
     */
    public function downloadDocx(Request $request, int $classId)
    {
        if ($denied = $this->checkClassAccess($classId)) {
            return $denied;
        }

        $studentId = $request->query('student_id') ? (int)$request->query('student_id') : null;

        try {
            $filePath = $this->raporService->generateDocx($classId, $studentId);
            $fileName = basename($filePath);
            // remove uniqid prefix from filename for cleaner download
            if (strpos($fileName, '_') !== false) {
                $cleanName = substr($fileName, strpos($fileName, '_') + 1);
            } else {
                $cleanName = $fileName;
            }

            return response()->download($filePath, $cleanName, [
                'Content-Type' => 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
            ])->deleteFileAfterSend(true);
        } catch (\Exception $e) {
            Log::error("Download Rapor Mini error: " . $e->getMessage());
            return response()->json([
                'status' => 'error',
                'message' => $e->getMessage(),
            ], 500);
        }
    }

    /**
     * Sync/import rekap from 0. REKAP - 10E.xlsx
     */
    public function syncRekap(int $classId)
    {
        try {
            $scriptPath = app_path('Scripts/seed_rapor_mini_sample.py');
            $command = ['python', $scriptPath];
            $process = \Illuminate\Support\Facades\Process::run($command);

            if (!$process->successful()) {
                throw new \Exception($process->errorOutput());
            }

            // Sync to MySQL if active connection is mysql
            if (config('database.default') === 'mysql') {
                $migrateScript = app_path('Scripts/migrate_sqlite_to_mysql.php');
                \Illuminate\Support\Facades\Process::run(['php', $migrateScript]);
            }

            return response()->json([
                'status' => 'success',
                'message' => 'Sinkronisasi nilai dan kehadiran dari Rekap Dafnil berhasil!',
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'status' => 'error',
                'message' => 'Gagal sinkronisasi: ' . $e->getMessage(),
            ], 500);
        }
    }
}
