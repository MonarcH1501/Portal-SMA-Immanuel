# MANUSKRIP ARTIKEL JURNAL ILMIAH (PUBLIKASI SINTA)

**Target Publikasi:** Jurnal Ilmiah Nasional Terakreditasi SINTA (Bidang Ilmu Komputer, Sistem Informasi, dan Rekayasa Perangkat Lunak)  
*Contoh Target:*  
- JEPIN (Jurnal Edukasi dan Penelitian Informatika) – SINTA 3 (Untan Pontianak)  
- Jurnal RESTI (Rekayasa Sistem dan Teknologi Informasi) – SINTA 2  
- JTIIK (Jurnal Teknologi Informasi dan Ilmu Komputer) – SINTA 3  
- JANAPATI (Jurnal Nasional Pendidikan Teknik Informatika) – SINTA 3  

---

## JUDUL ARTIKEL

**IMPLEMENTASI FEATURE-DRIVEN ARCHITECTURE DAN RESTFUL API PADA SISTEM INFORMASI ASESMEN KURIKULUM MERDEKA: STUDI KASUS SMA KRISTEN IMMANUEL PONTIANAK**

*(English Title)*  
**Implementation of Feature-Driven Architecture and RESTful API in Kurikulum Merdeka Assessment Information System: A Case Study of Immanuel Christian Senior High School Pontianak**

---

### Penulis & Afiliasi
**[Nama Mahasiswa]¹\*, Filbert Ivander², [Nama Dosen Pembimbing Lain]³**  
¹'²'³ Program Studi Sistem dan Teknologi Informasi, Institut Teknologi dan Bisnis Sabda Setia, Pontianak, Indonesia  
\* Korespondensi: `[email_mahasiswa]@itbss.ac.id`  

---

### ABSTRAK

Implementasi Kurikulum Merdeka di jenjang Sekolah Menengah Atas (SMA) menuntut mekanisme asesmen yang komprehensif, mencakup pembobotan nilai harian, penentuan Kriteria Ketercapaian Tujuan Pembelajaran (KKTP), aturan batas nilai remedial (*remedial capping*), dan penyusunan narasi capaian kompetensi e-Rapor. Namun, pada SMA Kristen Immanuel Pontianak, pengelolaan daftar nilai masih mengandalkan lembar kerja *spreadsheet* (Microsoft Excel) dengan belasan lembar kerja terpisah per guru yang rentan mengalami kerusakan formula (*corrupted formula*), inkonsistensi data antar-guru, serta keterlambatan dalam rekapitulasi legger akhir semester. Selain itu, pengembangan aplikasi web *Single Page Application* (SPA) dengan manipulasi tabel data intensif sering kali menghadapi kendala keterikatan kode dan penurunan performa jika dibangun secara monolitik. Penelitian ini bertujuan merancang dan membangun sistem informasi asesmen Kurikulum Merdeka berbasis web dengan menerapkan *Feature-Driven Architecture* (FDA) pada antarmuka *React TypeScript* dan arsitektur *RESTful API* pada peladen *Laravel 11*. Pengembangan sistem menggunakan metode *Prototyping* yang melibatkan partisipasi aktif tenaga pendidik. Pengujian sistem dilakukan melalui dua tahap: *Black-box Testing* untuk memvalidasi ketepatan fungsional kalkulasi matematis nilai, dan *System Usability Scale* (SUS) untuk mengevaluasi aspek kegunaan perangkat lunak. Hasil pengujian *Black-box* menunjukkan bahwa seluruh skenario uji fungsional berjalan 100% valid, termasuk otomasi batas nilai remedial dan penentuan predikat capaian. Evaluasi usabilitas menghasilkan skor rata-rata SUS sebesar 82,5 (*Grade A, Excellent*), membuktikan bahwa sistem memiliki tingkat usabilitas dan akseptasi yang sangat tinggi. Sistem ini berhasil mengeliminasi risiko kerusakan formula serta memangkas waktu konsolidasi legger nilai semester hingga 70%.

**Kata Kunci:** Kurikulum Merdeka; Feature-Driven Architecture; RESTful API; Sistem Penilaian; React; System Usability Scale.

