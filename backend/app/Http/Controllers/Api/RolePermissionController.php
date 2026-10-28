<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class RolePermissionController extends Controller
{
    /**
     * Default list of system roles with descriptions
     */
    protected function getRolesDefinition(): array
    {
        return [
            [
                'id' => 'super_admin',
                'name' => 'Super Admin IT',
                'badge' => 'Super Admin',
                'color' => 'rose',
                'description' => 'Kontrol penuh sistem, pengelolaan master data, otorisasi hak akses & pemulihan data.',
            ],
            [
                'id' => 'waka_kurikulum',
                'name' => 'Waka Kurikulum',
                'badge' => 'Waka Kurikulum',
                'color' => 'indigo',
                'description' => 'Pimpinan akademik: monitoring ketercapaian kurikulum 16 kelas, audit legger & supervisi nilai.',
            ],
            [
                'id' => 'waka_kesiswaan',
                'name' => 'Waka Kesiswaan',
                'badge' => 'Waka Kesiswaan',
                'color' => 'rose',
                'description' => 'Pimpinan kesiswaan: pembinaan karakter siswa, penegakan tata tertib Buku Merah, dan pengawasan absensi.',
            ],
            [
                'id' => 'kurikulum',
                'name' => 'Admin Kurikulum',
                'badge' => 'Admin Kurikulum',
                'color' => 'blue',
                'description' => 'Staf teknis: plotting penugasan guru, pembuatan mapel baru, penempatan siswa ke kelas & kenaikan kelas.',
            ],
            [
                'id' => 'kepsek',
                'name' => 'Kepala Sekolah',
                'badge' => 'Kepala Sekolah',
                'color' => 'purple',
                'description' => 'Supervisi eksekutif progres penilaian seluruh guru dan pemantauan buku legger sekolah.',
            ],
            [
                'id' => 'wali_kelas',
                'name' => 'Wali Kelas',
                'badge' => 'Wali Kelas',
                'color' => 'teal',
                'description' => 'Pengawasan kelas binaan, pengecekan buku legger kelas, dan pencetakan rekap rapor siswa.',
            ],
            [
                'id' => 'guru',
                'name' => 'Guru Mapel',
                'badge' => 'Guru Mapel',
                'color' => 'amber',
                'description' => 'Penginputan nilai harian, remedial, dan perumusan tujuan pembelajaran (TP) mapel yang diampu.',
            ],
            [
                'id' => 'guru_piket',
                'name' => 'Guru Piket',
                'badge' => 'Guru Piket',
                'color' => 'amber',
                'description' => 'Mencatat siswa terlambat masuk sekolah (TP) & jam istirahat (TM) serta pelanggaran ketertiban harian.',
            ],
            [
                'id' => 'sekretaris',
                'name' => 'Sekretaris Kelas',
                'badge' => 'Sekretaris',
                'color' => 'emerald',
                'description' => 'Akun perwakilan siswa per kelas: mengisi kehadiran harian kelasnya di jam pertama bersama guru (tanpa izin edit data tersimpan).',
            ],
            [
                'id' => 'siswa',
                'name' => 'Siswa',
                'badge' => 'Siswa',
                'color' => 'cyan',
                'description' => 'Akses Portal Siswa: melihat ringkasan nilai rapor, capaian TP, absensi kehadiran, dan catatan pembinaan pribadi.',
            ],
        ];
    }

    /**
     * Grouped system permissions
     */
    protected function getPermissionGroups(): array
    {
        return [
            [
                'category' => 'Master Data & Kontrol Sistem',
                'description' => 'Hak akses tingkat tinggi untuk pengelolaan entitas inti sekolah dan otorisasi',
                'permissions' => [
                    ['key' => 'master_access', 'label' => 'Akses Menu Master Data', 'description' => 'Melihat data master seluruh pengguna, kelas, dan sekolah'],
                    ['key' => 'manage_users', 'label' => 'Kelola Akun Pengguna', 'description' => 'Membuat dan mengedit akun guru dan staf sekolah'],
                    ['key' => 'delete_users', 'label' => 'Hapus Akun Pengguna', 'description' => 'Menghapus akun pengguna dari sistem'],
                    ['key' => 'soft_delete_students', 'label' => 'Soft Delete Siswa', 'description' => 'Memindahkan data master siswa ke tong sampah (arsip)'],
                    ['key' => 'force_delete_students', 'label' => 'Hapus Permanen Siswa', 'description' => 'Menghapus data siswa secara permanen dari basis data'],
                    ['key' => 'role_authorization', 'label' => 'Konfigurasi Otorisasi Role', 'description' => 'Mengubah hak akses role dan matriks izin RBAC'],
                ],
            ],
            [
                'category' => 'Kurikulum & Administrasi Akademik',
                'description' => 'Pengaturan struktur mata pelajaran, plotting guru, dan promosi kelas',
                'permissions' => [
                    ['key' => 'create_subjects', 'label' => 'Buat & Edit Mapel Baru', 'description' => 'Mendaftarkan mata pelajaran baru beserta KKM standar sekolah'],
                    ['key' => 'delete_subjects', 'label' => 'Hapus Mata Pelajaran', 'description' => 'Menghapus mata pelajaran yang belum diplot ke kelas'],
                    ['key' => 'plotting_teachers', 'label' => 'Plotting Penugasan Guru', 'description' => 'Menugaskan guru mapel ke jadwal kelas'],
                    ['key' => 'manage_classes', 'label' => 'Manajemen Data Kelas', 'description' => 'Membuat dan mengelola daftar 16 kelas sekolah'],
                    ['key' => 'manage_students', 'label' => 'Input & Impor Siswa Baru', 'description' => 'Menambahkan siswa dan impor massal ke kelas'],
                    ['key' => 'remove_student_from_class', 'label' => 'Keluarkan Siswa dari Kelas', 'description' => 'Mencabut enrollment siswa tanpa menghapus data master'],
                    ['key' => 'manage_promotions', 'label' => 'Kenaikan Kelas & Kelulusan', 'description' => 'Eksekusi kenaikan kelas dan kelulusan angkatan XII'],
                    ['key' => 'manage_ppdb', 'label' => 'Penerimaan Siswa Baru (PPDB)', 'description' => 'Pusat pendaftaran dan penempatan siswa baru'],
                ],
            ],
            [
                'category' => 'Supervisi Nilai & Monitoring',
                'description' => 'Tinjauan progres penilaian guru dan pencapaian akademik per kelas',
                'permissions' => [
                    ['key' => 'view_dashboard_stats', 'label' => 'Dashboard Ketercapaian', 'description' => 'Melihat grafik statistik dan persentase keterisian nilai sekolah'],
                    ['key' => 'supervision_overview', 'label' => 'Supervisi Nilai Seluruh Guru', 'description' => 'Audit progres nilai per mapel dan verifikasi ketuntasan KKM'],
                    ['key' => 'view_legger', 'label' => 'Akses Buku Legger', 'description' => 'Melihat buku legger nilai seluruh kelas'],
                    ['key' => 'export_excel', 'label' => 'Ekspor Rekap Excel', 'description' => 'Mengunduh laporan legger, supervisi, dan nilai ke spreadsheet'],
                ],
            ],
            [
                'category' => 'Lembar Nilai & Asesmen Guru Mapel',
                'description' => 'Pengisian nilai, remedial, dan capaian kompetensi pembelajaran',
                'permissions' => [
                    ['key' => 'gradebook_input', 'label' => 'Input Nilai Lembar Kerja', 'description' => 'Mengisi nilai harian UH, tugas, dan nilai blok siswa'],
                    ['key' => 'tp_management', 'label' => 'Atur Poin TP Guru Mapel', 'description' => 'Menentukan materi pokok dan deskripsi tujuan pembelajaran (TP)'],
                    ['key' => 'kkm_custom', 'label' => 'Kesepakatan KKM Khusus', 'description' => 'Menyesuaikan KKM penugasan kelas yang diampu'],
                    ['key' => 'print_rapor', 'label' => 'Cetak & Rekap e-Rapor', 'description' => 'Melihat rekap akhir rapor dan narasi capaian kompetensi'],
                ],
            ],
            [
                'category' => 'Kesiswaan & Pembinaan Karakter',
                'description' => 'Presensi harian, keterlambatan, penegakan tata tertib Buku Merah, dan konseling BK',
                'permissions' => [
                    ['key' => 'view_kesiswaan', 'label' => 'Akses Menu Kesiswaan', 'description' => 'Melihat modul absensi dan poin sikap siswa'],
                    ['key' => 'manage_attendance', 'label' => 'Input Absensi Siswa', 'description' => 'Mencatat absensi harian kelas'],
                    ['key' => 'edit_attendance', 'label' => 'Edit Absensi Tersimpan', 'description' => 'Mengubah data absensi yang telah disimpan (Superadmin, Waka Kesiswaan, Wali Kelas)'],
                    ['key' => 'record_late', 'label' => 'Catat Keterlambatan Siswa', 'description' => 'Mencatat keterlambatan pagi (TP) dan jam istirahat (TM)'],
                    ['key' => 'manage_violations', 'label' => 'Pencatatan Poin Sikap Siswa', 'description' => 'Mencatat pelanggaran tata tertib dan sanksi pembinaan'],
                    ['key' => 'manage_violation_rules', 'label' => 'Kelola Master Buku Merah', 'description' => 'Menambah dan mengedit daftar aturan pelanggaran dan bobot poin'],
                ],
            ],
        ];
    }

    /**
     * Default baseline permission matrix
     */
    protected function getDefaultMatrix(): array
    {
        return [
            'super_admin' => [
                'master_access' => true,
                'manage_users' => true,
                'delete_users' => true,
                'soft_delete_students' => true,
                'force_delete_students' => true,
                'role_authorization' => true,
                'create_subjects' => true,
                'delete_subjects' => true,
                'plotting_teachers' => true,
                'manage_classes' => true,
                'manage_students' => true,
                'remove_student_from_class' => true,
                'manage_promotions' => true,
                'manage_ppdb' => true,
                'view_dashboard_stats' => true,
                'supervision_overview' => true,
                'view_legger' => true,
                'export_excel' => true,
                'gradebook_input' => true,
                'tp_management' => true,
                'kkm_custom' => true,
                'print_rapor' => true,
                'view_kesiswaan' => true,
                'manage_attendance' => true,
                'edit_attendance' => true,
                'record_late' => true,
                'manage_violations' => true,
                'manage_violation_rules' => true,
            ],
            'waka_kurikulum' => [
                'master_access' => false,
                'manage_users' => false,
                'delete_users' => false,
                'soft_delete_students' => false,
                'force_delete_students' => false,
                'role_authorization' => false,
                'create_subjects' => true,
                'delete_subjects' => false,
                'plotting_teachers' => true,
                'manage_classes' => true,
                'manage_students' => false,
                'remove_student_from_class' => false,
                'manage_promotions' => true,
                'manage_ppdb' => true,
                'view_dashboard_stats' => true,
                'supervision_overview' => true,
                'view_legger' => true,
                'export_excel' => true,
                'gradebook_input' => false,
                'tp_management' => false,
                'kkm_custom' => false,
                'print_rapor' => true,
                'view_kesiswaan' => false,
                'manage_attendance' => false,
                'edit_attendance' => false,
                'record_late' => false,
                'manage_violations' => false,
                'manage_violation_rules' => false,
            ],
            'waka_kesiswaan' => [
                'master_access' => false,
                'manage_users' => false,
                'delete_users' => false,
                'soft_delete_students' => false,
                'force_delete_students' => false,
                'role_authorization' => false,
                'create_subjects' => false,
                'delete_subjects' => false,
                'plotting_teachers' => false,
                'manage_classes' => false,
                'manage_students' => false,
                'remove_student_from_class' => false,
                'manage_promotions' => false,
                'manage_ppdb' => false,
                'view_dashboard_stats' => false,
                'supervision_overview' => false,
                'view_legger' => false,
                'export_excel' => true,
                'gradebook_input' => false,
                'tp_management' => false,
                'kkm_custom' => false,
                'print_rapor' => false,
                'view_kesiswaan' => true,
                'manage_attendance' => true,
                'edit_attendance' => true,
                'record_late' => true,
                'manage_violations' => true,
                'manage_violation_rules' => true,
            ],
            'kurikulum' => [
                'master_access' => false,
                'manage_users' => false,
                'delete_users' => false,
                'soft_delete_students' => false,
                'force_delete_students' => false,
                'role_authorization' => false,
                'create_subjects' => true,
                'delete_subjects' => true,
                'plotting_teachers' => true,
                'manage_classes' => true,
                'manage_students' => true,
                'remove_student_from_class' => true,
                'manage_promotions' => true,
                'manage_ppdb' => true,
                'view_dashboard_stats' => true,
                'supervision_overview' => false,
                'view_legger' => true,
                'export_excel' => true,
                'gradebook_input' => false,
                'tp_management' => false,
                'kkm_custom' => false,
                'print_rapor' => false,
                'view_kesiswaan' => false,
                'manage_attendance' => false,
                'edit_attendance' => false,
                'record_late' => false,
                'manage_violations' => false,
                'manage_violation_rules' => false,
            ],
            'kepsek' => [
                'master_access' => false,
                'manage_users' => false,
                'delete_users' => false,
                'soft_delete_students' => false,
                'force_delete_students' => false,
                'role_authorization' => false,
                'create_subjects' => false,
                'delete_subjects' => false,
                'plotting_teachers' => false,
                'manage_classes' => false,
                'manage_students' => false,
                'remove_student_from_class' => false,
                'manage_promotions' => false,
                'manage_ppdb' => false,
                'view_dashboard_stats' => true,
                'supervision_overview' => true,
                'view_legger' => true,
                'export_excel' => true,
                'gradebook_input' => false,
                'tp_management' => false,
                'kkm_custom' => false,
                'print_rapor' => true,
                'view_kesiswaan' => true,
                'manage_attendance' => false,
                'edit_attendance' => false,
                'record_late' => false,
                'manage_violations' => false,
                'manage_violation_rules' => false,
            ],
            'wali_kelas' => [
                'master_access' => false,
                'manage_users' => false,
                'delete_users' => false,
                'soft_delete_students' => false,
                'force_delete_students' => false,
                'role_authorization' => false,
                'create_subjects' => false,
                'delete_subjects' => false,
                'plotting_teachers' => false,
                'manage_classes' => false,
                'manage_students' => false,
                'remove_student_from_class' => true,
                'manage_promotions' => false,
                'manage_ppdb' => false,
                'view_dashboard_stats' => false,
                'supervision_overview' => false,
                'view_legger' => true,
                'export_excel' => true,
                'gradebook_input' => true,
                'tp_management' => true,
                'kkm_custom' => true,
                'print_rapor' => true,
                'view_kesiswaan' => true,
                'manage_attendance' => true,
                'edit_attendance' => true,
                'record_late' => true,
                'manage_violations' => true,
                'manage_violation_rules' => false,
            ],
            'guru' => [
                'master_access' => false,
                'manage_users' => false,
                'delete_users' => false,
                'soft_delete_students' => false,
                'force_delete_students' => false,
                'role_authorization' => false,
                'create_subjects' => false,
                'delete_subjects' => false,
                'plotting_teachers' => false,
                'manage_classes' => false,
                'manage_students' => false,
                'remove_student_from_class' => false,
                'manage_promotions' => false,
                'manage_ppdb' => false,
                'view_dashboard_stats' => false,
                'supervision_overview' => false,
                'view_legger' => false,
                'export_excel' => false,
                'gradebook_input' => true,
                'tp_management' => true,
                'kkm_custom' => true,
                'print_rapor' => true,
                'view_kesiswaan' => true,
                'manage_attendance' => false,
                'edit_attendance' => false,
                'record_late' => false,
                'manage_violations' => true,
                'manage_violation_rules' => false,
            ],
            'guru_piket' => [
                'master_access' => false,
                'manage_users' => false,
                'delete_users' => false,
                'soft_delete_students' => false,
                'force_delete_students' => false,
                'role_authorization' => false,
                'create_subjects' => false,
                'delete_subjects' => false,
                'plotting_teachers' => false,
                'manage_classes' => false,
                'manage_students' => false,
                'remove_student_from_class' => false,
                'manage_promotions' => false,
                'manage_ppdb' => false,
                'view_dashboard_stats' => false,
                'supervision_overview' => false,
                'view_legger' => false,
                'export_excel' => false,
                'gradebook_input' => false,
                'tp_management' => false,
                'kkm_custom' => false,
                'print_rapor' => false,
                'view_kesiswaan' => true,
                'manage_attendance' => false,
                'edit_attendance' => false,
                'record_late' => true,
                'manage_violations' => true,
                'manage_violation_rules' => false,
            ],
            'sekretaris' => [
                'master_access' => false,
                'manage_users' => false,
                'delete_users' => false,
                'soft_delete_students' => false,
                'force_delete_students' => false,
                'role_authorization' => false,
                'create_subjects' => false,
                'delete_subjects' => false,
                'plotting_teachers' => false,
                'manage_classes' => false,
                'manage_students' => false,
                'remove_student_from_class' => false,
                'manage_promotions' => false,
                'manage_ppdb' => false,
                'view_dashboard_stats' => false,
                'supervision_overview' => false,
                'view_legger' => false,
                'export_excel' => false,
                'gradebook_input' => false,
                'tp_management' => false,
                'kkm_custom' => false,
                'print_rapor' => false,
                'view_kesiswaan' => true,
                'manage_attendance' => true,
                'edit_attendance' => false,
                'record_late' => false,
                'manage_violations' => false,
                'manage_violation_rules' => false,
            ],
        ];
    }

    /**
     * Helper to verify super admin / admin
     */
    protected function isUserSuperAdmin(Request $request): bool
    {
        $userId = $request->header('X-User-Id');
        if ($userId) {
            $user = User::find($userId);
            if ($user) {
                return in_array($user->role, ['super_admin', 'admin']);
            }
        }

        $roleHeader = $request->header('X-User-Role');
        if ($roleHeader) {
            return in_array($roleHeader, ['super_admin', 'admin']);
        }

        return false;
    }

    /**
     * Get Complete Role Authorization Matrix & Statistics
     */
    public function getMatrix(Request $request): JsonResponse
    {
        $defaultMatrix = $this->getDefaultMatrix();

        // Check if database has stored permissions
        $dbRows = DB::table('role_permissions')->get();

        $matrix = $defaultMatrix;
        $existingKeys = [];
        if ($dbRows->isNotEmpty()) {
            foreach ($dbRows as $row) {
                $matrix[$row->role][$row->permission_key] = (bool)$row->is_granted;
                $existingKeys[$row->role . ':' . $row->permission_key] = true;
            }
        }

        // Auto-seed missing rows from defaultMatrix into role_permissions
        $missingData = [];
        foreach ($defaultMatrix as $r => $perms) {
            foreach ($perms as $pk => $val) {
                if (!isset($existingKeys[$r . ':' . $pk])) {
                    $missingData[] = [
                        'role' => $r,
                        'permission_key' => $pk,
                        'is_granted' => $val,
                        'created_at' => now(),
                        'updated_at' => now(),
                    ];
                }
            }
        }
        if (!empty($missingData)) {
            DB::table('role_permissions')->insert($missingData);
        }

        // Count users per role
        $roleUserCounts = DB::table('users')
            ->select('role', DB::raw('count(*) as count'))
            ->groupBy('role')
            ->pluck('count', 'role')
            ->toArray();

        $roles = array_map(function ($r) use ($roleUserCounts) {
            $r['user_count'] = $roleUserCounts[$r['id']] ?? 0;
            return $r;
        }, $this->getRolesDefinition());

        return response()->json([
            'status' => 'success',
            'data' => [
                'roles' => $roles,
                'permission_groups' => $this->getPermissionGroups(),
                'matrix' => $matrix,
            ],
        ]);
    }

    /**
     * Update Role Permissions Matrix (Super Admin Only)
     */
    public function updateMatrix(Request $request): JsonResponse
    {
        if (!$this->isUserSuperAdmin($request)) {
            return response()->json([
                'status' => 'error',
                'message' => 'Akses ditolak: Hanya Super Admin yang berhak mengubah matriks otorisasi hak akses.',
            ], 403);
        }

        $validated = $request->validate([
            'matrix' => 'required|array',
        ]);

        $matrix = $validated['matrix'];

        foreach ($matrix as $roleKey => $perms) {
            if (is_array($perms)) {
                foreach ($perms as $permKey => $isGranted) {
                    DB::table('role_permissions')->updateOrInsert(
                        ['role' => $roleKey, 'permission_key' => $permKey],
                        [
                            'is_granted' => (bool)$isGranted,
                            'updated_at' => now(),
                        ]
                    );
                }
            }
        }

        return response()->json([
            'status' => 'success',
            'message' => 'Matriks otorisasi hak akses peran berhasil diperbarui!',
            'data' => [
                'matrix' => $matrix,
            ],
        ]);
    }

    /**
     * Reset permissions matrix to initial default
     */
    public function resetMatrix(Request $request): JsonResponse
    {
        if (!$this->isUserSuperAdmin($request)) {
            return response()->json([
                'status' => 'error',
                'message' => 'Akses ditolak: Hanya Super Admin yang berhak mereset matriks otorisasi.',
            ], 403);
        }

        DB::table('role_permissions')->truncate();

        $defaultMatrix = $this->getDefaultMatrix();
        $insertData = [];
        foreach ($defaultMatrix as $r => $perms) {
            foreach ($perms as $pk => $val) {
                $insertData[] = [
                    'role' => $r,
                    'permission_key' => $pk,
                    'is_granted' => $val,
                    'created_at' => now(),
                    'updated_at' => now(),
                ];
            }
        }
        DB::table('role_permissions')->insert($insertData);

        return response()->json([
            'status' => 'success',
            'message' => 'Matriks otorisasi berhasil dikembalikan ke standar awal.',
            'data' => [
                'matrix' => $defaultMatrix,
            ],
        ]);
    }

    /**
     * Fast Update User Role directly from Authorization Page
     */
    public function updateUserRole(Request $request, int $userId): JsonResponse
    {
        if (!$this->isUserSuperAdmin($request)) {
            return response()->json([
                'status' => 'error',
                'message' => 'Akses ditolak: Hanya Super Admin yang berhak mengubah peran akun pengguna.',
            ], 403);
        }

        $validated = $request->validate([
            'role' => 'required|in:super_admin,admin,waka_kurikulum,waka_kesiswaan,kurikulum,guru,wali_kelas,kepsek,guru_piket,sekretaris,siswa',
        ]);

        $user = User::find($userId);
        if (!$user) {
            return response()->json(['status' => 'error', 'message' => 'Pengguna tidak ditemukan.'], 404);
        }

        $user->role = $validated['role'];
        $user->save();

        return response()->json([
            'status' => 'success',
            'message' => "Peran pengguna {$user->name} berhasil diperbarui menjadi {$validated['role']}!",
            'data' => [
                'id' => $user->id,
                'name' => $user->name,
                'role' => $user->role,
            ],
        ]);
    }
}
