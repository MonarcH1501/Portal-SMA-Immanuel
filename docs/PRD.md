# Product Requirements Document (PRD)
## Sistem Manajemen & Daftar Nilai Kurikulum Merdeka (Portal SKI Gradebook)

---

### 1. Informasi Dokumen & Ringkasan Eksekutif

| Dokumen | Keterangan |
| :--- | :--- |
| **Nama Produk** | **Portal SKI Gradebook** (*Smart Assessment & Grading System*) |
| **Instansi Target** | SMA Kristen Immanuel Pontianak (SKI) |
| **Versi Dokumen** | 1.0.0 |
| **Status** | Disetujui untuk Tahap Spesifikasi Teknis |
| **Target Arsitektur** | **Backend**: Laravel 11 (PHP 8.3 RESTful API) <br> **Frontend**: React 19 / Vite SPA + TypeScript + Tailwind CSS + shadcn/ui + TanStack Table v8 |

#### Ringkasan Eksekutif
Aplikasi **Portal SKI Gradebook** dirancang untuk mentransformasikan pengelolaan penilaian akademik berbasis spreadsheet konvensional (`01 PAK 2526 Anie (1).xlsx`) menjadi platform web modern, tersentralisasi, kolaboratif, aman, dan mudah digunakan. Sistem ini mengadopsi standar **Kurikulum Merdeka**, menyederhanakan perhitungan berbobot yang kompleks (Ulangan Harian, Remedial dengan batas KKM/KKTP, Asesmen Blok, Tugas Terstruktur), serta menghasilkan narasi deskripsi capaian pembelajaran otomatis untuk sinkronisasi ke e-Rapor Nasional.

---

### 2. Telaah & Analisis Sistem Berjalan (Legacy Excel Analysis)

Berdasarkan telaah mendalam terhadap file master penilaian `01 PAK 2526 Anie (1).xlsx`, ditemukan struktur dan proses eksisting sebagai berikut:

#### 2.1. Anatomi Lembar Kerja (19 Sheet Excel)
1. **UTAMA**: Pusat konfigurasi (Kelas, Mata Pelajaran, Guru Pengampu, Tahun Pelajaran, Semester, Nilai KKM/KKTP dasar).
2. **Nama**: Roster nama siswa yang mengacu pada master data siswa.
3. **Kelas**: Referensi daftar rombongan belajar (X A s/d X I, XI, XII), unit Reguler/Kurnas.
4. **Data**: Matriks data horizontal NIS, NISN, dan Nama Siswa per kelas.
5. **ATP (Alur Tujuan Pembelajaran)**: Matriks Capaian Pembelajaran (CP), Lingkup Materi, dan Tujuan Pembelajaran (TP 1 s/d TP 10) dengan batasan panjang karakter ($\le 100$ karakter).
6. **Teori-TP01 s/d Teori-TP10 (10 Sheet)**:
   - Ulangan Harian (UH A, B, C) beserta Remedial 1 dan 2.
   - Tugas Terstruktur (Tugas I s/d X).
   - Pembobotan default: **UH = 70% (0.7)** dan **Tugas = 30% (0.3)**.
   - Aturan khusus remedial: Nilai remedial jika $\ge \text{KKM}$ di-cap maksimal sebesar KKM.
7. **Blok**: Input nilai asesmen blok/sumatif tengah/akhir untuk TP 1 s/d TP 10.
8. **Teori**: Rekapitulasi nilai akhir mata pelajaran:
   - Nilai Akhir TP = $(\text{Nilai TP Harian} \times 80\%) + (\text{Nilai Blok} \times 20\%)$.
   - Nilai Rapor = Rerata Nilai Akhir TP.
   - Generator deskripsi predikat (A, B, C, D) dan teks narasi rapor otomatis.
9. **Khusus Mapel Ekskul**: Penilaian kegiatan ekstrakurikuler / muatan spesifik.
10. **Remedial**: Analisis statistik ketuntasan belajar (persentase tuntas vs tidak tuntas) per TP.