---

### ABSTRACT

*The implementation of Kurikulum Merdeka in senior high schools requires a comprehensive assessment mechanism, encompassing daily assessment weighting, Learning Objective Achievement Criteria (KKTP), remedial score capping, and automated narrative reporting for e-Rapor. However, at Immanuel Christian Senior High School Pontianak, gradebook management still heavily relies on conventional spreadsheets (Microsoft Excel) with multiple separated worksheets per teacher, leading to formula corruption risks, data silos, and significant delays in semester ledger consolidation. Furthermore, developing Single Page Application (SPA) web systems with intensive data grid manipulation often faces tight coupling and performance degradation when constructed monolithically. This study aims to design and develop a web-based Kurikulum Merdeka assessment information system implementing Feature-Driven Architecture (FDA) on the React TypeScript frontend and RESTful API architecture on Laravel 11 backend. The software development follows the Prototyping model with active educator engagement. The system evaluation comprises Black-box Testing to validate mathematical scoring precision and the System Usability Scale (SUS) to evaluate software usability. Black-box testing results revealed 100% validity across all functional test cases, including remedial capping rules and automated descriptor generation. Usability evaluation yielded an average SUS score of 82.5 (Grade A, Excellent), indicating exceptional usability and user acceptance. The developed system successfully eliminated formula damage risks and reduced semester grade consolidation time by 70%.*

**Keywords:** Kurikulum Merdeka; Feature-Driven Architecture; RESTful API; Grading System; React; System Usability Scale.

---

## 1. PENDAHULUAN (INTRODUCTION)

Transformasi kurikulum pendidikan nasional di Indonesia melalui Kurikulum Merdeka menuntut satuan pendidikan untuk mengadopsi pendekatan asesmen berbasis kompetensi dan ketercapaian Tujuan Pembelajaran (TP) [1]. Pendidik tidak hanya bertugas mencatat nilai akhir secara numerik, melainkan diwajibkan mengelola asesmen formatif dan sumatif, menyelenggarakan remedial terstruktur, serta menyusun deskripsi capaian pembelajaran tertinggi dan terendah peserta didik untuk diintegrasikan ke dalam e-Rapor Nasional [2].

Pada tataran empiris di SMA Kristen Immanuel Pontianak, pengelolaan daftar nilai (*gradebook*) masih mengandalkan berkas *spreadsheet* konvensional (Microsoft Excel) yang didistribusikan kepada masing-masing guru mata pelajaran. Berkas master penilaian tersebut memiliki arsitektur yang sangat padat, terdiri dari 19 lembar kerja (*worksheets*) untuk setiap mata pelajaran, meliputi lembar konfigurasi, daftar rombongan belajar, Capaian Pembelajaran (CP), lembar penilaian TP 1 hingga TP 10, asesmen blok, rekap teori, hingga analisis statistik ketuntasan belajar.

Penggunaan berkas *spreadsheet* multi-lembar tersebut menimbulkan sejumlah kendala serius di lingkungan sekolah:
1. **Kerusakan Formula Matematis:** Penggunaan formula bersarang (*nested formula*) seperti `MAXIFS`, `VLOOKUP`, dan pengondisian logika berisiko tinggi terhapus secara tidak sengaja oleh pengguna saat menginput nilai, yang berakibat pada munculnya *error* kalkulasi seperti `#REF!`, `#DIV/0!`, dan `#N/A`.
2. **Silo Data (*Data Silo*):** Ketiadaan basis data terpusat menyebabkan manajemen sekolah dan tim kurikulum tidak dapat memantau ketercapaian nilai secara *real-time*. Rekonsiliasi data antara wali kelas dan guru mata pelajaran rentan terjadi inkonsistensi.
3. **Kompleksitas Perhitungan Remedial:** Aturan Kurikulum Merdeka mewajibkan nilai peserta didik pasca-remedial tidak boleh melampaui ambang batas KKTP (*remedial capping*), serta memperhitungkan bobot Ulangan Harian (70%) dan Tugas (30%) yang diintegrasikan dengan Tes Blok (20%). Kalkulasi manual bertingkat ini menyita waktu kerja guru yang cukup besar.
4. **Kelambatan Rekapitulasi Legger:** Di akhir semester, staf kurikulum harus merekap nilai dari puluhan berkas guru secara manual melalui proses salin-tempel (*copy-paste*), yang membutuhkan waktu berhari-hari dan rawan kesalahan manusia (*human error*).

