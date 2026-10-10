<!-- converted from Proposal_TA_STI_ITBSS_Portal_SKI.docx -->

RANCANG BANGUN SISTEM INFORMASI PENGELOLAAN ASESMEN KURIKULUM MERDEKA
BERBASIS FEATURE-DRIVEN ARCHITECTURE DAN RESTFUL API
PADA SMA KRISTEN IMMANUEL PONTIANAK

PROPOSAL TUGAS AKHIR
SKRIPSI

Disusun untuk memenuhi salah satu syarat memperoleh gelar Sarjana Komputer pada Program Studi Sistem dan Teknologi Informasi



[NAMA MAHASISWA]
[NIM]

PROGRAM STUDI SISTEM DAN TEKNOLOGI INFORMASI
INSTITUT TEKNOLOGI DAN BISNIS SABDA SETIA
PONTIANAK
2026
# LEMBAR PENGESAHAN

| Diusulkan oleh: | Diusulkan oleh: | Diusulkan oleh: |
| --- | --- | --- |
| Nama Mahasiswa | : | [Nama Mahasiswa] |
| NIM | : | [NIM] |
| Program Studi | : | SISTEM DAN TEKNOLOGI INFORMASI |
| Bentuk Tugas Akhir | : | SKRIPSI |
| Topik Tugas Akhir | : | Rekayasa Perangkat Lunak / Sistem Informasi |
| Judul Tugas Akhir | : | Rancang Bangun Sistem Informasi Pengelolaan Asesmen Kurikulum Merdeka Berbasis Feature-Driven Architecture dan RESTful API pada SMA Kristen Immanuel Pontianak |

Dengan ini menyatakan bahwa Proposal Tugas Akhir ini telah disetujui untuk diajukan dalam Seminar Proposal Tugas Akhir.

|  |  |  | Pontianak, [Hari Bulan Tahun] |
| --- | --- | --- | --- |
| Ketua Program Studi |  |  | Dosen Pembimbing |
| Sistem dan Teknologi Informasi |  |  | Tugas Akhir |
|  |  |  |  |
|  |  |  |  |
|  |  |  |  |
| Filbert Ivander, S.Kom., M.T.I. |  |  | [Nama Dosen Pembimbing TA] |
| NUPTK. 4338771672130323 |  |  | NUPTK. |

# LEMBAR PERNYATAAN KEASLIAN ISI

| Saya yang bertanda tangan dibawah ini : | Saya yang bertanda tangan dibawah ini : | Saya yang bertanda tangan dibawah ini : |
| --- | --- | --- |
| Nama Mahasiswa | : | [Nama Mahasiswa] |
| NIM | : | [NIM] |
| Program Studi | : | SISTEM DAN TEKNOLOGI INFORMASI |
| Bentuk Tugas Akhir | : | SKRIPSI |
| Topik Tugas Akhir | : | Rekayasa Perangkat Lunak / Sistem Informasi |
| Judul Tugas Akhir | : | Rancang Bangun Sistem Informasi Pengelolaan Asesmen Kurikulum Merdeka Berbasis Feature-Driven Architecture dan RESTful API pada SMA Kristen Immanuel Pontianak |

Menyatakan dengan sesungguhnya bahwa tugas akhir yang saya tulis merupakan hasil karya sendiri dan bukan merupakan duplikasi serta tidak mengutip sebagian atau seluruhnya karya orang lain kecuali yang telah disebutkan sumbernya.

|  |  |  | Pontianak, [Hari Bulan Tahun] |
| --- | --- | --- | --- |
|  |  |  |  |
|  |  |  |  |
|  |  |  |  |
|  |  |  | [Nama Mahasiswa] |
|  |  |  | NIM. |


# LEMBAR PERNYATAAN PEMANFAATAN KECERDASAN BUATAN (ARTIFICIAL INTELLIGENCE)
| Yang bertanda tangan di bawah ini: | Yang bertanda tangan di bawah ini: | Yang bertanda tangan di bawah ini: |
| --- | --- | --- |
| Nama Mahasiswa | : | [Nama Mahasiswa] |
| NIM | : | [NIM] |
| Program Studi | : | SISTEM DAN TEKNOLOGI INFORMASI |
| Judul Tugas Akhir | : | Rancang Bangun Sistem Informasi Pengelolaan Asesmen Kurikulum Merdeka Berbasis Feature-Driven Architecture dan RESTful API pada SMA Kristen Immanuel Pontianak |

Dengan ini menyatakan secara sadar, jujur, dan bertanggung jawab bahwa dalam proses penyusunan Tugas Akhir ini, saya telah memanfaatkan tool Kecerdasan Buatan (AI).
Pemanfaatan AI tersebut digunakan untuk membantu dalam hal: (Centang pada bagian yang sesuai)
[✓] Melakukan curah pendapat (brainstorming) untuk identifikasi masalah awal.
[✓] Membantu merumuskan kerangka teori pada Bab II.
[✓] Membantu memperbaiki tata bahasa, ejaan, dan gaya penulisan pada keseluruhan naskah.
[ ] Mencari alternatif atau ide untuk visualisasi data pada Bab IV.
[✓] Membantu dalam proses debugging kode program yang digunakan dalam penelitian.
[   ] Lainnya: .........................................................................................................
Saya memahami sepenuhnya bahwa kontribusi intelektual utama, termasuk analisis, interpretasi, dan kesimpulan dalam Proposal Tugas Akhir ini, adalah murni hasil pemikiran dan kerja orisinal saya.
Adapun lampiran bukti penggunaan AI merupakan bagian tidak terpisahkan dari Tugas Akhir ini dan disajikan secara lengkap pada Lampiran.
Demikian pernyataan ini saya buat dengan sebenarnya-benarnya.

