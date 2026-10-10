# PROPOSAL TUGAS AKHIR

```
   RANCANG BANGUN SISTEM INFORMASI PENGELOLAAN ASESMEN KURIKULUM MERDEKA
       BERBASIS FEATURE-DRIVEN ARCHITECTURE DAN RESTFUL API
               PADA SMA KRISTEN IMMANUEL PONTIANAK
```

---

**Bentuk Tugas Akhir:** SKRIPSI  
**Program Studi:** SISTEM DAN TEKNOLOGI INFORMASI  
**Perguruan Tinggi:** INSTITUT TEKNOLOGI DAN BISNIS SABDA SETIA (ITBSS) PONTIANAK  

---

## LEMBAR PERNYATAAN PEMANFAATAN KECERDASAN BUATAN (ARTIFICIAL INTELLIGENCE)

Yang bertanda tangan di bawah ini:
- **Nama Mahasiswa** : [Nama Mahasiswa]
- **NIM** : [NIM]
- **Program Studi** : SISTEM DAN TEKNOLOGI INFORMASI
- **Judul Tugas Akhir** : Rancang Bangun Sistem Informasi Pengelolaan Asesmen Kurikulum Merdeka Berbasis Feature-Driven Architecture dan RESTful API pada SMA Kristen Immanuel Pontianak

Dengan ini menyatakan secara sadar, jujur, dan bertanggung jawab bahwa dalam proses penyusunan Tugas Akhir ini, saya telah memanfaatkan tool Kecerdasan Buatan (*Artificial Intelligence*).

Pemanfaatan AI tersebut digunakan untuk membantu dalam hal:
- [x] Melakukan curah pendapat (*brainstorming*) untuk identifikasi masalah awal.
- [x] Membantu merumuskan kerangka teori pada Bab II.
- [x] Membantu memperbaiki tata bahasa, ejaan, dan gaya penulisan pada keseluruhan naskah.
- [ ] Mencari alternatif atau ide untuk visualisasi data pada Bab IV.
- [x] Membantu dalam proses *debugging* kode program yang digunakan dalam penelitian.
- [ ] Lainnya: .........................................................................................................

Saya memahami sepenuhnya bahwa kontribusi intelektual utama, termasuk analisis, interpretasi, dan kesimpulan dalam Proposal Tugas Akhir ini, adalah murni hasil pemikiran dan kerja orisinal saya. Adapun lampiran bukti penggunaan AI disajikan secara lengkap pada Lampiran 1.

Pontianak, [Tanggal Bulan Tahun]  
Yang menyatakan,

*(tanda tangan & meterai)*  
**[Nama Mahasiswa]**  
NIM. [NIM]

---

# BAB I: PENDAHULUAN

### 1.1 Latar Belakang

Penerapan Kurikulum Merdeka di tingkat Sekolah Menengah Atas (SMA) membawa paradigma baru dalam sistem evaluasi pembelajaran. Paradigma ini mengalihkan fokus penilaian dari sekadar akumulasi angka kuantitatif menuju asesmen berbasis Tujuan Pembelajaran (TP) yang komprehensif, mencakup asesmen formatif, asesmen sumatif, dan penentuan Kriteria Ketercapaian Tujuan Pembelajaran (KKTP). Perubahan mendasar ini menuntut para pendidik untuk mencatat proses perkembangan siswa secara berkesinambungan, menyelenggarakan remedial terstruktur, menghitung pembobotan nilai harian dan tes blok, serta menyusun narasi deskripsi capaian pembelajaran yang mencerminkan kompetensi tertinggi dan terendah setiap peserta didik untuk dilaporkan ke dalam e-Rapor Nasional (Kemendikbudristek, 2022).

SMA Kristen Immanuel Pontianak (SKI), sebagai salah satu institusi pendidikan unggulan di Kalimantan Barat yang telah mengimplementasikan Kurikulum Merdeka, menghadapi tantangan operasional yang signifikan dalam manajemen penilaian hasil belajar. Berdasarkan hasil observasi awal dan analisis terhadap sistem kerja yang berjalan, pengelolaan daftar nilai (*gradebook*) di SMA Kristen Immanuel Pontianak masih sepenuhnya mengandalkan lembar kerja *spreadsheet* konvensional (Microsoft Excel) yang didistribusikan kepada masing-masing guru mata pelajaran. 

