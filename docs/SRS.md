# Software Requirements Specification (SRS)
## Sistem Manajemen & Daftar Nilai Kurikulum Merdeka (Portal SKI Gradebook)

---

### 1. Pendahuluan (Introduction)

#### 1.1. Tujuan Dokumen
Dokumen Spesifikasi Kebutuhan Perangkat Lunak (*Software Requirements Specification* - SRS) ini mendefinisikan persyaratan fungsional, non-fungsional, spesifikasi arsitektur, skema basis data, dan aturan bisnis matematis untuk pembangunan **Portal SKI Gradebook**. Sistem ini menggantikan format berkas spreadsheet Excel konvensional (`01 PAK 2526 Anie (1).xlsx`) dengan aplikasi web modern berbasis **Laravel 11** dan **React 19**.

#### 1.2. Cakupan Produk
Portal SKI Gradebook mencakup:
1. Pengelolaan data akademik (Tahun Ajaran, Semester, Kelas, Rombel, Mata Pelajaran, Guru, dan Siswa).
2. Perencanaan pembelajaran berbasis Kurikulum Merdeka (Capaian Pembelajaran, Lingkup Materi, Tujuan Pembelajaran $\le 100$ karakter).
3. Modul *Interactive Grid Gradebook* dengan navigasi keyboard, *optimistic auto-save*, dan validasi batas nilai.
4. Engine perhitungan matematis otomatis untuk Ulangan Harian, *Remedial Capping* berbasis KKTP, Bobot Asesmen Blok, dan Rerata Rapor.
5. Mesin otomasi deskripsi narasi capaian kompetensi sesuai standar e-Rapor Kurikulum Merdeka.
6. Analisis ketuntasan belajar dan rekapitulasi data akademik.
7. Modul ekspor/impor berkas Excel yang kompatibel dengan format lama dan e-Rapor nasional.

---

### 2. Arsitektur Sistem & Pemilihan Teknologi (System Architecture & Tech Stack)

#### 2.1. Diagram Arsitektur Tingkat Tinggi

```mermaid
flowchart TD
    subgraph Client["Frontend Client (Single Page Application)"]
        UI["React 19 + TypeScript"]
        UIComponents["shadcn/ui + Tailwind CSS"]
        GridEngine["TanStack Table v8 (Fast Virtualized Spreadsheet Grid)"]
        StateManagement["TanStack Query (Cache) + Zustand (Local State)"]
    end

    subgraph Gateway["HTTP RESTful API / HTTPS"]
        JSON["JSON Request / Response (Bearer Token Sanctum)"]
    end

    subgraph Backend["Backend Application (Laravel 11)"]
        Router["Laravel API Router"]
        AuthMiddleware["Sanctum Auth & RBAC Middleware"]
        Controller["API Controllers (GradeController, TPController, etc.)"]
        Services["Domain Services (GradingEngine, RemedialService, DescriptorService)"]
        QueueJobs["Queue Workers (Excel Import/Export & Batch Report Generation)"]
    end

    subgraph DatabaseStorage["Storage & Persistence"]
        DB[("MySQL 8.0 / PostgreSQL 16 Relational DB")]
        Redis[("Redis (Cache & Session & Queue)")]
        FileStorage["Storage (Excel Template & Generated PDF Legger)"]
    end

    UI --> GridEngine
    GridEngine --> StateManagement
    StateManagement --> JSON
    JSON --> Router
    Router --> AuthMiddleware
    AuthMiddleware --> Controller
    Controller --> Services
    Services --> DB
    Controller --> QueueJobs
    QueueJobs --> Redis
    QueueJobs --> FileStorage
```

#### 2.2. Pemilihan Teknologi & Pustaka Modern