#### 2.2. Masalah Utama & Keterbatasan (Pain Points)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                       PAIN POINTS SISTEM SPREADSHEET                        │
├───────────────────────────────┬─────────────────────────────────────────────┤
│ 1. Risiko Kerusakan Formula   │ Rentan terhadap ketidaksengajaan terhapus   │
│                               │ atau error #DIV/0!, #N/A, #REF!             │
├───────────────────────────────┼─────────────────────────────────────────────┤
│ 2. Silo & Duplikasi Data      │ Puluhan file terpisah tiap guru/kelas;      │
│                               │ tidak ada sentralisasi data siswa.          │
├───────────────────────────────┼─────────────────────────────────────────────┤
│ 3. Kompleksitas Navigasi UX   │ Guru harus berpindah 19 tab sheet untuk     │
│                               │ menginput nilai satu kelas.                 │
├───────────────────────────────┼─────────────────────────────────────────────┤
│ 4. Tidak Ada Audit Trail      │ Perubahan nilai tidak tercatat riwayatnya,   │
│                               │ tidak ada verifikasi dan approval resmi.    │
├───────────────────────────────┼─────────────────────────────────────────────┤
│ 5. Konsolidasi Rapor Lambat   │ Wali kelas & staf kurikulum harus rekap     │
│                               │ manual dari puluhan file excel guru.        │
└───────────────────────────────┴─────────────────────────────────────────────┘
```

---

### 3. Visi & Tujuan Produk (Product Vision & Goals)

#### 3.1. Visi Produk
Menciptakan ekosistem penilaian akademik terpadu yang memberikan kecepatan interaksi layaknya spreadsheet, namun dengan keamanan, keandalan, dan otomatisasi aplikasi web enterprise berkelas dunia.

#### 3.2. Sasaran Strategis (Strategic OKRs)
1. **Reduksi Waktu Kerja Guru**: Memangkas waktu penginputan dan kalkulasi nilai hingga **70%** melalui fitur *Fast Spreadsheet Grid* dan *Auto-Save*.
2. **Zero Formula Error**: Menjamin keakuratan 100% perhitungan pembobotan, remedial, dan predikat tanpa risiko formula terhapus.
3. **Sentralisasi Data Akademik**: Memungkinkan Kurikulum dan Kepala Sekolah memantau progres ketuntasan seluruh siswa secara *real-time*.
4. **Integrasi e-Rapor Otomatis**: Menghasilkan format ekspor siap impor untuk e-Rapor Kurikulum Merdeka Kemendikbudristek.

---

### 4. Persona Pengguna & Kebutuhan (User Personas)

```mermaid
flowchart TD
    Admin["Admin Kurikulum / Super Admin"] -->|Kelola Master, Pantau Progres, Kunci Nilai| System["Portal SKI Gradebook"]
    Guru["Guru Mata Pelajaran"] -->|Input Nilai, ATP, Remedial, Cetak Rekap| System
    WaliKelas["Wali Kelas"] -->|Review Nilai Kelas, Catatan Rapor, Ekspor e-Rapor| System
    Kepsek["Kepala Sekolah"] -->|Monitoring Dashboard & Analisis Ketuntasan| System