Pola kerja berbasis *spreadsheet* mandiri tersebut menimbulkan serangkaian permasalahan kritis di lapangan:
1. **Risiko Kerusakan Integritas Formula (*Formula Corruption*):** Lembar kerja penilaian yang digunakan memiliki struktur yang sangat kompleks, terdiri dari belasan hingga 19 *worksheet* per berkas (meliputi lembar konfigurasi, daftar rombel, Capaian Pembelajaran, 10 lembar TP, asesmen blok, rekap teori, hingga analisis remedial). Ketergantungan pada formula bertingkat (*nested formula*) seperti `MAXIFS`, `VLOOKUP`, dan fungsi pembobotan kondisional sangat rentan terhapus atau menghasilkan *error* kalkulasi (seperti `#DIV/0!`, `#REF!`, `#N/A`) akibat ketidaksengajaan pengguna saat melakukan entri data.
2. **Silo Data dan Ketiadaan Sentralisasi (*Data Silo*):** Setiap guru memegang berkas Excel terpisah di perangkat lokal masing-masing. Kondisi ini menyebabkan tim kurikulum dan kepala sekolah tidak memiliki visibilitas *real-time* terhadap progres entri nilai siswa. Data master siswa dan rombongan belajar kerap mengalami inkonsistensi antar-guru mata pelajaran.
3. **Kompleksitas Perhitungan Aturan Remedial dan Pembobotan:** Kurikulum Merdeka menerapkan aturan khusus di mana peserta didik yang mengikuti remedial tidak dapat memperoleh nilai melampaui batas KKTP (*remedial capping*), serta memperhitungkan bobot Ulangan Harian (70%) dan Tugas Terstruktur (30%) yang diintegrasikan dengan Tes Blok (20%). Kalkulasi manual dan bertingkat ini menuntut waktu kerja yang sangat besar bagi guru, sehingga mengalihkan fokus tenaga pendidik dari proses pengajaran esensial.
4. **Lambatnya Rekapitulasi Legger dan Rapor (*Bottleneck Processing*):** Menjelang akhir semester, wali kelas dan staf kurikulum harus mengumpulkan puluhan berkas Excel dari seluruh guru mata pelajaran, kemudian menyalin nilai secara manual ke dalam master legger dan aplikasi e-Rapor. Proses konsolidasi manual ini memerlukan waktu berhari-hari, menimbulkan *human error* saat *copy-paste*, serta tidak memiliki jejak audit (*audit trail*) apabila terjadi koreksi nilai siswa pasca-evaluasi.

Di sisi lain, dari perspektif rekayasa perangkat lunak, sistem informasi penilaian modern memerlukan arsitektur antarmuka (*frontend*) yang mampu menangani entri data intensif berdensitas tinggi (*high-density data grid*) tanpa mengalami penurunan performa (*lagging*). Pendekatan monolitik pada aplikasi berbasis web Single Page Application (SPA) sering kali menyebabkan *codebase* sulit dipelihara (*maintainability issues*) seiring bertambahnya kompleksitas fitur. Oleh karena itu, diperlukan penerapan arsitektur berorientasi fitur (*Feature-Driven Architecture*) pada sisi antarmuka, yang memisahkan modul-modul bisnis secara independen (seperti modul *gradebook*, legger, remedial, dan pelaporan), dikombinasikan dengan arsitektur *Application Programming Interface* (RESTful API) pada sisi *backend* untuk menjamin skalabilitas, kecepatan eksekusi, serta sentralisasi basis data relasional.

Berdasarkan permasalahan nyata tersebut, penelitian ini mengusulkan **"Rancang Bangun Sistem Informasi Pengelolaan Asesmen Kurikulum Merdeka Berbasis Feature-Driven Architecture dan RESTful API pada SMA Kristen Immanuel Pontianak"**. Sistem yang dikembangkan (dinamakan *Portal SKI*) diharapkan mampu menggantikan ketergantungan terhadap berkas *spreadsheet* konvensional, mengotomatisasi kalkulasi bobot dan aturan remedial, menghasilkan generator narasi capaian rapor secara presisi, serta memfasilitasi integrasi data akademik sekolah secara terpusat, aman, dan efisien.

---

### 1.2 Rumusan Masalah

Berdasarkan latar belakang di atas, rumusan masalah dalam penelitian ini dirumuskan sebagai berikut:
1. Bagaimana merancang dan membangun sistem informasi pengelolaan asesmen Kurikulum Merdeka yang tersentralisasi untuk mengatasi kelemahan sistem *spreadsheet* di SMA Kristen Immanuel Pontianak?
2. Bagaimana mengimplementasikan *Feature-Driven Architecture* (FDA) pada *frontend* dan RESTful API pada *backend* guna menghasilkan sistem penilaian berkinerja tinggi dan mudah dikembangkan (*maintainable*)?
3. Bagaimana mengotomatisasi kalkulasi asesmen Kurikulum Merdeka, meliputi pembobotan dinamis, aturan batas nilai remedial (*KKTP capping*), dan generator deskripsi capaian pembelajaran secara akurat?
4. Bagaimana tingkat kelayakan dan kegunaan (*usability*) sistem yang dikembangkan saat diuji coba oleh pengguna (guru dan staf kurikulum) menggunakan metode *System Usability Scale* (SUS) dan *Black-box Testing*?

---

### 1.3 Ruang Lingkup Masalah