| Komponen | Pilihan Teknologi | Alasan Pemilihan |
| :--- | :--- | :--- |
| **Backend Framework** | **Laravel 11 (PHP 8.3+)** | Keamanan bawaan, arsitektur ORM Eloquent yang kuat, migrasi database terstruktur, dan ekosistem queue yang andal. |
| **Autentikasi & Otorisasi** | **Laravel Sanctum + Spatie Permission** | Token-based auth untuk SPA + Role-Based Access Control (Super Admin, Kurikulum, Guru, Wali Kelas). |
| **Frontend Framework** | **React 19 + Vite + TypeScript** | Performa render tinggi, tipe data statis yang aman, pemanfaatan ekosistem library UI modern. |
| **Data Grid (Spreadsheet)** | **TanStack Table v8 + TanStack Virtual** | Engine grid headless paling bertenaga di ekosistem React. Mampu merender ribuan sel dengan navigasi keyboard (`Arrow`, `Tab`, `Enter`) secepat Excel. |
| **Komponen UI** | **shadcn/ui + Radix UI + Tailwind CSS v4** | Desain komponen accessible, ringan, modern, mudah disesuaikan dengan identitas visual sekolah. |
| **State & Cache Manager** | **TanStack Query v5 + Zustand** | Optimistic update untuk *auto-save* instan tanpa *loading spinner* yang mengganggu guru. |
| **Form & Validasi** | **React Hook Form + Zod** | Validasi input skema nilai secara real-time di sisi klien sebelum dikirim ke API. |
| **Excel Processing Engine** | **Maatwebsite/Laravel-Excel / OpenSpout** | Membaca dan menulis file spreadsheet `.xlsx` dengan efisiensi memori tinggi untuk impor nilai massal. |

---

### 3. Skema Basis Data Relasional (Database Schema & ERD)

```mermaid
erDiagram
    ACADEMIC_YEARS ||--o{ CLASSES : contains
    CLASSES ||--o{ CLASS_STUDENTS : enrolls
    STUDENTS ||--o{ CLASS_STUDENTS : belongs_to
    TEACHERS ||--o{ COURSE_ASSIGNMENTS : assigned_to
    SUBJECTS ||--o{ COURSE_ASSIGNMENTS : for_subject
    CLASSES ||--o{ COURSE_ASSIGNMENTS : taught_in
    COURSE_ASSIGNMENTS ||--o{ LEARNING_OBJECTIVES : defines
    COURSE_ASSIGNMENTS ||--o{ ASSESSMENT_CONFIGS : has
    COURSE_ASSIGNMENTS ||--o{ STUDENT_GRADES : records
    LEARNING_OBJECTIVES ||--o{ ASSESSMENT_SCORES : graded_in
    STUDENTS ||--o{ ASSESSMENT_SCORES : achieves

    ACADEMIC_YEARS {
        uuid id PK
        string code "2026/2027"
        enum semester "ganjil, genap"
        boolean is_active
        date start_date
        date end_date
    }

    STUDENTS {
        uuid id PK
        string nis UK "25-5860"
        string nisn UK "0107926931"
        string full_name
        enum gender "L, P"
    }

    CLASSES {
        uuid id PK
        uuid academic_year_id FK
        string name "X E"
        string level "X, XI, XII"
        string unit "Reguler, Kurnas"
        uuid homeroom_teacher_id FK
    }

    SUBJECTS {
        uuid id PK
        string code "PAK"
        string name "Pendidikan Agama Kristen"
        integer default_kktp "70"
    }

    COURSE_ASSIGNMENTS {
        uuid id PK
        uuid academic_year_id FK
        uuid class_id FK
        uuid subject_id FK
        uuid teacher_id FK
        integer kktp "70"
        decimal weight_uh "0.7"
        decimal weight_assignment "0.3"
        decimal weight_tp_daily "0.8"
        decimal weight_block "0.2"
        boolean is_locked
    }

    LEARNING_OBJECTIVES {
        uuid id PK
        uuid course_assignment_id FK
        integer order_number "1 s/d 10"
        string code "TP 01"
        string short_name "Alkitab sebagai Firman Allah"
        string description "Menganalisis peran firman Tuhan dalam kehidupan..."
        string material_scope
    }

    ASSESSMENT_SCORES {
        uuid id PK
        uuid student_id FK
        uuid learning_objective_id FK
        decimal uh_original_1
        decimal uh_remedial_1_1
        decimal uh_remedial_1_2
        decimal uh_final_1
        decimal uh_original_2
        decimal uh_remedial_2_1
        decimal uh_remedial_2_2
        decimal uh_final_2
        decimal avg_uh
        json assignments "array [80, 85, 90]"
        decimal avg_assignment
        decimal tp_daily_score
        decimal block_score
        decimal tp_final_score
        string predicate "A, B, C, D"
    }

    STUDENT_GRADES {
        uuid id PK
        uuid course_assignment_id FK
        uuid student_id FK
        decimal final_score
        string final_predicate
        text narrative_description
    }
```

---

### 4. Aturan Bisnis Matematis (Mathematical & Business Logic Specification)

Berdasarkan rumus terverifikasi dari lembar kerja Excel SMA Kristen Immanuel, berikut aturan formal perhitungan nilai:

#### 4.1. Rumus Remedial Ulangan Harian (*Remedial Capping Policy*)
Untuk setiap butir Ulangan Harian $i$ (misal UH A, B, atau C) dengan nilai asli $U_{\text{orig}}$ dan nilai remedial $R_1, R_2$:

