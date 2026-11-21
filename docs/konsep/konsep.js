// konsep.js - Konsep produk: Sistem Manajemen Tugas Interaktif (Project Akhir PPV P09-P12)
const KONSEP = {
  nama: 'Sistem Manajemen Tugas Interaktif',
  tagline: 'Tugas, jadwal kuliah, dan catatan mahasiswa dalam satu halaman.',
  persona: {
    nama: 'Habib, 19 tahun',
    siapa: 'Mahasiswa semester 3 D3 Multimedia dan Broadcasting yang melakukan banyak mata kuliah praktikum dengan tugas mingguan.',
    keseharian: 'Kuliah dari pagi sampai sore, mencatat tugas dari dosen di grup obrolan, buku, dan catatan ponsel, lalu mengerjakannya malam hari.',
    masalah: 'Sering terlewat tenggat tugas dan bingung kapan sempat mengerjakan karena catatan tugas dan jadwal kuliah tersebar di banyak tempat.',
  },
  masalah: 'Mahasiswa menerima tugas dari banyak mata kuliah lewat grup obrolan, papan kelas, dan pesan lisan di kelas. Catatan tugas dan jadwal kuliah tersimpan terpisah di beberapa tempat. Akibatnya tugas terlewat atau baru dikerjakan menjelang tenggat.',
  solusi: 'Satu halaman web yang memuat daftar tugas beserta progres, jadwal kuliah, dan catatan tempel dalam satu tampilan. Data tersimpan di peramban sehingga bisa dipakai tanpa membuat akun. Mahasiswa cukup membuka satu halaman untuk tahu apa yang harus dikerjakan hari ini.',
  fitur: [
    { nama: 'Input tugas', prioritas: 'wajib', alasan: 'Tanpa tempat mencatat, persona tetap memakai catatan yang tersebar. Sudah jadi: v0.4.0.' },
    { nama: 'Daftar tugas dan progres', prioritas: 'wajib', alasan: 'Inti masalah: persona harus melihat mana yang belum selesai. Sudah jadi: v0.4.0.' },
    { nama: 'Jadwal kuliah', prioritas: 'wajib', alasan: 'Persona perlu tahu waktu kosong untuk mengerjakan tugas. Sudah jadi: v0.4.0.' },
    { nama: 'Penyimpanan data di peramban', prioritas: 'wajib', alasan: 'Data tidak boleh hilang saat halaman dimuat ulang. Sudah jadi: v0.4.0 (aa985ce).' },
    { nama: 'Catatan tempel (sticky notes)', prioritas: 'sebaiknya', alasan: 'Membantu mencatat hal singkat, tetapi tugas tetap bisa dikelola tanpa ini. Sudah jadi: v0.4.0.' },
    { nama: 'Validasi form dan pesan error', prioritas: 'sebaiknya', alasan: 'Mencegah data kosong dan memudahkan pemakaian dengan Enter, bukan kebutuhan inti. Sudah jadi: v0.4.0.' },
    { nama: 'Login dan sinkronisasi antarperangkat', prioritas: 'belum', alasan: 'Butuh server dan akun; tidak menguji nilai utama produk di tahap ini.' },
    { nama: 'Pengingat otomatis (notifikasi)', prioritas: 'belum', alasan: 'Butuh izin notifikasi dan layanan latar; ditunda ke versi berikutnya.' },
  ],
  pembanding: [
    { nama: 'Todoist', kelebihan: 'Pengelolaan tugas matang dan tersedia di banyak perangkat.', kekurangan: 'Umum untuk semua pekerjaan, tidak punya jadwal kuliah bawaan, dan perlu akun.' },
    { nama: 'Google Tasks', kelebihan: 'Gratis dan terhubung dengan Google Calendar.', kekurangan: 'Daftar tugas sederhana tanpa catatan tempel dan tanpa progres per tugas.' },
  ],
  pembeda: 'Tugas, jadwal kuliah, dan catatan tempel dalam satu halaman tanpa akun, dibuat untuk ritme mahasiswa praktikum.',
};