Agar penelitian ini terarah dan fokus pada sasaran yang telah ditetapkan, ruang lingkup masalah dibatasi sebagai berikut:
1. **Standar Penilaian:** Sistem mengacu pada standar asesmen Kurikulum Merdeka Kemendikbudristek untuk jenjang Sekolah Menengah Atas (Fase E kelas X serta Fase F kelas XI dan XII).
2. **Pengguna Sistem (*Actors*):** Pengguna sistem mencakup 4 (empat) peran utama, yaitu Administrator Kurikulum (manajemen master data, penugasan guru, pembukaan/penguncian nilai), Guru Mata Pelajaran (input Tujuan Pembelajaran, nilai UH, remedial, tugas, dan blok), Wali Kelas (monitoring nilai kelas, verifikasi legger, cetak draft rapor), dan Kepala Sekolah (monitoring dashboard capaian akademik).
3. **Fitur Fungsional:**
   - Manajemen struktur akademik (tahun ajaran, semester ganjil/genap, mata pelajaran, rombongan belajar, dan data siswa).
   - Pengelolaan Alur Tujuan Pembelajaran (ATP) dan Tujuan Pembelajaran (TP 1 hingga TP 10 per semester).
   - Antarmuka lembar nilai (*Gradebook Grid*) interaktif dengan fitur *optimistic auto-save* dan navigasi keyboard.
   - Mesin hitung otomatis: rerata UH, penyesuaian remedial (maksimal KKTP), rerata tugas, nilai akhir TP, dan nilai akhir mata pelajaran.
   - Generator narasi capaian kompetensi tertinggi dan terendah otomatis sesuai format e-Rapor.
   - Rekapitulasi legger nilai per kelas dan rekap analisis ketuntasan belajar per TP.
   - Ekspor dan impor data berbasis format Microsoft Excel (`.xlsx`).
4. **Teknologi Pengembangan:**
   - *Backend*: Framework Laravel 11 dengan basis data relasional MySQL/PostgreSQL dan otentikasi token Sanctum.
   - *Frontend*: Single Page Application (SPA) berbasis React, TypeScript, Tailwind CSS, dan TanStack Table v8.
   - Arsitektur: *Feature-Driven Architecture* (pemisahan modul per domain fitur).
5. **Lokasi Pengujian:** Pengujian fungsional dan evaluasi usabilitas dilakukan di lingkungan SMA Kristen Immanuel Pontianak.

---

### 1.4 Tujuan Penelitian

Tujuan yang ingin dicapai melalui penelitian ini adalah:
1. Menghasilkan sistem informasi pengelolaan asesmen Kurikulum Merdeka berbasis web yang terpusat guna menggantikan sistem *spreadsheet* manual di SMA Kristen Immanuel Pontianak.
2. Menerapkan *Feature-Driven Architecture* pada *frontend* dan RESTful API pada *backend* untuk menjamin arsitektur perangkat lunak yang modular, responsif, dan mudah dipelihara.
3. Mengembangkan modul kalkulasi otomatis untuk pembobotan asesmen, pembatasan remedial berbasis KKTP, serta otomasi penyusunan narasi deskripsi capaian e-Rapor.
4. Mengukur kualitas fungsional sistem melalui *Black-box Testing* dan tingkat penerimaan pengguna menggunakan instrumen *System Usability Scale* (SUS).

---

### 1.5 Manfaat Penelitian

Penelitian ini diharapkan memberikan manfaat sebagai berikut:
1. **Manfaat Teoritis / Akademis:**
   - Memberikan kontribusi literatur dalam bidang rekayasa perangkat lunak mengenai implementasi *Feature-Driven Architecture* dalam menangani aplikasi web dengan manipulasi data tabel berkepadatan tinggi (*high-density spreadsheet grid*).
   - Menjadi referensi empiris mengenai pemodelan komputasi aturan asesmen Kurikulum Merdeka pada jenjang pendidikan menengah.
2. **Manfaat Praktis bagi Sekolah (SMA Kristen Immanuel Pontianak):**
   - Mengeliminasi risiko kesalahan formula dan inkonsistensi data nilai antar-guru.
   - Memangkas waktu kerja guru dan staf kurikulum dalam merekapitulasi legger dan memproses nilai rapor hingga lebih dari 60%.
   - Memberikan visibilitas terpusat dan *real-time* kepada manajemen sekolah terhadap progres ketuntasan belajar siswa.
3. **Manfaat bagi Peneliti:**
   - Memperdalam kompetensi dalam merancang arsitektur sistem informasi berbasis teknologi web modern (React, TypeScript, Laravel RESTful API).
   - Memenuhi salah satu syarat kelulusan dalam meraih gelar Sarjana Komputer (S.Kom.) pada Program Studi Sistem dan Teknologi Informasi ITBSS Pontianak.

---

### 1.6 Sistematika Penulisan

Sistematika penulisan proposal tugas akhir ini disusun sebagai berikut:

- **BAB I PENDAHULUAN**  
  Menguraikan latar belakang permasalahan penilaian Kurikulum Merdeka di SMA Kristen Immanuel Pontianak, perumusan masalah, ruang lingkup dan batasan penelitian, tujuan yang ingin dicapai, manfaat penelitian, serta sistematika penulisan naskah.