1. Nilai remedial yang diakui ($R_{\text{eff}}$):
   $$R_{\text{eff}} = \max\left( \min(R_1, \text{KKTP}), \min(R_2, \text{KKTP}) \right)$$
   *(Jika siswa mencapai nilai remedial $\ge \text{KKTP}$, maka nilai remedial dibatasi maksimal sebesar nilai $\text{KKTP}$. Jika nilai remedial $<\text{KKTP}$, nilai tersebut diambil utuh).*

2. Nilai akhir Ulangan Harian butir $i$ ($U_{\text{final}, i}$):
   $$U_{\text{final}, i} = \max(U_{\text{orig}}, R_{\text{eff}})$$

3. Rerata Ulangan Harian TP ($\overline{UH}$):
   $$\overline{UH} = \frac{\sum_{i=1}^{k} U_{\text{final}, i}}{k} \quad (\text{di mana } k \text{ adalah jumlah butir UH yang diujikan})$$

#### 4.2. Rumus Rerata Tugas Terstruktur ($\overline{T}$)
Diberikan tugas aktif sebanyak $m$ ($m \le 10$):
$$\overline{T} = \frac{\sum_{j=1}^{m} T_j}{m}$$

#### 4.3. Rumus Nilai Harian Tujuan Pembelajaran ($N_{\text{TP\_Harian}}$)
Dengan bobot bawaan $W_{\text{UH}} = 0.7$ dan $W_{\text{Tugas}} = 0.3$:
$$N_{\text{TP\_Harian}} = (W_{\text{UH}} \times \overline{UH}) + (W_{\text{Tugas}} \times \overline{T})$$

#### 4.4. Rumus Nilai Akhir TP Teori ($N_{\text{TP\_Akhir}}$)
Menggabungkan Nilai Harian TP dan Asesmen Blok ($N_{\text{Blok}}$) dengan bobot $W_{\text{Harian}} = 0.8$ dan $W_{\text{Blok}} = 0.2$:
$$N_{\text{TP\_Akhir}} = \text{ROUND}\Big( (0.8 \times N_{\text{TP\_Harian}}) + (0.2 \times N_{\text{Blok}}), 0 \Big)$$

#### 4.5. Rumus Nilai Akhir Mata Pelajaran (Rapor) ($N_{\text{Rapor}}$)
Rata-rata dari seluruh TP yang diajarkan pada semester aktif ($P$ buah TP aktif):
$$N_{\text{Rapor}} = \text{ROUND}\left( \frac{\sum_{p=1}^{P} N_{\text{TP\_Akhir}, p}}{P}, 0 \right)$$

#### 4.6. Penentuan Skala Interval Predikat Dinamis
Skala predikat ditentukan secara otomatis berdasarkan nilai KKTP mata pelajaran tersebut:
$$\text{Interval} = \frac{100 - \text{KKTP}}{3}$$

Ambang batas predikat didefinisikan sebagai:
- **Predikat A (Sangat Baik)**: $\text{Nilai} \ge \text{KKTP} + 2 \times \text{Interval}$
- **Predikat B (Baik)**: $\text{KKTP} + \text{Interval} \le \text{Nilai} < \text{KKTP} + 2 \times \text{Interval}$
- **Predikat C (Cukup)**: $\text{KKTP} \le \text{Nilai} < \text{KKTP} + \text{Interval}$
- **Predikat D (Perlu Bimbingan)**: $\text{Nilai} < \text{KKTP}$

#### 4.7. Logika Generator Deskripsi Capaian Pembelajaran (e-Rapor KM Rule Engine)
Sistem mencari:
- $TP_{\max} = \text{Tujuan Pembelajaran dengan nilai } N_{\text{TP\_Akhir}} \text{ tertinggi}$
- $TP_{\min} = \text{Tujuan Pembelajaran dengan nilai } N_{\text{TP\_Akhir}} \text{ terendah}$

Aturan narasi:
1. **Kasus Tuntas Penuh ($\overline{N} \ge 85$)**:
   > `"[Nama Siswa] secara umum sudah menguasai kompetensi [Nama Mapel] dengan sangat baik, terutama kompetensi [Deskripsi Singkat TP_Max]."`
2. **Kasus Tuntas Standar ($\text{KKTP} \le \overline{N} < 85$)**:
   > `"[Nama Siswa] secara umum sudah menguasai kompetensi [Nama Mapel] dengan baik, terutama kompetensi [Deskripsi Singkat TP_Max]."`