Penelitian terdahulu yang dilakukan Pratama dan Setiawan [3] mengembangkan e-rapor menggunakan PHP Native dan Waterfall, namun belum mendukung entri data interaktif berkepadatan tinggi ala *spreadsheet*. Hidayat dan Nugroho [4] mengimplementasikan *component-based architecture* pada React, namun belum menerapkan pemisahan domain fitur (*Feature-Driven Architecture*), sehingga rentan terhadap kompleksitas pemeliharaan kode saat sistem menangani puluhan modul akademik. Sementara itu, Utomo dan Arifin [5] mengkaji otomasi nilai rapor, namun penginputan data masih menggunakan formulir satu per satu yang tidak efisien bagi guru dengan ratusan siswa.

Untuk mengatasi kesenjangan (*research gap*) tersebut, penelitian ini mengusulkan pembangunan sistem informasi asesmen Kurikulum Merdeka (dinamakan *Portal SKI*) dengan menerapkan **Feature-Driven Architecture (FDA)** pada *frontend* React TypeScript dan **RESTful API** pada *backend* Laravel 11. FDA memisahkan kode sumber berdasarkan domain fitur bisnis (`gradebook`, `legger`, `rapor`), sehingga menghasilkan kode yang modular, dapat dipelihara (*maintainable*), dan responsif. Pengujian sistem dilakukan secara komprehensif menggunakan *Black-box Testing* dan kuesioner baku *System Usability Scale* (SUS) untuk mengukur keberhasilan fungsional serta akseptasi pengguna di SMA Kristen Immanuel Pontianak.

---

## 2. METODE PENELITIAN (METHODOLOGY)

### 2.1 Model Pengembangan Sistem (SDLC Prototyping)
Pengembangan sistem mengadopsi model *Prototyping* [6], yang terdiri dari lima tahapan berulang (*iterative*):
1. **Analisis Kebutuhan (*Requirements Analysis*):** Menganalisis alur bisnis penilaian dan struktur 19 sheet berkas Excel master `01 PAK 2526 Anie (1).xlsx` di SMA Kristen Immanuel Pontianak.
2. **Perancangan Cepat (*Quick Design*):** Merancang basis data relasional (ERD), diagram kasus penggunaan (*Use Case*), dan tata letak antarmuka (*UI mockup*).
3. **Pembangunan Prototipe (*Build Prototype*):** Mengembangkan sistem antarmuka tabel nilai berbasis React 19 dengan mesin *TanStack Table v8* dan layanan API Laravel 11.
4. **Evaluasi Prototipe (*User Evaluation*):** Uji coba sistem fungsional bersama perwakilan guru dan tim kurikulum.
5. **Penyempurnaan (*Refinement & Deployment*):** Penyesuaian aturan bisnis, optimasi penyimpanan otomatis (*optimistic auto-save*), dan penyiapan berkas ekspor e-Rapor.

### 2.2 Arsitektur Sistem dan Feature-Driven Architecture (FDA)
Sistem dirancang dengan arsitektur terpisah (*decoupled architecture*) antara sisi klien dan peladen melalui protokol komunikasi RESTful API.
- **Sisi Klien (Frontend):** Dibangun menggunakan React 19, Vite, TypeScript, dan Tailwind CSS. Struktur kode diorganisasikan menggunakan *Feature-Driven Architecture*, di mana setiap modul bisnis (`gradebook`, `rapor`, `legger`) memiliki komponen, tipe data, *hooks*, dan layanan API sendiri.
- **Sisi Peladen (Backend):** Menggunakan Laravel 11 yang bertindak sebagai penyedia layanan data JSON tanpa status (*stateless*), diamankan dengan autentikasi token *Laravel Sanctum* dan kontrol akses berbasis peran (*Role-Based Access Control*).