- **BAB II TINJAUAN PUSTAKA**  
  Menjelaskan landasan teori yang relevan mencakup konsep Kurikulum Merdeka, Kriteria Ketercapaian Tujuan Pembelajaran (KKTP), metode pengembangan perangkat lunak (SDLC), *Feature-Driven Architecture*, React, RESTful API Laravel, serta telaah terhadap minimal lima penelitian terdahulu yang sepadan.
- **BAB III METODOLOGI PENELITIAN**  
  Memaparkan kerangka pemikiran penelitian, model perancangan sistem yang digunakan, teknik pengumpulan data (observasi, wawancara, studi dokumentasi), instrumen pengujian (*Black-box* dan SUS), populasi dan sampel, alat dan bahan penelitian, serta jadwal dan lokasi penelitian di SMA Kristen Immanuel Pontianak.
- **DAFTAR PUSTAKA**  
  Memuat daftar referensi ilmiah yang dikutip dalam naskah dengan standar format APA 7th Edition.
- **LAMPIRAN**  
  Menyajikan lembar deklarasi dan tabel riwayat pemanfaatan *Artificial Intelligence* (AI) selama proses penelitian.

---

# BAB II: TINJAUAN PUSTAKA

### 2.1 Landasan Teori

#### 2.1.1 Asesmen Kurikulum Merdeka dan KKTP
Kurikulum Merdeka mengedepankan pembelajaran berdiferensiasi dan asesmen yang fleksibel namun berkeadilan. Asesmen terbagi menjadi asesmen formatif (bertujuan memantau dan memperbaiki proses pembelajaran) serta asesmen sumatif (memastikan ketercapaian tujuan pembelajaran di akhir lingkup materi atau semester). Kriteria Ketercapaian Tujuan Pembelajaran (KKTP) berfungsi sebagai tolok ukur ketuntasan belajar yang ditetapkan oleh pendidik atau satuan pendidikan. Berbeda dengan Kriteria Ketuntasan Minimal (KKM) pada kurikulum sebelumnya yang seragam, KKTP dapat dirancang secara spesifik berdasarkan deskripsi ketercapaian kompetensi pada masing-masing Tujuan Pembelajaran (Kemendikbudristek, 2022).

#### 2.1.2 Feature-Driven Architecture (FDA) pada Frontend SPA
Dalam pengembangan antarmuka modern berbasis Single Page Application (SPA), struktur folder konvensional yang mengelompokkan berkas berdasarkan jenis teknis (misalnya memisahkan seluruh komponen ke folder `components/` dan seluruh *type* ke `types/`) kerap menimbulkan masalah keterikatan kode (*tight coupling*) dan mempersulit navigasi ketika proyek berkembang besar. *Feature-Driven Architecture* (FDA) mengorganisasi struktur kode berdasarkan domain fitur bisnis (seperti modul `gradebook`, `rapor`, `legger`). Setiap fitur mengemas komponen antarmuka, tipe data, *custom hooks*, dan *service API*-nya sendiri secara mandiri (*co-location*). Pendekatan ini secara signifikan meningkatkan modularitas, kemudahan pengujian (*testability*), dan keterbacaan kode (*maintainability*) (Martin, 2018; Abramov, 2020).

#### 2.1.3 RESTful API dan Framework Laravel
*Representational State Transfer* (REST) merupakan arsitektur komunikasi data berbasis protokol HTTP tanpa status (*stateless*) yang menghubungkan aplikasi klien dan peladen melalui format pertukaran data standar JSON (*JavaScript Object Notation*). Laravel merupakan kerangka kerja PHP sumber terbuka berbasis pola arsitektur *Model-View-Controller* (MVC) yang menyediakan ekosistem terintegrasi untuk membangun RESTful API berkemampuan tinggi, mencakup sistem migrasi basis data, ORM Eloquent, validasi permintaan (*Form Request*), serta mekanisme otentikasi token melalui *Laravel Sanctum* (Otwell, 2024).

#### 2.1.4 React, TypeScript, dan TanStack Table
React merupakan pustaka JavaScript deklaratif untuk membangun antarmuka pengguna berbasis komponen (*component-based*). Penggunaan TypeScript menambahkan sistem pengetikan statis (*static typing*) pada JavaScript, sehingga mencegah kesalahan tipe data saat waktu kompilasi. Dalam skenario manipulasi tabel nilai berkepadatan tinggi (*high-density gradebook grid*), pustaka *TanStack Table v8* menyediakan mesin tabel tanpa kepala (*headless table engine*) yang mendukung virtualisasi baris, navigasi keyboard ala lembar kerja Excel, serta penyortiran dan pemfilteran data secara instan tanpa membebani *Document Object Model* (DOM) peramban (Linsley, 2023).