```

1. **Guru Mata Pelajaran**:
   - Ingin menginput nilai secara cepat (dukungan tombol panah keyboard, copy-paste dari Excel).
   - Ingin aturan remedial terhitung otomatis tanpa repot mengetik formula `MAXIFS`.
   - Ingin deskripsi narasi capaian belajar siswa otomatis terisi dengan kalimat baku yang variatif dan akurat.
2. **Wali Kelas**:
   - Ingin melihat nilai komprehensif seluruh mata pelajaran untuk rombel yang dibinanya dalam satu layar ringkas.
   - Ingin mengekspor legger nilai dan rapor kelas dengan satu klik.
3. **Tim Kurikulum / Administrator**:
   - Ingin menetapkan bobot standar (UH, Tugas, Blok) dan kalender input nilai.
   - Ingin mengunci pengubahan nilai (*Grade Lock*) setelah batas akhir semester.
4. **Kepala Sekolah**:
   - Ingin ringkasan metrik sekolah: persentase siswa tuntas di tiap tingkat kelas dan sebaran predikat.

---

### 5. Ruang Lingkup Fitur (Feature Scope & Epics)

#### EPIC 1: Master Data & Academic Period Setup
- **Tahun Ajaran & Semester**: Konfigurasi tahun aktif (misal 2026/2027 Ganjil/Genap).
- **Struktur Rombel & Siswa**: Sinkronisasi data siswa (NIS, NISN, Nama Lengkap, Jenis Kelamin) ke kelas (X A s/d XII).
- **Manajemen Guru & Penugasan Mapel**: Pemetaan guru ke mata pelajaran dan rombongan belajar.
- **Konfigurasi Bobot & KKTP**: Standarisasi KKM/KKTP per jenjang/mapel serta rasio bobot (UH vs Tugas, TP vs Blok).

#### EPIC 2: Desain Pembelajaran (ATP / CP / TP Management)
- Input Capaian Pembelajaran (CP) dan Lingkup Materi.
- Penyusunan Tujuan Pembelajaran (TP 1 sampai TP 10) per semester.
- *Live Character Counter* ($\le 100$ karakter) untuk mencegah penolakan teks di aplikasi e-Rapor resmi.
- Fitur duplikasi TP antarkelas serumpun (*Clone TP*).

#### EPIC 3: Interactive Gradebook Matrix (Modern Spreadsheet UI/UX)
- **Virtual Scrolling & Keyboard Navigation**: Navigasi sel menggunakan `Arrow Keys`, `Enter`, `Tab`, seperti Excel asli tanpa lemot.
- **Auto-Save & Optimistic UI**: Nilai tersimpan ke server secara otomatis dalam hitungan milidetik (*debounced auto-save*) dengan indikator status sinkronisasi.
- **Modul Ulangan Harian & Remedial Capping**:
  - Kolom nilai asli (UH A, B, C).
  - Kolom input Remedial 1 & 2 yang otomatis menerapkan batas KKM.
- **Modul Tugas Fleksibel**: Slot tugas terstruktur (Tugas 1 s.d. 10) dengan opsi menambah/menyembunyikan tugas non-aktif.
- **Asesmen Blok Input**: Grid penilaian khusus untuk asesmen berkala per TP.

#### EPIC 4: Calculation & Automated Narrative Engine (e-Rapor KM Generator)
- Perhitungan Nilai TP, Nilai Teori, dan Nilai Rapor secara instan di sisi backend & frontend.
- **Dynamic Predicate Scale**: Skala interval predikat (A, B, C, D) yang dihitung secara dinamis dari nilai KKTP masing-masing mata pelajaran.
- **Smart Descriptor Generator**:
  - Deteksi otomatis TP tertinggi (Capaian Tertinggi) dan TP terendah (Capaian Perlu Bimbingan).
  - Template kalimat deskripsi yang dapat disesuaikan oleh guru dengan *preview live*.

#### EPIC 5: Analisis Ketuntasan & Remedial Analytics
- Dashboard visualisasi ketercapaian ketuntasan belajar per TP.
- Daftar siswa yang memerlukan remedial/intervensi khusus.
- Ekspor lembar berita acara remedial dan analisis butir ketuntasan.

#### EPIC 6: Import / Export & e-Rapor Bridge
- **Import Wizard**: Guru dapat mengunggah file template Excel lama (`01 PAK 2526 Anie.xlsx`) dan sistem memetakan nilai secara otomatis.
- **Export e-Rapor Ready**: Ekspor file Excel dengan format yang 100% kompatibel dengan aplikasi e-Rapor resmi Kemendikbudristek.
- **Cetak Legger & PDF**: Cetak rekap nilai per kelas dan rekapitulasi nilai guru berstandar arsip sekolah.

---

### 6. Desain Antarmuka & Rencana Interaksi Pengguna (UI/UX)

```
┌──────────────────────────────────────────────────────────────────────────────────┐
│  PORTAL SKI GRADEBOOK              [Semester Ganjil 2026/2027]  [Guru: Bu Anie]  │
├──────────────────────────────────────────────────────────────────────────────────┤
│  Mata Pelajaran: PAK | Kelas: X E | KKTP: 75 | Bobot: 70% UH, 30% Tugas          │
├──────────────────────────────────────────────────────────────────────────────────┤
│  [Ringkasan] [ATP / TP] [TP 01] [TP 02] [TP 03] ... [Nilai Blok] [Rekap Akhir]   │
├──────────────────────────────────────────────────────────────────────────────────┤
│  Cari Siswa: [__________]             [Status Simpan: ● Semua Data Tersimpan]     │
│ ┌────┬─────────┬──────────────────────┬────────────┬─────────────┬──────────────┐│
│ │ No │ NISN    │ Nama Siswa           │ UH Rata    │ Tugas Rata  │ Nilai TP     ││
│ ├────┼─────────┼──────────────────────┼────────────┼─────────────┼──────────────┤│
│ │ 1  │ 01079269│ Adelia Noptarika     │ [80] [Rem] │ [85]        │ 81.5 [Tuntas]││
│ │ 2  │ 01013002│ Albert Samuel P.     │ [65] [75]  │ [78]        │ 72.0 [Remed] ││
│ │ 3  │ 01024210│ Angellina Christella │ [90]       │ [92]        │ 90.6 [Tuntas]││
│ └────┴─────────┴──────────────────────┴────────────┴─────────────┴──────────────┘│
│                                                                                  │
│ [ Tombol Quick Actions: Bulk Remedial | Salin Nilai | Ekspor Excel | Kunci Data ]│
└──────────────────────────────────────────────────────────────────────────────────┘
```

---

### 7. Rencana Rilis & Metrik Keberhasilan (Release Milestones)

| Fase | Target Waktu | Fokus Pekerjaan |
| :--- | :--- | :--- |
| **Fase 1: Alpha Core** | Bulan 1 | Master Data, Database Schema, REST API Nilai, Spreadsheet Table Component |
| **Fase 2: Beta Logic** | Bulan 2 | Logika Remedial Capping, Asesmen Blok, Generator Deskripsi, Import Excel Lama |
| **Fase 3: Pilot Testing** | Bulan 3 | Uji coba di 5 mata pelajaran SMA Kristen Immanuel, pengujian beban, validasi guru |
| **Fase 4: General Launch** | Bulan 4 | Peluncuran menyeluruh ke seluruh kelas X, XI, XII & integrasi e-rapor |

---