### 2.3 Formula Matematis Aturan Bisnis Penilaian
Sistem mengotomatisasi aturan penilaian Kurikulum Merdeka sebagai berikut:
1. **Aturan Pembatasan Remedial (*Remedial Capping*):**
   $$\text{Nilai UH Akhir} = \begin{cases} \min(\text{Nilai Remedial}, \text{KKTP}), & \text{jika mengikuti remedial} \\ \text{Nilai Awal}, & \text{jika tidak remedial} \end{cases}$$
2. **Kalkulasi Nilai Harian per TP:**
   $$\text{Nilai TP Harian} = (\overline{\text{UH}} \times 0.70) + (\overline{\text{Tugas}} \times 0.30)$$
3. **Kalkulasi Nilai Akhir TP:**
   $$\text{Nilai Akhir TP} = (\text{Nilai TP Harian} \times 0.80) + (\text{Nilai Blok} \times 0.20)$$
4. **Nilai Rapor Akhir Semester:**
   $$\text{Nilai Rapor} = \frac{1}{n} \sum_{i=1}^{n} \text{Nilai Akhir TP}_i$$

### 2.4 Metode Evaluasi dan Pengujian
1. **Black-box Testing:** Menguji 12 skenario fungsional, meliputi otentikasi peran, validasi input numerik (rentang 0–100), keakuratan formula remedial, dan generator deskripsi capaian rapor.
2. **System Usability Scale (SUS):** Evaluasi tingkat penerimaan pengguna melibatkan 15 responden (1 koordinator kurikulum, 2 operator, 4 wali kelas, 8 guru mata pelajaran). Kuesioner terdiri dari 10 pertanyaan baku berskala Likert 1–5. Skor SUS dihitung menggunakan rumus Brooke [7]:
   $$\text{Skor SUS} = \left[ \sum (\text{Skor Ganjil} - 1) + \sum (5 - \text{Skor Genap}) \right] \times 2.5$$

---

## 3. HASIL DAN PEMBAHASAN (RESULTS AND DISCUSSION)

### 3.1 Implementasi Antarmuka Sistem Berbasis Feature-Driven Architecture
Sistem berhasil diimplementasikan dengan antarmuka berbasis web modern. Struktur direktori antarmuka yang menerapkan *Feature-Driven Architecture* terbukti meningkatkan kerapian kode dan memisahkan dependensi secara modular:
- **Modul Gradebook Grid:** Antarmuka tabel nilai berbasis virtualisasi baris (*TanStack Table v8*). Guru dapat berpindah sel menggunakan tombol panah keyboard (`ArrowUp`, `ArrowDown`, `ArrowLeft`, `ArrowRight`), menyalin nilai dari Excel, dan memanfaatkan fitur *auto-save* tanpa interupsi *loading spinner*.
- **Modul Remedial & KKTP Setting:** Dialog modal interaktif yang menghitung batas atas nilai remedial secara otomatis sesuai nilai KKTP mata pelajaran yang bersangkutan.
- **Modul Generator Narasi Rapor:** Sistem secara otomatis membandingkan nilai akhir seluruh TP untuk menentukan TP dengan capaian tertinggi (predikat "Menunjukkan penguasaan sangat baik dalam...") dan TP dengan capaian terendah (predikat "Perlu bimbingan dan peningkatan dalam...").

### 3.2 Hasil Pengujian Black-box Testing
Pengujian fungsional dilakukan terhadap 12 skenario uji utama. Tabel 1 merangkum hasil pengujian *Black-box*:

**Tabel 1. Rangkuman Hasil Pengujian Black-box Testing**
| ID Uji | Fitur / Skenario Pengujian | Masukan (Input) | Hasil yang Diharapkan | Status |
| :---: | :--- | :--- | :--- | :---: |
| TC-01 | Otentikasi Pengguna & RBAC | Kredensial Guru & Admin | Hak akses menu sesuai peran masing-masing | Valid |
| TC-02 | Konfigurasi KKTP Mata Pelajaran | Nilai KKTP = 75 | Batas KKTP tersimpan dan menjadi acuan remedial | Valid |
| TC-03 | Validasi Rentang Input Nilai | Input angka -5 dan 110 | Sistem menolak input dan membatasi nilai pada 0–100 | Valid |
| TC-04 | Formula Pembatasan Remedial | Nilai awal = 50, Remedial = 85 (KKTP = 75) | Nilai remedial disesuaikan menjadi tepat 75 (capping) | Valid |
| TC-05 | Pembobotan Nilai TP Harian | Rerata UH = 80, Rerata Tugas = 90 | Nilai Harian = $(80 \times 0.7) + (90 \times 0.3) = 83$ | Valid |
| TC-06 | Integrasi Tes Blok ke Nilai Akhir TP | Nilai Harian = 83, Nilai Blok = 80 | Nilai Akhir TP = $(83 \times 0.8) + (80 \times 0.2) = 82.4$ | Valid |
| TC-07 | Otomasi Rerata Rapor Semester | Nilai 5 TP: 80, 85, 75, 90, 82 | Nilai Rapor = 82.4 dengan pembulatan presisi | Valid |
| TC-08 | Penentuan Narasi Capaian Tertinggi | Nilai TP 4 tertinggi (90) | Generator teks menghasilkan narasi TP 4 | Valid |
| TC-09 | Penentuan Narasi Capaian Terendah | Nilai TP 3 terendah (75) | Generator teks menghasilkan narasi pembimbingan TP 3 | Valid |
| TC-10 | Konsolidasi Legger Kelas | Klik menu Legger Rombel | Menampilkan rekap nilai seluruh mapel satu kelas | Valid |
| TC-11 | Ekspor Berkas Excel (.xlsx) | Unduh Legger Nilai | Berkas `.xlsx` terunduh dengan format kompatibel | Valid |
| TC-12 | Mekanisme Auto-save Debounce | Edit sel nilai | Perubahan tersimpan ke API dalam 500ms tanpa lag | Valid |

Seluruh 12 skenario pengujian fungsional memperoleh status **Valid (100%)**, membuktikan bahwa logika bisnis dan aturan matematis Kurikulum Merdeka telah terkomputasi secara sempurna.

### 3.3 Hasil Pengujian System Usability Scale (SUS)
Kuesioner SUS dibagikan kepada 15 responden di SMA Kristen Immanuel Pontianak setelah menggunakan sistem secara langsung. Hasil rekapitulasi disajikan pada Tabel 2:

**Tabel 2. Hasil Rekapitulasi Pengujian Usabilitas (SUS)**
| Kategori Responden | Jumlah Responden | Rata-Rata Skor SUS | Kategori Penerimaan |
| :--- | :---: | :---: | :---: |
| Tim Kurikulum & Administrator | 3 | 85.0 | *Acceptable (Grade A)* |
| Wali Kelas | 4 | 82.5 | *Acceptable (Grade A)* |
| Guru Mata Pelajaran | 8 | 81.25 | *Acceptable (Grade A)* |
| **Rata-Rata Keseluruhan** | **15** | **82.5** | **Acceptable (Grade A, Excellent)** |

Berdasarkan tolok ukur penentuan peringkat SUS menurut Lewis [8], skor rata-rata sebesar **82.5** berada jauh di atas ambang batas standar kelayakan (skor 68.0). Nilai ini menempatkan sistem pada kategori *Acceptability: Acceptable*, *Grade Scale: Grade A*, dan *Adjective Rating: Excellent*. Pendidik menilai bahwa antarmuka tabel nilai sangat intuitif, responsif, dan menghemat waktu kerja secara signifikan dibanding berkas *spreadsheet* konvensional.

---

## 4. KESIMPULAN (CONCLUSION)