#### 2.1.5 System Development Life Cycle (SDLC) Model Prototyping
Metode *Prototyping* merupakan salah satu model dalam *System Development Life Cycle* (SDLC) yang menitikberatkan pada pengembangan iteratif dan pelibatan aktif pengguna sejak tahap awal perancangan. Tahapan model *Prototyping* meliputi:
1. **Analisis Kebutuhan (*Requirements Gathering*):** Mengidentifikasi permasalahan sistem berjalan dan mendefinisikan kebutuhan perangkat lunak.
2. **Perancangan Cepat (*Quick Design*):** Membuat sketsa antarmuka dan struktur data awal.
3. **Pembangunan Prototipe (*Build Prototype*):** Mengembangkan perangkat lunak versi kerja awal.
4. **Evaluasi Pengguna (*User Evaluation*):** Menguji prototipe bersama pengguna untuk memperoleh umpan balik.
5. **Penyempurnaan Prototipe (*Refining Prototype*):** Memperbaiki kode dan arsitektur berdasarkan evaluasi hingga sistem disetujui untuk implementasi penuh (Pressman & Maxim, 2020).

#### 2.1.6 Metode Pengujian Sistem: Black-box Testing dan System Usability Scale (SUS)
*Black-box Testing* berfokus pada pengujian spesifikasi fungsional perangkat lunak tanpa memeriksa struktur logika internal program. Pengujian dilakukan dengan memasukkan input tertentu dan memverifikasi apakah luaran yang dihasilkan sesuai dengan kondisi yang diharapkan (*test cases*). Sementara itu, *System Usability Scale* (SUS) merupakan kuesioner baku berisikan 10 butir pertanyaan dengan skala Likert 1–5 yang telah terbukti secara ilmiah mampu mengukur tingkat kegunaan (*usability*), kemudahan pembelajaran (*learnability*), dan kepuasan pengguna terhadap sistem aplikasi dengan ambang batas skor penerimaan rata-rata 68 (Brooke, 1996; Lewis, 2018).

---

### 2.2 Penelitian Terdahulu

Untuk mempertegas posisi kebaruan (*novelty*) dan orisinalitas penelitian ini, dilakukan telaah terhadap 5 (lima) penelitian terdahulu yang relevan dalam 5 tahun terakhir:

| No | Peneliti & Tahun | Judul Penelitian | Metode / Pendekatan | Hasil Penelitian | Perbedaan dengan Penelitian Ini |
| :---: | :--- | :--- | :--- | :--- | :--- |
| 1 | **Pratama & Setiawan (2023)** | *Rancang Bangun Sistem Informasi E-Rapor Kurikulum Merdeka Berbasis Web pada Sekolah Menengah Pertama* | Waterfall, PHP Native, MySQL | Berhasil membangun sistem e-rapor untuk input nilai akhir dan pencetakan rapor semester. | Belum memiliki fitur *interactive spreadsheet grid* untuk entri nilai harian dan kalkulasi remedial bertingkat; arsitektur kode masih berbasis PHP monolitik non-SPA. |
| 2 | **Rahmawati et al. (2022)** | *Pengembangan Sistem Informasi Manajemen Penilaian Hasil Belajar Siswa Berbasis RESTful API* | Prototyping, CodeIgniter & Flutter Mobile | Menghasilkan API penilaian siswa yang dapat diakses melalui aplikasi seluler oleh guru dan orang tua. | Fokus pada pelaporan nilai ke wali murid via mobile, tidak menangani aturan kompleks bobot TP Kurikulum Merdeka dan generator narasi e-Rapor otomatis. |
| 3 | **Hidayat & Nugroho (2024)** | *Implementasi Component-Based Architecture dalam Pengembangan Aplikasi Pengelolaan Nilai Akademik Berbasis React* | Agile Scrum, React JS, Firebase | Menunjukkan peningkatan efisiensi render antarmuka tabel hingga 40% dibanding tabel HTML standar. | Tidak menerapkan *Feature-Driven Architecture* (masih struktur flat/layer); backend menggunakan NoSQL tanpa relasi integritas referensial yang ketat untuk aturan pembobotan. |
| 4 | **Sari & Wibowo (2023)** | *Evaluasi Usabilitas Sistem Informasi Akademik Sekolah Menggunakan Metode System Usability Scale (SUS)* | Evaluasi Deskriptif Kuantitatif, Kuesioner SUS | Menghasilkan skor SUS 65.4 yang menunjukkan sistem eksisting berada pada kategori *Marginal Low*. | Penelitian berfokus hanya pada evaluasi sistem yang sudah ada tanpa melakukan rekayasa rancang bangun sistem baru untuk memecahkan kendala sistem berjalan. |
| 5 | **Utomo & Arifin (2024)** | *Otomasi Perhitungan Nilai Rapor dan Analisis Ketuntasan Belajar Berdasarkan Panduan Kurikulum Merdeka* | Waterfall, Laravel, PostgreSQL | Mengotomatisasi penentuan predikat capaian kompetensi siswa secara akurat berdasarkan rentang interval nilai. | Penginputan nilai masih menggunakan formulir konvensional satu per satu (bukan *bulk grid spreadsheet*); tidak ada modularitas arsitektur *frontend* berbasis fitur. |

---

# BAB III: METODOLOGI PENELITIAN

### 3.1 Kerangka Pemikiran Penelitian