3. **Kasus Memerlukan Peningkatan / Intervensi ($\overline{N} < \text{KKTP}$ atau $N_{\text{TP\_Min}} < \text{KKTP}$)**:
   > `"[Nama Siswa] secara umum perlu meningkatkan penguasaan kompetensi [Nama Mapel], terutama kompetensi [Deskripsi Singkat TP_Min]."`

---

### 5. Kebutuhan Fungsional (Functional Requirements)

| Kode Kebutuhan | Nama Modul | Deskripsi Spesifikasi Fungsional |
| :--- | :--- | :--- |
| **FR-001** | Autentikasi & RBAC | Sistem menyediakan otentikasi aman berbasis JWT/Sanctum dengan 4 peran: Admin, Guru, Wali Kelas, Kepala Sekolah. |
| **FR-002** | Master Data Akademik | Admin dapat mengelola Tahun Ajaran, Semester, Jenjang, Kelas, dan Mata Pelajaran. |
| **FR-003** | Penugasan Guru (Teaching Assignment) | Admin menetapkan guru pengampu untuk kelas dan mata pelajaran tertentu beserta nilai KKTP spesifik. |
| **FR-004** | Setup ATP / TP | Guru dapat menentukan hingga 10 Tujuan Pembelajaran per semester dengan validasi panjang karakter $\le 100$. |
| **FR-005** | Clone ATP | Guru dapat menyalin daftar TP dari satu rombel ke rombel lain dalam tingkat yang sama. |
| **FR-006** | Fast Interactive Grid | Grid spreadsheet merender daftar seluruh siswa rombel dengan dukungan navigasi `Arrow Keys`, `Enter`, `Tab`. |
| **FR-007** | Auto-Save System | Perubahan nilai pada grid sel disimpan secara otomatis (*debounced* 800ms) tanpa memerlukan klik tombol simpan manual. |
| **FR-008** | Input UH & Remedial Capping | Input nilai UH (A, B, C) dan Remedial (1, 2) dengan kalkulasi otomatis batas atas KKTP sesuai aturan bisnis Bagian 4.1. |
| **FR-009** | Input Tugas Terstruktur | Input nilai Tugas 1 s/d 10 secara dinamis; kolom tugas yang kosong diabaikan dari pembagian rerata. |
| **FR-010** | Input Asesmen Blok | Grid khusus pengisian nilai ujian blok per TP dengan visualisasi indikator ketercapaian. |
| **FR-011** | Kalkulasi Real-Time | Sistem menghitung Nilai Harian, Nilai Akhir TP, dan Nilai Rapor di sisi klien (instant feedback) dan memvalidasi di sisi server. |
| **FR-012** | Generator Deskripsi e-Rapor | Sistem merangkai teks deskripsi rapor secara otomatis berdasarkan $TP_{\max}$ dan $TP_{\min}$, serta menyediakan opsi *manual edit* bagi guru. |
| **FR-013** | Analisis Ketuntasan | Dashboard menyajikan persentase siswa tuntas vs belum tuntas per TP secara grafis (diagram batang/donat). |
| **FR-014** | Import Excel Lama | Sistem membaca file Excel `01 PAK 2526 Anie.xlsx` dan memetakan nilai UH, Tugas, Blok, dan data siswa ke basis data. |
| **FR-015** | Export Legger & e-Rapor | Sistem mengekspor file Excel rekapitulasi nilai yang formatnya sesuai dengan skema impor e-Rapor Kurikulum Merdeka Kemendikbudristek. |
| **FR-016** | Kunci Nilai (Grade Lock) | Admin/Kurikulum dapat mengunci pengubahan nilai setelah batas masa penilaian semester berakhir. |
| **FR-017** | Audit Log Nilai | Setiap pengubahan nilai mencatat data riwayat: pengguna, waktu pengubahan, nilai lama, dan nilai baru. |

---

### 6. Kebutuhan Non-Fungsional (Non-Functional Requirements)

1. **Performa & Responsivitas (Performance)**:
   - Waktu muat halaman pertama grid nilai $< 1.5$ detik.
   - Latensi penyimpanan *auto-save* $< 300$ ms pada koneksi LAN/WiFi sekolah.
   - Pemanfaatan *virtualization* (`@tanstack/react-virtual`) agar konsumsi memori browser tetap stabil meski merender ratusan baris data.