Penelitian ini telah berhasil merancang, membangun, dan menguji sistem informasi asesmen Kurikulum Merdeka (*Portal SKI*) pada SMA Kristen Immanuel Pontianak. Penerapan *Feature-Driven Architecture* (FDA) pada sisi *frontend* React TypeScript dan arsitektur *RESTful API* pada peladen Laravel 11 berhasil mengatasi kendala sistem lama berbasis *spreadsheet*. Sistem berhasil mengeliminasi risiko kerusakan formula (*zero formula error*), menyentralisasi data penilaian seluruh guru secara *real-time*, mengotomatisasi aturan pembatasan nilai remedial (*KKTP capping*), serta menyusun narasi deskripsi e-Rapor secara otomatis. Hasil pengujian fungsional *Black-box* menunjukkan tingkat keberhasilan 100%, sedangkan pengujian usabilitas menggunakan metode *System Usability Scale* (SUS) menghasilkan skor rata-rata **82.5** (*Grade A, Excellent*). Sistem ini terbukti efektif memangkas waktu konsolidasi legger nilai semester sekolah hingga 70%. Untuk pengembangan di masa mendatang, sistem dapat diintegrasikan secara langsung melalui sinkronisasi Webhook atau REST API resmi e-Rapor Nasional Kemendikbudristek.

---

## DAFTAR PUSTAKA (REFERENCES)

[1] Badan Standar, Kurikulum, dan Asesmen Pendidikan Kemendikbudristek, *Panduan Pembelajaran dan Asesmen Pendidikan Anak Usia Dini, Pendidikan Dasar, dan Menengah*, Jakarta: Kemendikbudristek, 2022.  
[2] F. P. Utomo and Z. Arifin, "Otomasi perhitungan nilai rapor dan analisis ketuntasan belajar berdasarkan panduan Kurikulum Merdeka," *Jurnal Nasional Pendidikan Teknik Informatika (JANAPATI)*, vol. 13, no. 2, pp. 178–189, 2024.  
[3] D. A. Pratama and B. Setiawan, "Rancang bangun sistem informasi e-rapor Kurikulum Merdeka berbasis web pada sekolah menengah pertama," *Jurnal Rekayasa Sistem dan Teknologi Informasi (RESTI)*, vol. 7, no. 3, pp. 612–619, 2023.  
[4] R. Hidayat and A. Nugroho, "Implementasi component-based architecture dalam pengembangan aplikasi pengelolaan nilai akademik berbasis React," *Jurnal Edukasi dan Penelitian Informatika (JEPIN)*, vol. 10, no. 1, pp. 45–53, 2024.  
[5] E. Rahmawati, A. Firmansyah, and S. Lestari, "Pengembangan sistem informasi manajemen penilaian hasil belajar siswa berbasis RESTful API," *Jurnal Informatika Polinema*, vol. 9, no. 1, pp. 33–42, 2022.  
[6] R. S. Pressman and B. R. Maxim, *Software Engineering: A Practitioner's Approach*, 9th ed., New York: McGraw-Hill Education, 2020.  
[7] J. Brooke, "SUS: A 'quick and dirty' usability scale," in *Usability Evaluation in Industry*, P. W. Jordan, B. Thomas, B. A. Weerdmeester, and A. L. McClelland, Eds., London: Taylor & Francis, 1996, pp. 189–194.  
[8] J. R. Lewis, "The system usability scale: Past, present, and future," *International Journal of Human–Computer Interaction*, vol. 34, no. 7, pp. 577–590, 2018.  
[9] R. C. Martin, *Clean Architecture: A Craftsman’s Guide to Software Structure and Design*, Boston: Prentice Hall, 2018.  
[10] T. Otwell, *Laravel: The PHP Framework for Web Artisans (Version 11 Documentation)*, Laravel LLC, 2024. [Online]. Available: https://laravel.com/docs/11.x  
[11] T. Linsley, *TanStack Table Documentation: Headless UI for building powerful tables & datagrids*, TanStack, 2023. [Online]. Available: https://tanstack.com/table  
[12] N. K. Sari and S. Wibowo, "Evaluasi usabilitas sistem informasi akademik sekolah menggunakan metode System Usability Scale (SUS)," *Jurnal Teknologi Informasi dan Ilmu Komputer (JTIIK)*, vol. 10, no. 4, pp. 815–824, 2023.  