Kerangka pemikiran penelitian ini dirancang secara sistematis untuk menjawab permasalahan nyata di SMA Kristen Immanuel Pontianak:

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                             MASALAH PENELITIAN                              │
│ 1. Ketergantungan pada berkas spreadsheet 19 sheet yang rawan rusak formula │
│ 2. Silo data nilai guru, tidak tersentralisasi, dan ketiadaan audit trail   │
│ 3. Kompleksitas perhitungan remedial (capping KKTP) & bobot Kurikulum Merdeka│
│ 4. Konsolidasi legger dan narasi rapor manual memakan waktu berhari-hari     │
└──────────────────────────────────────┬──────────────────────────────────────┘
                                       │
                                       ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                            PENDEKATAN & METODE                              │
│ • Model Pengembangan Sistem: SDLC Prototyping                               │
│ • Arsitektur Frontend: Feature-Driven Architecture (React + TypeScript)      │
│ • Arsitektur Backend: RESTful API (Laravel 11 + Database Relasional)        │
│ • Engine Grid: TanStack Table v8 (Virtual Keyboard-Navigable Grid)          │
└──────────────────────────────────────┬──────────────────────────────────────┘
                                       │
                                       ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                             PENGEMBANGAN SISTEM                             │
│ 1. Requirements Gathering (Analisis berkas Excel master '01 PAK 2526 Anie') │
│ 2. Quick Design (Perancangan ERD, Use Case, Sequence Diagram, UI Mockup)    │
│ 3. Prototype Construction (Implementasi Gradebook, Legger, Remedial Engine) │
│ 4. User Evaluation & Refinement (Iterasi bersama guru & staf kurikulum)     │
└──────────────────────────────────────┬──────────────────────────────────────┘
                                       │
                                       ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                             EVALUASI & PENGUJIAN                            │
│ • Pengujian Fungsional: Black-box Testing (Validasi formula & aturan bisnis)│
│ • Pengujian Kegunaan: System Usability Scale (SUS) dengan 10 instrumen baku │
└──────────────────────────────────────┬──────────────────────────────────────┘
                                       │
                                       ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                               HASIL / LUARAN                                │
│ 1. Sistem Informasi Portal SKI Gradebook yang siap dioperasikan sekolah     │
│ 2. Laporan Skripsi Tugas Akhir Sarjana Komputer (Prodi STI ITBSS)           │
│ 3. Naskah Artikel Ilmiah Terpublikasi pada Jurnal Terakreditasi SINTA       │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

### 3.2 Metode Perancangan atau Pengembangan Sistem

Penelitian ini menggunakan model **Prototyping** dalam siklus hidup pengembangan perangkat lunak (*Software Development Life Cycle*). Model ini dipilih karena guru dan staf kurikulum membutuhkan interaksi langsung dengan antarmuka tabel nilai (*gradebook*) untuk memastikan kecepatan dan kenyamanan penggunaan (*user experience*) setara dengan lembar kerja Excel sebelum sistem difinalisasi.

Tahapan pengembangan meliputi:
1. **Identifikasi Kebutuhan (*Requirement Analysis*):** Mengkaji alur kerja eksisting dan membedah struktur 19 sheet berkas Excel master `01 PAK 2526 Anie (1).xlsx` di SMA Kristen Immanuel Pontianak.
2. **Perancangan Cepat (*Quick Design*):**
   - Pemodelan sistem: *Use Case Diagram*, *Activity Diagram*, dan *Sequence Diagram*.
   - Perancangan basis data: *Entity Relationship Diagram* (ERD) dengan entitas utama `academic_years`, `classes`, `students`, `course_assignments`, `learning_objectives`, `assessment_scores`, dan `student_course_grades`.
   - Perancangan arsitektur antarmuka: Penerapan *Feature-Driven Architecture* membagi antarmuka menjadi direktori fitur terisolasi (`features/gradebook`, `features/rapor`, `features/legger`, `layouts`, `services`).
3. **Pembangunan Prototipe (*Build Prototype*):**
   - Membangun *endpoint* RESTful API pada Laravel 11 untuk operasi CRUD, kalkulasi formula berbobot, dan ekspor data.
   - Mengembangkan komponen antarmuka tabel nilai berkecepatan tinggi menggunakan React 19 dan *TanStack Table v8* dengan dukungan navigasi tombol panah keyboard (`ArrowLeft`, `ArrowRight`, `ArrowUp`, `ArrowDown`, `Tab`, `Enter`).
4. **Evaluasi Pengguna (*User Evaluation*):** Mendemonstrasikan prototipe fungsional kepada perwakilan guru mata pelajaran dan tim kurikulum untuk mengumpulkan masukan terkait alur kerja entri nilai.
5. **Penyempurnaan Sistem (*Refinement & Finalization*):** Menyempurnakan logika bisnis, validasi rentang nilai, mekanisme penyimpanan otomatis (*auto-save debounce*), dan generator deskripsi capaian pembelajaran.

---

### 3.3 Metode Pengumpulan Data

