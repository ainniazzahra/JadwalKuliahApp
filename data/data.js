// =======================================================
// data.js
// Berisi seluruh data statis (hardcode) yang dipakai aplikasi.
// Tidak ada koneksi API atau database, murni array JavaScript.
// =======================================================

// ------------------------------
// 1. DATA MATA KULIAH (untuk Halaman Ringkasan)
// Minimal 8 data sesuai ketentuan tugas.
// ------------------------------
export const courses = [
  {
    id: '1',
    kode: 'IF101',
    nama: 'Pemrograman Mobile',
    sks: 3,
    dosen: 'PANJI RACHMAT SETIAWAN, S.Kom, M.M.S.I.T.',
  },
  {
    id: '2',
    kode: 'IF102',
    nama: 'Basis Data',
    sks: 3,
    dosen: 'Siti Aminah, M.Kom.',
  },
  {
    id: '3',
    kode: 'IF103',
    nama: 'Struktur Data',
    sks: 3,
    dosen: 'Andi Wijaya, M.T.',
  },
  {
    id: '4',
    kode: 'IF104',
    nama: 'Jaringan Komputer',
    sks: 2,
    dosen: 'Rahmat Hidayat, M.Kom.',
  },
  {
    id: '5',
    kode: 'IF105',
    nama: 'Rekayasa Perangkat Lunak',
    sks: 3,
    dosen: 'Dewi Lestari, M.T.',
  },
  {
    id: '6',
    kode: 'IF106',
    nama: 'Sistem Operasi',
    sks: 2,
    dosen: 'Fajar Nugroho, M.Kom.',
  },
  {
    id: '7',
    kode: 'IF107',
    nama: 'Kecerdasan Buatan',
    sks: 3,
    dosen: 'Maya Puspita, Ph.D.',
  },
  {
    id: '8',
    kode: 'IF108',
    nama: 'Interaksi Manusia dan Komputer',
    sks: 2,
    dosen: 'Yusuf Ramadhan, M.Kom.',
  },
];

// ------------------------------
// 2. DATA PERTEMUAN (untuk Halaman Daftar Pertemuan)
// Minimal 10 data sesuai ketentuan tugas.
// ------------------------------
export const meetings = [
  {
    id: 'm1',
    course: 'Pemrograman Mobile',
    meeting: 1,
    topic: 'Pengenalan React Native & Expo',
    date: '01 juli 2026',
  },
  {
    id: 'm2',
    course: 'Pemrograman Mobile',
    meeting: 2,
    topic: 'Komponen Dasar & Styling',
    date: '08 juli 2026',
  },
  {
    id: 'm3',
    course: 'Basis Data',
    meeting: 1,
    topic: 'Konsep Dasar Basis Data Relasional',
    date: '02 juli 2026',
  },
  {
    id: 'm4',
    course: 'Basis Data',
    meeting: 2,
    topic: 'Normalisasi Data',
    date: '09 juli 2026',
  },
  {
    id: 'm5',
    course: 'Struktur Data',
    meeting: 1,
    topic: 'Array, Stack, dan Queue',
    date: '03 juli 2026',
  },
  {
    id: 'm6',
    course: 'Struktur Data',
    meeting: 2,
    topic: 'Linked List',
    date: '10 juli 2026',
  },
  {
    id: 'm7',
    course: 'Jaringan Komputer',
    meeting: 1,
    topic: 'Model OSI dan TCP/IP',
    date: '04 juli 2026',
  },
  {
    id: 'm8',
    course: 'Rekayasa Perangkat Lunak',
    meeting: 1,
    topic: 'Software Development Life Cycle',
    date: '05 juli 2026',
  },
  {
    id: 'm9',
    course: 'Sistem Operasi',
    meeting: 1,
    topic: 'Manajemen Proses',
    date: '06 juli 2026',
  },
  {
    id: 'm10',
    course: 'Kecerdasan Buatan',
    meeting: 1,
    topic: 'Pengantar Machine Learning',
    date: '07 juli 2026',
  },
  {
    id: 'm11',
    course: 'Interaksi Manusia dan Komputer',
    meeting: 1,
    topic: 'Prinsip Usability & UX',
    date: '11 juli 2026',
  },
];

// ------------------------------
// 3. DATA JADWAL PER HARI (untuk Halaman Jadwal, format SectionList)
// Dikelompokkan berdasarkan hari: Senin - Jumat.
// ------------------------------
export const schedules = [
  {
    title: 'Senin',
    data: [
      {
        id: 's1',
        nama: 'Pemrograman Mobile',
        ruangan: 'Lab RPL 1',
        jamMulai: '08:00',
        jamSelesai: '10:30',
      },
      {
        id: 's2',
        nama: 'Basis Data',
        ruangan: 'Ruang A201',
        jamMulai: '13:00',
        jamSelesai: '15:30',
      },
    ],
  },
  {
    title: 'Selasa',
    data: [
      {
        id: 's3',
        nama: 'Struktur Data',
        ruangan: 'Ruang B101',
        jamMulai: '08:00',
        jamSelesai: '10:30',
      },
    ],
  },
  {
    title: 'Rabu',
    data: [
      {
        id: 's4',
        nama: 'Jaringan Komputer',
        ruangan: 'Lab Jaringan',
        jamMulai: '10:00',
        jamSelesai: '12:00',
      },
      {
        id: 's5',
        nama: 'Rekayasa Perangkat Lunak',
        ruangan: 'Ruang C301',
        jamMulai: '13:00',
        jamSelesai: '15:00',
      },
    ],
  },
  {
    title: 'Kamis',
    data: [
      {
        id: 's6',
        nama: 'Sistem Operasi',
        ruangan: 'Ruang A105',
        jamMulai: '08:00',
        jamSelesai: '10:00',
      },
    ],
  },
  {
    title: 'Jumat',
    data: [
      {
        id: 's7',
        nama: 'Kecerdasan Buatan',
        ruangan: 'Lab AI',
        jamMulai: '08:00',
        jamSelesai: '10:30',
      },
      {
        id: 's8',
        nama: 'Interaksi Manusia dan Komputer',
        ruangan: 'Ruang B203',
        jamMulai: '10:30',
        jamSelesai: '12:30',
      },
    ],
  },
];