2. **Keamanan (Security)**:
   - Enkripsi password menggunakan algoritma `bcrypt` / `argon2id`.
   - Proteksi penuh terhadap serangan CSRF, XSS, dan SQL Injection melalui ORM Laravel Eloquent.
   - Validasi hak akses bertingkat: Guru hanya dapat melihat dan mengedit nilai pada kelas dan mata pelajaran yang ditugaskan kepadanya.
3. **Keandalan & Integritas Data (Reliability)**:
   - Menggunakan mekanisme transaksi basis data (*Database Transactions*) pada setiap operasi penyimpanan batch atau impor Excel agar tidak terjadi data inkonsisten (*partial write*).
   - Backup otomatis database secara berkala setiap hari pada tengah malam.
4. **Kemudahan Penggunaan (Usability & Accessibility)**:
   - Antarmuka ramah pengguna (*user-friendly*), adaptif terhadap layar laptop 13-15 inci (resolusi standar guru $1366\times768$ hingga $1920\times1080$).
   - Dilengkapi konfirmasi visual (*toast notifications*) dan indikator status koneksi (*Online / Syncing / Offline*).

---

### 7. Spesifikasi Antarmuka API RESTful (REST API Endpoints)

| Metode | Endpoint URL | Deskripsi Fungsi | Otorisasi |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/v1/auth/login` | Login pengguna & penerbitan Bearer Token | Publik |
| `GET` | `/api/v1/academic-years/active` | Mengambil tahun ajaran dan semester aktif | Terautentikasi |
| `GET` | `/api/v1/teacher/assignments` | Mengambil daftar kelas dan mapel yang diampu guru login | Guru |
| `GET` | `/api/v1/assignments/{id}/learning-objectives` | Mengambil daftar 10 TP untuk penugasan tertentu | Guru / Admin |
| `POST` | `/api/v1/assignments/{id}/learning-objectives` | Menyimpan / memperbarui teks deskripsi TP | Guru / Admin |
| `GET` | `/api/v1/assignments/{id}/gradebook` | Mengambil data lengkap matriks nilai siswa satu rombel | Guru / Wali / Admin |
| `PATCH`| `/api/v1/scores/cell-update` | Menyimpan perubahan 1 sel nilai secara instan (*Auto-Save*) | Guru |
| `POST` | `/api/v1/scores/batch-update` | Menyimpan sekumpulan nilai siswa secara massal | Guru |
| `GET` | `/api/v1/assignments/{id}/analytics` | Mengambil data statistik ketuntasan per TP & remedial | Guru / Admin |
| `POST` | `/api/v1/assignments/{id}/import-excel` | Mengunggah dan memproses file Excel legacy | Guru / Admin |
| `GET` | `/api/v1/assignments/{id}/export-erapor` | Mengunduh file Excel format ekspor e-Rapor resmi | Guru / Wali / Admin |
| `POST` | `/api/v1/assignments/{id}/lock` | Mengunci data nilai agar tidak dapat diedit lagi | Admin Kurikulum |

---

### 8. Desain Komponen Frontend (Modern React Component Architecture)

Struktur komponen modular pada direktori frontend:
```
src/
├── components/
│   ├── ui/                   # Komponen shadcn/ui (Button, Input, Dialog, Tooltip, Badge, Dropdown)
│   ├── gradebook/
│   │   ├── GradebookGrid.tsx         # Virtualized TanStack Table utama
│   │   ├── GradeCell.tsx             # Sel input adaptif dengan keyboard listener (Enter, Tab, Arrow)
│   │   ├── RemedialPopover.tsx       # Popover rincian Remedial 1 & 2 dengan capping logic
│   │   ├── TPSelectorTabs.tsx        # Tab navigasi TP 01 s/d TP 10, Ujian Blok, dan Rekap
│   │   ├── DescriptorPreviewModal.tsx# Modal review narasi deskripsi e-rapor otomatis
│   │   ├── GradebookToolbar.tsx      # Filter, Search, Action Button (Export, Import, Lock)
│   │   └── SyncStatusBadge.tsx       # Indikator "Menyimpan...", "Tersimpan", "Gagal"
│   └── analytics/
│       ├── KetuntasanBarChart.tsx    # Diagram batang statistik kelulusan TP
│       └── RemedialStudentList.tsx   # Daftar siswa yang belum tuntas
├── hooks/
│   ├── useGradebookData.ts           # React Query hook untuk fetch dan cache data nilai
│   ├── useCellAutoSave.ts            # Debounced optimistic mutation hook
│   └── useKeyboardNavigation.ts      # Custom hook navigasi panah keyboard pada tabel
└── types/
    └── gradebook.ts                  # TypeScript interface untuk Score, TP, Student, Assignment
```

---