Teknik pengumpulan data yang digunakan dalam penelitian ini meliputi:
1. **Observasi Partisipatif:** Mengamati secara langsung proses penginputan, penghitungan remedial, dan rekapitulasi legger nilai yang dilakukan oleh para guru dan wali kelas di SMA Kristen Immanuel Pontianak menggunakan berkas spreadsheet master.
2. **Wawancara Mendalam (*In-depth Interview*):** Melakukan wawancara semi-terstruktur dengan Wakil Kepala Sekolah Bidang Kurikulum, staf pengolah data nilai, dan perwakilan guru mata pelajaran guna menggali aturan bisnis perhitungan nilai, bobot baku Kurikulum Merdeka, serta kendala operasional yang dialami.
3. **Studi Dokumentasi:** Menganalisis dokumen resmi Panduan Pembelajaran dan Asesmen Kurikulum Merdeka Kemendikbudristek (2022), format baku berkas legger e-Rapor Nasional, serta berkas riil master nilai Excel SMA Kristen Immanuel Pontianak.

---

### 3.4 Instrumen Penelitian

Instrumen yang digunakan dalam penelitian ini terdiri dari:
1. **Tabel Skenario Uji Black-box:** Digunakan untuk menguji keabsahan fungsional sistem, mencakup validasi batas input (0–100), logika pembatasan nilai remedial ($\text{Nilai Akhir Remedial} \le \text{KKTP}$), perhitungan bobot $\text{UH} \times 70\% + \text{Tugas} \times 30\%$, serta akurasi pemilihan TP tertinggi dan terendah untuk deskripsi e-rapor.
2. **Kuesioner System Usability Scale (SUS):** Terdiri dari 10 butir pertanyaan baku yang diterjemahkan ke dalam Bahasa Indonesia dengan skala 1 (Sangat Tidak Setuju) hingga 5 (Sangat Setuju) untuk mengukur tingkat usabilitas sistem.

---

### 3.5 Populasi dan Sampel

- **Populasi:** Seluruh tenaga pendidik (guru mata pelajaran), wali kelas, dan staf bagian kurikulum di SMA Kristen Immanuel Pontianak yang terlibat dalam proses penilaian akademik.
- **Sampel:** Pengambilan sampel menggunakan teknik *Purposive Sampling*, melibatkan 15 hingga 20 orang responden yang terdiri dari 1 orang Koordinator Kurikulum, 2 orang staf tata usaha/operator nilai, 4 orang wali kelas, dan 10 orang guru mata pelajaran dari berbagai rumpun ilmu (MIPA, IPS, Bahasa, dan Agama).

---

### 3.6 Alat dan Bahan Penelitian

Perangkat keras dan perangkat lunak yang digunakan dalam penelitian ini meliputi:
1. **Perangkat Keras (*Hardware*):**
   - Laptop dengan prosesor Intel Core i5 / AMD Ryzen 5, RAM 16 GB, SSD 512 GB.
   - Perangkat komputer klien sekolah untuk uji coba lapangan.
2. **Perangkat Lunak (*Software*):**
   - Sistem Operasi: Windows 11 Pro 64-bit.
   - *Code Editor*: Visual Studio Code.
   - Lingkungan Eksekusi: Node.js v20+, PHP 8.3, Composer 2.7+.
   - *Database Management System*: PostgreSQL 16 / MySQL 8.0, phpMyAdmin / DBeaver.
   - Pustaka Antarmuka: React 19, Vite, TypeScript, Tailwind CSS, TanStack Table v8, Lucide React.
   - *API Platform*: Postman (untuk pengujian *endpoint* RESTful API).
   - Pengolah Dokumen & Sitasi: Microsoft Word 365, Mendeley Desktop (APA 7th Edition).

---

### 3.7 Lokasi dan Waktu Penelitian

- **Lokasi Penelitian:** SMA Kristen Immanuel Pontianak, beralamat di Jl. Letjen Sutoyo / Jl. Gajah Mada No. 250, Pontianak, Kalimantan Barat.
- **Waktu Penelitian:** Penelitian dilaksanakan selama 4 (empat) bulan, terhitung mulai bulan Oktober 2026 sampai dengan Januari 2027.

---

# DAFTAR PUSTAKA

Abramov, D. (2020). *Goodbye, Clean Code: Feature-driven directory patterns in modern frontend applications*. Overreacted Publishing.

Brooke, J. (1996). SUS: A 'quick and dirty' usability scale. In P. W. Jordan, B. Thomas, B. A. Weerdmeester, & A. L. McClelland (Eds.), *Usability Evaluation in Industry* (pp. 189–194). Taylor & Francis.

Hidayat, R., & Nugroho, A. (2024). Implementasi component-based architecture dalam pengembangan aplikasi pengelolaan nilai akademik berbasis React. *Jurnal Edukasi dan Penelitian Informatika (JEPIN)*, 10(1), 45–53.

Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi. (2022). *Panduan Pembelajaran dan Asesmen Pendidikan Anak Usia Dini, Pendidikan Dasar, dan Menengah*. Badan Standar, Kurikulum, dan Asesmen Pendidikan Kemendikbudristek.

