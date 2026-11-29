# ROADMAP PROYEK P09–P14

Dokumen ini memetakan rencana pengembangan mingguan aplikasi manajemen tugas dari P09 hingga P14 selaras dengan fitur MVP yang didefinisikan pada Project Charter. Catatan: Dokumen ini diperbarui setiap minggu.

---

## 📅 Mingguan (Sprint Roadmap)

### **P09: Integrasi Pustaka & Pembungkus [SELESAI]**
- **Fitur MVP yang Dikerjakan**: Memasukkan pustaka pendukung atau pembungkus (*wrapper*) eksternal ke dalam arsitektur aplikasi awal.
- **Deliverable**:
  * Integrasi pustaka pendukung/pembungkus ke dalam struktur proyek.
- **Bukti**:
  * Berkas pustaka/pembungkus yang terhubung dengan baik pada kode sumber aplikasi.

---

### **P10: Debugging & Git Branching [SELESAI]**
- **Fitur MVP yang Dikerjakan**: Pembenahan fungsionalitas utama (perbaikan bug responsivitas modal dan penanganan pemicu ganda audio pada form/operasi CRUD).
- **Deliverable**:
  * Perbaikan minimal 2 bug nyata pada aplikasi.
  * Penerapan strategi pembancangan (*branching*) dan *merge* Git yang rapi.
- **Bukti**:
  * Riwayat commit / pull request branch *feature* ke *main*.
  * Log perbaikan bug pada dokumentasi/commit history.

---

### **P11: Modularisasi Kode JavaScript [SELESAI]**
- **Fitur MVP yang Dikerjakan**: Refaktorisasi struktur logika aplikasi agar lebih terstruktur dan mudah dipelihara.
- **Deliverable**:
  * Pemecahan file JS utama menjadi minimal 3 Modul ES6 (`main.js`, `ui.js`, `storage.js`/`state.js`, dll.).
- **Bukti**:
  * Struktur repositori dengan sintaks `import`/`export` ES Modules serta berkas `MODULE_MAP.md`.

---

### **P12: Komponen Reusable, Penyimpanan Aman, & Rilis Versioning [SELESAI]**
- **Fitur MVP yang Dikerjakan**: Komponen antarmuka yang dapat digunakan kembali dan penyimpanan data lokal yang aman/tervalidasi.
- **Deliverable**:
  * Komponen UI modular (`KartuTugas`, `PesanKosong`).
  * Manajemen *Local Storage* yang tervalidasi.
  * Pembaharuan `README.md` dan pembuatan `CHANGELOG.md`.
  * Tag rilis `v0.4.0` di GitHub.
- **Bukti**:
  * Berkas `docs/CHANGELOG.md` tercantum di repositori.
  * Tag dan Release `v0.4.0` terpublikasi di GitHub.
  * Uji data rusak lewat DevTools (JSON rusak dan item rusak): aplikasi tetap hidup.

---

### **P13: Validasi Konsep Produk [SELESAI]**
- **Fitur MVP yang Dikerjakan**: Finalisasi seluruh alur pengguna (*user flow*) dan persiapan pengujian produk (Tugas 7).
- **Deliverable**:
  * Dokumen validasi konsep produk dan pengujian kelayakan alur aplikasi.
- **Bukti**:
  * Halaman konsep produk di `docs/konsep/` (commit 0c471e3) dan PDF Tugas 7.
  * Uji alur utama ke 3 teman (Tari, Izza, Faisal) dan uji sendiri dengan waktu 15–50 detik, di bawah target charter (≤ 2 menit).

---

### **P14: Demo Akhir Proyek**
- **Fitur MVP yang Dikerjakan**: Peluncuran aplikasi versi final secara penuh (MVP Lengkap).
- **Deliverable**:
  * Presentasi dan demonstrasi langsung fitur aplikasi, dengan kit demo (`demo-kit.js`, alamat `?demo=1`) dan data contoh.
  * Repositori proyek akhir yang bersih dan terdokumentasi secara utuh.
  * Slide PDF `NRP_Nama_PPV_DemoAkhir.pdf`.
- **Bukti**:
  * Tautan repositori GitHub final (`ppv-project-akhir-5125500052`) dengan tag `v1.0.0`.
  * Sesi demonstrasi/presentasi di depan penguji.

---

## Rencana vs Terealisasi

| Sprint | Rencana | Terealisasi | Catatan |
|---|---|---|---|
| P09 | Integrasi pustaka | Bootstrap 5.3.2 terpasang | Sesuai rencana |
| P10 | Debugging dan branching | Bug modal dan audio ganda diperbaiki | Sesuai rencana |
| P11 | Modularisasi JS | Kode dipecah menjadi ES Modules di `src/` | Sesuai rencana |
| P12 | Komponen dan penyimpanan aman | Tag `v0.4.0` | Penyimpanan tugas direncanakan di Sprint 7 pada charter P09, dikerjakan lebih awal karena data yang hilang saat dimuat ulang merusak kepercayaan pengguna |
| P13 | Validasi konsep | Halaman konsep dan uji ke 3 teman | Catatan cepat dan jadwal belum tersimpan permanen (diputuskan belum perlu) |
| P14 | Demo akhir | Tag `v1.0.0` dengan kit demo | Klaim "100% luring" di charter belum terpenuhi karena Bootstrap dimuat dari CDN |