|  |  | Pontianak, [Tanggal Bulan Tahun] |
| --- | --- | --- |
|  |  | Yang menyatakan, |
|  |  |  |
|  |  |  |
|  |  | [Nama Mahasiswa] |
|  |  | NIM. |

# DAFTAR ISI

[Gunakan menu References > Table of Contents untuk membuat daftar isi otomatis]
# DAFTAR LAMPIRAN

[Gunakan menu References > Insert Table of Figures untuk membuat daftar lampiran otomatis]
# DAFTAR TABEL

[Gunakan menu References > Insert Table of Figures untuk membuat daftar tabel otomatis]
# DAFTAR GAMBAR

[Gunakan menu References > Insert Table of Figures untuk membuat daftar isi otomatis]
# BAB I
PENDAHULUAN

Latar Belakang
Rumusan Masalah
Ruang Lingkup Masalah
Tujuan Penelitian
Manfaat Penelitian
Sistematika Penulisan

# BAB II
TINJAUAN PUSTAKA

Landasan Teori
System Development Life Cycle (SDLC) contoh penomoran
Tahap 1
Untuk penomoran dibawah setting outline level menu paragraf menjadi body text agar tidak masuk dalam daftar isi
…

…
…
…
…
…
…
Berisi penjelasan dalam beberapa kalimat
…
Tahap n
Penelitian Terdahulu
Berisi minimal 5 penelitian terdahulu
Judul Penelitian 1
Judul Penelitian n

# BAB III
METODOLOGI PENELITIAN

Kerangka Pemikiran Penelitian
Metode Perancangan atau Pengembangan Sistem/ Analisis atau Pengolahan Data
## Metode Pengumpulan Data
## Instrumen Penelitian
## Populasi dan Sampel
## Alat dan Bahan
## Lokasi dan Waktu Penelitian


# DAFTAR PUSTAKA

[Gunakan format APA 7th Edition Style, disarankan menggunakan Tools Mendeley]

# LAMPIRAN

Lampiran 1 Pemanfaatan kecerdasan buatan (AI)
| No. | 1 |
| --- | --- |
| Tujuan Pemanfaatan AI | Melakukan curah pendapat (brainstorming) identifikasi masalah awal lembar kerja Excel Kurikulum Merdeka dan formulasi judul tugas akhir. |
| Tool AI | Google Antigravity / Gemini 3.8 |
| Perintah yang digunakan | Analisis masalah pengelolaan nilai spreadsheet 19 sheet Kurikulum Merdeka di SMA Kristen Immanuel dan rumuskan judul proposal tugas akhir STI ITBSS format segitiga terbalik. |
| Respon dari AI | AI mengidentifikasi risiko kerusakan formula, data silo, kelambatan rekap legger, serta merekomendasikan judul berbasis Feature-Driven Architecture dan RESTful API. |
| Lokasi dan Cara Penggunaan | Diterapkan pada Halaman Judul dan Bab I (Sub-bab 1.1 Latar Belakang). |
|  |  |
| No. | 2 |
| Tujuan Pemanfaatan AI | Membantu merumuskan kerangka teori Feature-Driven Architecture, aturan KKTP capping, dan sintesis komparasi penelitian terdahulu. |
| Tool AI | Google Antigravity / Gemini 3.8 |
| Perintah yang digunakan | Buatkan tinjauan pustaka tentang Feature-Driven Architecture pada React SPA, aturan asesmen Kurikulum Merdeka (KKTP capping), dan 5 penelitian terdahulu yang relevan dalam 5 tahun terakhir. |
| Respon dari AI | AI menyajikan tinjauan teori modularitas arsitektur perangkat lunak, formula matematis batas nilai remedial, serta tabel matriks komparasi 5 jurnal nasional terdahulu. |
| Lokasi dan Cara Penggunaan | Diterapkan pada Bab II (Sub-bab 2.1 Landasan Teori dan Sub-bab 2.2 Penelitian Terdahulu). |
|  |  |
| No. | 3 |
| Tujuan Pemanfaatan AI | Membantu penyusunan instrumen pengujian fungsional Black-box dan kuesioner usabilitas System Usability Scale (SUS). |
| Tool AI | Google Antigravity / Gemini 3.8 |
| Perintah yang digunakan | Rancang metodologi penelitian SDLC Prototyping, instrumen uji Blackbox untuk formula penilaian Kurikulum Merdeka, dan kuesioner baku System Usability Scale (SUS). |
| Respon dari AI | AI merumuskan alur kerangka pemikiran, tahapan Prototyping iteratif, skenario uji Black-box, serta 10 butir pertanyaan skala Likert SUS. |
| Lokasi dan Cara Penggunaan | Diterapkan pada Bab III (Sub-bab 3.1, 3.2, 3.4, dan 3.5). |