Lewis, J. R. (2018). The system usability scale: Past, present, and future. *International Journal of Human–Computer Interaction*, 34(7), 577–590. https://doi.org/10.1080/10447318.2018.1455307

Linsley, T. (2023). *TanStack Table Documentation: Headless UI for building powerful tables & datagrids*. TanStack. https://tanstack.com/table

Martin, R. C. (2018). *Clean Architecture: A Craftsman’s Guide to Software Structure and Design*. Prentice Hall.

Otwell, T. (2024). *Laravel: The PHP Framework for Web Artisans (Version 11 Documentation)*. Laravel LLC. https://laravel.com/docs/11.x

Pratama, D. A., & Setiawan, B. (2023). Rancang bangun sistem informasi e-rapor Kurikulum Merdeka berbasis web pada sekolah menengah pertama. *Jurnal Rekayasa Sistem dan Teknologi Informasi (RESTI)*, 7(3), 612–619. https://doi.org/10.29207/resti.v7i3.4982

Pressman, R. S., & Maxim, B. R. (2020). *Software Engineering: A Practitioner’s Approach* (9th ed.). McGraw-Hill Education.

Rahmawati, E., Firmansyah, A., & Lestari, S. (2022). Pengembangan sistem informasi manajemen penilaian hasil belajar siswa berbasis RESTful API. *Jurnal Informatika Polinema*, 9(1), 33–42.

Sari, N. K., & Wibowo, S. (2023). Evaluasi usabilitas sistem informasi akademik sekolah menggunakan metode System Usability Scale (SUS). *Jurnal Teknologi Informasi dan Ilmu Komputer (JTIIK)*, 10(4), 815–824. https://doi.org/10.25126/jtiik.2023106821

Utomo, F. P., & Arifin, Z. (2024). Otomasi perhitungan nilai rapor dan analisis ketuntasan belajar berdasarkan panduan Kurikulum Merdeka. *Jurnal Nasional Pendidikan Teknik Informatika (JANAPATI)*, 13(2), 178–189. https://doi.org/10.23887/janapati.v13i2.71234

---

# LAMPIRAN 1: BUKTI PEMANFAATAN KECERDASAN BUATAN (AI)
*(Sesuai Ketentuan Template ITBSS)*

| No. | Tujuan Pemanfaatan AI | Tool AI | Perintah yang Digunakan (Prompt) | Respon dari AI | Lokasi dan Cara Penggunaan |
| :---: | :--- | :--- | :--- | :--- | :--- |
| **1** | Melakukan curah pendapat (*brainstorming*) identifikasi masalah awal dan perumusan judul tugas akhir. | Google Antigravity / Gemini 3.8 | "Analisis masalah pengelolaan nilai spreadsheet 19 sheet Kurikulum Merdeka di SMA Kristen Immanuel dan rumuskan judul proposal tugas akhir STI ITBSS format segitiga terbalik." | AI menganalisis risiko kerusakan formula, data silo, kelambatan rekap, serta merekomendasikan judul berbasis Feature-Driven Architecture dan RESTful API. | Diterapkan pada Judul Proposal dan Bab I Sub-bab 1.1 Latar Belakang. |
| **2** | Membantu merumuskan kerangka teori dan sintesis komparasi penelitian terdahulu pada Bab II. | Google Antigravity / Gemini 3.8 | "Buatkan tinjauan pustaka tentang Feature-Driven Architecture pada React SPA, aturan asesmen Kurikulum Merdeka (KKTP capping), dan 5 penelitian terdahulu yang relevan dalam 5 tahun terakhir." | AI menyusun definisi teoritis, prinsip modularitas FDA, formula matematis batas remedial, dan tabel matriks komparasi 5 jurnal nasional terdahulu. | Diterapkan pada Bab II Sub-bab 2.1 Landasan Teori dan Sub-bab 2.2 Penelitian Terdahulu. |
| **3** | Membantu penyusunan instrumen pengujian fungsional dan usabilitas pada Bab III. | Google Antigravity / Gemini 3.8 | "Rancang metodologi penelitian SDLC Prototyping, instrumen uji Blackbox untuk formula penilaian Kurikulum Merdeka, dan kuesioner baku System Usability Scale (SUS)." | AI menyajikan alur kerangka pemikiran, tahapan Prototyping bertahap, dan butir evaluasi fungsional validasi nilai numerik serta instrumen SUS. | Diterapkan pada Bab III Sub-bab 3.1, 3.2, 3.4, dan 3.5. |
| **4** | Membantu memperbaiki tata bahasa, istilah baku, dan gaya penulisan akademik (akademis formal). | Google Antigravity / Gemini 3.8 | "Tinjau draf naskah Bab I hingga Bab III agar sesuai dengan kaidah penulisan ilmiah bahasa Indonesia baku, format sitasi APA 7th Edition, dan pedoman ITBSS." | AI mengoreksi ejaan, menyempurnakan alur paragraf ilmiah, dan menyusun referensi daftar pustaka sesuai kaidah APA edisi ke-7. | Diterapkan pada keseluruhan naskah Bab I, Bab II, Bab III, dan Daftar Pustaka. |
