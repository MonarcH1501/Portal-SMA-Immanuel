<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

class KesiswaanSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Create or ensure Kesiswaan Users
        $wakaKesiswaan = User::updateOrCreate(
            ['email' => 'novita.arlinda@ski.sch.id'],
            [
                'name' => 'Novita Arlinda, S.Pd., B.Sc., Gr.',
                'password' => Hash::make('Qwerty123'),
                'role' => 'waka_kesiswaan',
                'nip' => '197508122001122001',
            ]
        );

        $guruPiket = User::updateOrCreate(
            ['email' => 'guru.piket@ski.sch.id'],
            [
                'name' => 'Dra. Linda Permata',
                'password' => Hash::make('Qwerty123'),
                'role' => 'guru_piket',
                'nip' => '198204152006042003',
            ]
        );

        // Class 1 (X E)
        $class10E = DB::table('classes')->where('name', 'like', '%X E%')->first() ?? DB::table('classes')->first();
        $class10EId = $class10E ? $class10E->id : 1;

        $sekretaris = User::updateOrCreate(
            ['email' => 'sekretaris.10e@ski.sch.id'],
            [
                'name' => 'Sekretaris Kelas X E',
                'password' => Hash::make('Qwerty123'),
                'role' => 'sekretaris',
                'nip' => 'SEK-10E',
                'class_id' => $class10EId,
            ]
        );

        if ($class10E) {
            DB::table('classes')->where('id', $class10E->id)->update([
                'secretary_id' => $sekretaris->id,
            ]);
        }

        // 2. Master Violation Rules (Buku Merah SMAK Immanuel)
        $rules = [
            // Kebersihan (BRSH)
            ['code' => 'BRSH-01', 'category' => 'Kebersihan', 'name' => 'Berpenampilan tidak rapi atau tidak sesuai ketentuan sekolah (rambut, kuku, riasan, dll)', 'points' => 5],
            ['code' => 'BRSH-02', 'category' => 'Kebersihan', 'name' => 'Membawa atau memakai perhiasan atau aksesoris (gelang, kalung, anting, tindik, tato dll) tidak sesuai ketentuan aturan sekolah', 'points' => 5],
            ['code' => 'BRSH-03', 'category' => 'Kebersihan', 'name' => 'Rambut diwarnai, kecuali hitam, siswa diminta untuk menghitamkan rambut kembali', 'points' => 5],
            ['code' => 'BRSH-04', 'category' => 'Kebersihan', 'name' => 'Mencoret-coret baju seragam atau baju olahraga', 'points' => 5],

            // Kedisiplinan (DISP)
            ['code' => 'DISP-01', 'category' => 'Kedisiplinan', 'name' => 'Meninggalkan kelas tanpa izin saat KBM', 'points' => 5],
            ['code' => 'DISP-02', 'category' => 'Kedisiplinan', 'name' => 'Keluar sekolah tanpa izin', 'points' => 10],
            ['code' => 'DISP-03', 'category' => 'Kedisiplinan', 'name' => 'Membeli atau memesan makanan dari luar lingkungan sekolah', 'points' => 5],
            ['code' => 'DISP-04', 'category' => 'Kedisiplinan', 'name' => 'Menyalahgunakan izin keluar ketika KBM namun tidak kembali', 'points' => 5],
            ['code' => 'DISP-05', 'category' => 'Kedisiplinan', 'name' => 'Membuat keributan saat KBM/Upacara/Ibadah', 'points' => 3],
            ['code' => 'DISP-06', 'category' => 'Kedisiplinan', 'name' => 'Mengendarai kendaraan dengan suara bising atau tidak sesuai aturan', 'points' => 5],
            ['code' => 'DISP-07', 'category' => 'Kedisiplinan', 'name' => 'Membawa barang atau media yang tidak berhubungan dengan KBM dan menggunakannya saat pelajaran berlangsung (barang disita)', 'points' => 3],
            ['code' => 'DISP-08', 'category' => 'Kedisiplinan', 'name' => 'Makan pada saat kegiatan pembelajaran berlangsung', 'points' => 3],
            ['code' => 'DISP-09', 'category' => 'Kedisiplinan', 'name' => 'Tidak memakai atribut sekolah secara lengkap (dasi, ikat pinggang, badge, dll)', 'points' => 3],
            ['code' => 'DISP-10', 'category' => 'Kedisiplinan', 'name' => 'Memakai sepatu yang tidak sesuai standar sekolah', 'points' => 3],
            ['code' => 'DISP-11', 'category' => 'Kedisiplinan', 'name' => 'Memakai kaus kaki yang tidak sesuai standar sekolah', 'points' => 3],
            ['code' => 'DISP-12', 'category' => 'Kedisiplinan', 'name' => 'Tidak memakai seragam olahraga saat KBM PJOK', 'points' => 3],
            ['code' => 'DISP-13', 'category' => 'Kedisiplinan', 'name' => 'Memakai seragam sekolah yang tidak sesuai standar ketentuan hari', 'points' => 3],
            ['code' => 'DISP-14', 'category' => 'Kedisiplinan', 'name' => 'Terlambat datang ke sekolah (Terlambat Pagi / TP)', 'points' => 6],
            ['code' => 'DISP-15', 'category' => 'Kedisiplinan', 'name' => 'Terlambat masuk kelas setelah jam istirahat (Terlambat Masuk / TM)', 'points' => 3],
            ['code' => 'DISP-16', 'category' => 'Kedisiplinan', 'name' => 'Tidak masuk tanpa keterangan (Alpa) baik pada hari efektif, atau kegiatan wajib sekolah', 'points' => 8],
            ['code' => 'DISP-17', 'category' => 'Kedisiplinan', 'name' => 'Menggunakan gawai / gadget tanpa seizin guru atau di luar instruksi pembelajaran', 'points' => 5],
            ['code' => 'DISP-18', 'category' => 'Kedisiplinan', 'name' => 'Membawa senjata tajam atau benda berbahaya ke lingkungan sekolah', 'points' => 30],
            ['code' => 'DISP-19', 'category' => 'Kedisiplinan', 'name' => 'Peserta didik memakai seragam sekolah dan/atau berada di tempat tidak pantas (klub malam, judi, dll)', 'points' => 30],
            ['code' => 'DISP-20', 'category' => 'Kedisiplinan', 'name' => 'Merekam atau mengunggah konten yang tidak pantas, memalukan, atau melecehkan pihak lain di lingkungan sekolah', 'points' => 40],

            // Hubungan Sosial (HSOS)
            ['code' => 'HSOS-01', 'category' => 'Hubungan Sosial', 'name' => 'Menghasut / memfitnah / adu domba antar peserta didik', 'points' => 30],
            ['code' => 'HSOS-02', 'category' => 'Hubungan Sosial', 'name' => 'Menghasut orang lain untuk melawan pihak sekolah', 'points' => 30],
            ['code' => 'HSOS-03', 'category' => 'Hubungan Sosial', 'name' => 'Terlibat dalam perjudian atau taruhan', 'points' => 40],
            ['code' => 'HSOS-04', 'category' => 'Hubungan Sosial', 'name' => 'Terlibat perkelahian / tawuran fisik baik di dalam maupun di luar sekolah', 'points' => 60],
            ['code' => 'HSOS-05', 'category' => 'Hubungan Sosial', 'name' => 'Menjadi provokator perkelahian / keributan massal', 'points' => 40],
            ['code' => 'HSOS-06', 'category' => 'Hubungan Sosial', 'name' => 'Mempermainkan, mengancam, atau mengintimidasi (bullying) warga sekolah', 'points' => 40],
            ['code' => 'HSOS-07', 'category' => 'Hubungan Sosial', 'name' => 'Melakukan tindakan berbahaya / sembrono yang berpotensi mencederai teman', 'points' => 40],

            // Kejujuran (JJUR)
            ['code' => 'JJUR-01', 'category' => 'Kejujuran', 'name' => 'Berbohong kepada guru atau staf sekolah', 'points' => 10],
            ['code' => 'JJUR-02', 'category' => 'Kejujuran', 'name' => 'Membuat surat izin palsu atau memalsukan tanda tangan / data orang tua', 'points' => 30],
            ['code' => 'JJUR-03', 'category' => 'Kejujuran', 'name' => 'Memberi atau menerima contekan saat asesmen / ujian', 'points' => 30],
            ['code' => 'JJUR-04', 'category' => 'Kejujuran', 'name' => 'Mencuri barang milik sekolah, guru, karyawan, atau sesama teman', 'points' => 50],
            ['code' => 'JJUR-05', 'category' => 'Kejujuran', 'name' => 'Menyebarkan hoaks atau informasi palsu yang meresahkan', 'points' => 30],
            ['code' => 'JJUR-06', 'category' => 'Kejujuran', 'name' => 'Meretas atau merusak sistem informasi / akun sekolah', 'points' => 50],
            ['code' => 'JJUR-07', 'category' => 'Kejujuran', 'name' => 'Menyebarkan konten yang mencemarkan nama baik sekolah atau warga sekolah', 'points' => 50],

            // Kesehatan (KSHT)
            ['code' => 'KSHT-01', 'category' => 'Kesehatan', 'name' => 'Membawa atau menggunakan rokok konvensional / vape / rokok elektrik di lingkungan sekolah', 'points' => 30],
            ['code' => 'KSHT-02', 'category' => 'Kesehatan', 'name' => 'Membawa atau mengonsumsi minuman beralkohol di lingkungan sekolah', 'points' => 30],
            ['code' => 'KSHT-03', 'category' => 'Kesehatan', 'name' => 'Membawa, mengonsumsi, atau mengedarkan narkoba / zat adiktif terlarang', 'points' => 100],

            // Sopan Santun (SSTU)
            ['code' => 'SSTU-01', 'category' => 'Sopan Santun', 'name' => 'Menampilkan konten pornografi / vulgar di lingkungan sekolah', 'points' => 60],
            ['code' => 'SSTU-02', 'category' => 'Sopan Santun', 'name' => 'Berkata kasar, kotor, menghina, atau memaki warga sekolah secara lisan maupun digital', 'points' => 30],
            ['code' => 'SSTU-03', 'category' => 'Sopan Santun', 'name' => 'Berpacaran dengan kontak fisik tidak pantas di lingkungan sekolah', 'points' => 40],
            ['code' => 'SSTU-04', 'category' => 'Sopan Santun', 'name' => 'Melakukan perbuatan asusila atau pelecehan seksual', 'points' => 100],

            // Tanggung Jawab (TJWB)
            ['code' => 'TJWB-01', 'category' => 'Tanggung Jawab', 'name' => 'Merusak atau mengotori fasilitas sarana prasarana sekolah', 'points' => 15],
            ['code' => 'TJWB-02', 'category' => 'Tanggung Jawab', 'name' => 'Tidak mengerjakan tugas atau PR dari guru', 'points' => 5],
            ['code' => 'TJWB-03', 'category' => 'Tanggung Jawab', 'name' => 'Mengerjakan PR mapel lain saat jam pelajaran berlangsung', 'points' => 5],
            ['code' => 'TJWB-04', 'category' => 'Tanggung Jawab', 'name' => 'Tidak membawa perlengkapan belajar yang telah diinstruksikan guru', 'points' => 3],
            ['code' => 'TJWB-05', 'category' => 'Tanggung Jawab', 'name' => 'Tidak melaksanakan tugas piket kebersihan kelas', 'points' => 3],
        ];

        foreach ($rules as $r) {
            DB::table('violation_rules')->updateOrInsert(
                ['code' => $r['code']],
                [
                    'category' => $r['category'],
                    'name' => $r['name'],
                    'points' => $r['points'],
                    'is_active' => true,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]
            );
        }

        // 3. Register Role Permissions for Kesiswaan
        $kesiswaanPermissions = [
            'view_kesiswaan' => true,
            'manage_attendance' => true,
            'edit_attendance' => true,
            'record_late' => true,
            'manage_violations' => true,
            'manage_violation_rules' => true,
        ];

        foreach ($kesiswaanPermissions as $key => $granted) {
            // Super Admin gets all
            DB::table('role_permissions')->updateOrInsert(
                ['role' => 'super_admin', 'permission_key' => $key],
                ['is_granted' => true, 'updated_at' => now()]
            );
            // Waka Kesiswaan gets all kesiswaan permissions
            DB::table('role_permissions')->updateOrInsert(
                ['role' => 'waka_kesiswaan', 'permission_key' => $key],
                ['is_granted' => true, 'updated_at' => now()]
            );
            // Waka Kurikulum explicitly denied
            DB::table('role_permissions')->updateOrInsert(
                ['role' => 'waka_kurikulum', 'permission_key' => $key],
                ['is_granted' => false, 'updated_at' => now()]
            );
            // Admin Kurikulum explicitly denied
            DB::table('role_permissions')->updateOrInsert(
                ['role' => 'kurikulum', 'permission_key' => $key],
                ['is_granted' => false, 'updated_at' => now()]
            );
            // Kepsek read-only monitoring
            DB::table('role_permissions')->updateOrInsert(
                ['role' => 'kepsek', 'permission_key' => $key],
                ['is_granted' => $key === 'view_kesiswaan', 'updated_at' => now()]
            );
            // Wali Kelas can view, manage attendance, edit attendance, record late, manage violations for their class
            DB::table('role_permissions')->updateOrInsert(
                ['role' => 'wali_kelas', 'permission_key' => $key],
                ['is_granted' => $key !== 'manage_violation_rules', 'updated_at' => now()]
            );
            // Guru Mapel can view and report violations during KBM (cannot edit attendance)
            DB::table('role_permissions')->updateOrInsert(
                ['role' => 'guru', 'permission_key' => $key],
                ['is_granted' => in_array($key, ['view_kesiswaan', 'manage_violations']), 'updated_at' => now()]
            );
            // Guru Piket can view, record late, and report violations (cannot edit saved attendance)
            DB::table('role_permissions')->updateOrInsert(
                ['role' => 'guru_piket', 'permission_key' => $key],
                ['is_granted' => in_array($key, ['view_kesiswaan', 'record_late', 'manage_violations']), 'updated_at' => now()]
            );
            // Sekretaris can view and input initial attendance for their class (cannot edit saved data or report violations)
            DB::table('role_permissions')->updateOrInsert(
                ['role' => 'sekretaris', 'permission_key' => $key],
                ['is_granted' => in_array($key, ['view_kesiswaan', 'manage_attendance']), 'updated_at' => now()]
            );
        }

        // And deny non-curriculum roles from curriculum features
        $curriculumPermissions = [
            'master_access', 'manage_users', 'delete_users', 'soft_delete_students',
            'force_delete_students', 'role_authorization', 'create_subjects', 'delete_subjects',
            'plotting_teachers', 'manage_classes', 'manage_students', 'remove_student_from_class',
            'manage_promotions', 'manage_ppdb', 'view_dashboard_stats', 'supervision_overview',
            'view_legger', 'export_excel', 'gradebook_input', 'tp_management', 'kkm_custom', 'print_rapor'
        ];
        foreach ($curriculumPermissions as $cKey) {
            foreach (['waka_kesiswaan', 'guru_piket', 'sekretaris'] as $kRole) {
                DB::table('role_permissions')->updateOrInsert(
                    ['role' => $kRole, 'permission_key' => $cKey],
                    ['is_granted' => false, 'updated_at' => now()]
                );
            }
        }

        // 4. Seed initial realistic sample attendance & violations for current date
        $activeYear = DB::table('academic_years')->where('is_active', true)->first();
        if (!$activeYear) {
            $activeYear = (object)['id' => 1];
        }

        $classes = DB::table('classes')->take(3)->get();
        $today = date('Y-m-d');
        $yesterday = date('Y-m-d', strtotime('-1 day'));

        $teacherUser = DB::table('users')->where('role', 'guru')->first() ?? $wakaKesiswaan;

        foreach ($classes as $cls) {
            $students = DB::table('class_students')
                ->join('students', 'class_students.student_id', '=', 'students.id')
                ->where('class_students.class_id', $cls->id)
                ->select('students.id', 'students.full_name')
                ->get();

            if ($students->isEmpty()) continue;

            foreach ($students as $idx => $st) {
                // Determine sample status: most Hadir, some Sakit/Izin/Alpa/Terlambat
                $status = 'H';
                $notes = null;
                $lateMin = 0;
                $lateType = null;

                if ($idx === 1) {
                    $status = 'S';
                    $notes = 'Surat dokter demam';
                } elseif ($idx === 2) {
                    $status = 'I';
                    $notes = 'Izin keluarga berduka';
                } elseif ($idx === 3) {
                    $status = 'T';
                    $lateMin = 15;
                    $lateType = 'TP';
                    $notes = 'Ban sepeda motor bocor di jalan';
                }

                DB::table('student_daily_attendances')->updateOrInsert(
                    [
                        'class_id' => $cls->id,
                        'student_id' => $st->id,
                        'date' => $today,
                    ],
                    [
                        'academic_year_id' => $activeYear->id,
                        'recorded_by_user_id' => $teacherUser->id,
                        'status' => $status,
                        'late_minutes' => $lateMin,
                        'late_type' => $lateType,
                        'notes' => $notes,
                        'updated_at' => now(),
                        'created_at' => now(),
                    ]
                );
            }

            // Add a sample violation for 1 student
            if ($students->count() >= 4) {
                $violator = $students[3];
                DB::table('student_violations')->updateOrInsert(
                    [
                        'class_id' => $cls->id,
                        'student_id' => $violator->id,
                        'date' => $today,
                        'violation_code' => 'DISP-14',
                    ],
                    [
                        'academic_year_id' => $activeYear->id,
                        'violation_rule_id' => DB::table('violation_rules')->where('code', 'DISP-14')->value('id'),
                        'recorded_by_user_id' => $teacherUser->id,
                        'violation_category' => 'Kedisiplinan',
                        'violation_name' => 'Terlambat datang ke sekolah (Terlambat Pagi / TP)',
                        'points' => 6,
                        'follow_up' => 'nasihat',
                        'notes' => 'Telah diberikan pengarahan oleh guru piket',
                        'status' => 'selesai',
                        'updated_at' => now(),
                        'created_at' => now(),
                    ]
                );
            }
        }
    }
}
