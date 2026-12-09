// Data khusus deck Junior Programmer (JP) — Dinas Lingkungan Hidup Provinsi DKI Jakarta
// Semua isi di sini mengikuti fakta CV & data proyek; jangan menambah klaim baru.
const deckJpData = {
  // ---- Target lamaran ----
  agency: "Dinas Lingkungan Hidup Provinsi DKI Jakarta",
  position: "Junior Programmer (JP)",

  // ---- Cover ----
  headline: "Junior Programmer · Frontend & Full-Stack Web",
  tagline:
    "Lulusan S1 Teknik Informatika · Institut Teknologi Sumatera · IPK 3.56/4.00 (Cum Laude)",
  coverBadges: [
    "HTML5 & CSS3",
    "JavaScript (ES6+)",
    "React.js",
    "Integrasi REST API",
    "Responsive Design",
  ],

  // ---- Metrik ringkas ----
  metrics: [
    {
      value: "1+ thn",
      label: "Pengembangan sistem informasi",
      context: "Kampus & pemerintah",
      detail: "Full Stack Developer (2025–2026) dan Web Developer Intern (2025)",
    },
    {
      value: "3",
      label: "Sistem web produksi",
      context: "Harmony, SIMAS, SIMAMANG",
      detail: "React.js di atas Laravel, MySQL, arsitektur multi-peran",
    },
    {
      value: "2–5 hari",
      label: "Proses persuratan",
      context: "Harmony FTI ITERA",
      detail: "Turun dari 7–10 hari kerja melalui alur administrasi digital",
    },
    {
      value: "100%",
      label: "Uji fungsional lulus",
      context: "Black box & UAT",
      detail: "Skor UAT pemangku kepentingan 88.57%",
    },
  ],

  // ---- Ringkasan ----
  shortSummary:
    "Lulusan S1 Teknik Informatika Institut Teknologi Sumatera (IPK 3.56/4.00, Cum Laude) dengan pengalaman lebih dari satu tahun membangun dan menguji sistem informasi berbasis web untuk lingkungan pemerintah dan kampus. Terbiasa menyusun antarmuka React yang responsif, menghubungkannya ke REST API Laravel, lalu menutup pekerjaan dengan pengujian fungsional dan dokumentasi teknis.",

  // ---- Relevansi untuk instansi ----
  dlhRelevance: {
    title: "Relevansi untuk DLH DKI Jakarta",
    points: [
      {
        label: "Layanan publik digital",
        text: "SIMAMANG — portal pendaftaran dan pelacakan status yang dipakai masyarakat luas, pola yang dibutuhkan layanan publik DLH.",
      },
      {
        label: "Persuratan & arsip",
        text: "SIMAS — alur disposisi berjenjang lintas instansi dengan jejak audit, dekat dengan tata kelola surat dinas.",
      },
      {
        label: "Data untuk keputusan",
        text: "Dashboard analitik interaktif untuk membaca tren dari data mentah dan menyajikannya secara visual.",
      },
    ],
  },

  // ---- Kesesuaian persyaratan lowongan (matriks bukti) ----
  fit: {
    intro:
      "Enam persyaratan khusus pada lowongan Junior Programmer, dipetakan langsung ke bukti pekerjaan yang bisa diperiksa.",
    rows: [
      {
        requirement: "S1 Ilmu Komputer / Teknik Informatika",
        evidence:
          "S1 Teknik Informatika, Institut Teknologi Sumatera (2022–2026). Lulus Cum Laude dengan IPK 3.56/4.00.",
        proof: "Ijazah & transkrip",
      },
      {
        requirement: "Pengalaman minimal 1 tahun pengembangan sistem informasi",
        evidence:
          "Full Stack Developer & QA — Website Harmony FTI ITERA (Sep 2025–Agu 2026) dan Web Developer & QA Intern — Dinas Kominfo Kota Bandar Lampung (Jun–Agu 2025).",
        proof: "2 sistem pemerintah + 1 sistem kampus",
      },
      {
        requirement: "Menguasai HTML, CSS, JavaScript",
        evidence:
          "Antarmuka produksi dibangun dengan HTML semantik, CSS layout, dan JavaScript ES6+ — termasuk formulir, validasi, dan komponen interaktif.",
        proof: "Harmony · SIMAS · SIMAMANG",
      },
      {
        requirement: "Menguasai framework frontend (React / Vue)",
        evidence:
          "React.js pada tiga sistem: arsitektur komponen, pengelolaan state, routing, dan tampilan berbeda per peran pengguna.",
        proof: "React.js · Inertia.js",
      },
      {
        requirement: "Mampu mengintegrasikan API ke tampilan aplikasi",
        evidence:
          "Menghubungkan REST API Laravel ke antarmuka React: konsumsi endpoint, penanganan status memuat dan galat, validasi respons; pengujian endpoint dengan Postman.",
        proof: "REST API · Postman",
      },
      {
        requirement: "Memahami responsive design",
        evidence:
          "Tata letak responsif untuk dashboard admin dan portal publik lintas desktop, tablet, dan ponsel, diverifikasi pada beberapa breakpoint.",
        proof: "Layout fluid · grid adaptif",
      },
    ],
  },

  // ---- Keahlian ----
  skillGroups: [
    {
      category: "Frontend",
      icon: "Code2",
      items: [
        "HTML5 semantik",
        "CSS3 & layout responsif",
        "JavaScript (ES6+)",
        "React.js",
        "Inertia.js",
        "Tailwind CSS",
        "Komponen & state management",
        "Form & validasi input",
      ],
    },
    {
      category: "Backend & API",
      icon: "GitBranch",
      items: [
        "Laravel (PHP)",
        "REST API",
        "MySQL & relasi tabel",
        "Eloquent & migrasi",
        "Arsitektur multi-tenant",
        "Autentikasi & hak akses peran",
        "Validasi sisi server",
        "Postman",
      ],
    },
    {
      category: "Alat & Metode",
      icon: "Wrench",
      items: [
        "Git & GitHub",
        "Trello Kanban",
        "RUP & alur kerja Agile",
        "VS Code & Laragon",
        "Deploy ke server institusi",
        "Black box & UAT",
        "Dokumentasi teknis",
        "Koordinasi pemangku kepentingan",
      ],
    },
  ],

  // ---- Alur kerja ----
  workflow: [
    { step: "1. Kebutuhan", detail: "Wawancara pemangku kepentingan, daftar kebutuhan" },
    { step: "2. Rancangan", detail: "Struktur halaman, komponen, prioritas fitur" },
    { step: "3. Frontend", detail: "React: komponen, state, tampilan per peran" },
    { step: "4. Integrasi API", detail: "Konsumsi REST, validasi respons, status galat" },
    { step: "5. Uji & rilis", detail: "Black box, UAT, regresi, deploy" },
  ],

  // ---- Proyek unggulan ----
  projects: {
    simas: {
      name: "SIMAS",
      kicker: "Korespondensi pemerintah · multi-instansi",
      domain: "simas.bandarlampungkota.go.id",
      badge: "Sistem produksi",
      summary:
        "Sistem informasi manajemen surat untuk lingkungan Pemerintah Kota Bandar Lampung. Saya mengembangkan antarmuka React (Inertia.js) di atas Laravel dengan arsitektur multi-tenant: registrasi surat masuk, disposisi berjenjang antar instansi, hingga arsip digital dengan jejak audit.",
      points: [
        "Membangun antarmuka React + Inertia.js untuk alur validasi dan disposisi surat lintas instansi",
        "Menangani tampilan berbasis peran — admin instansi, pimpinan, dan staf — pada satu basis kode",
        "Mengintegrasikan REST API Laravel: daftar surat, status disposisi, dan arsip",
        "Menjaga konsistensi komponen agar tampilan tetap seragam di puluhan OPD",
      ],
      stack: ["Laravel", "Inertia.js", "React.js", "MySQL", "Postman"],
      image: "/projects/simas.png",
    },
    simamang: {
      name: "SIMAMANG",
      kicker: "Portal layanan publik",
      summary:
        "Portal pendaftaran magang Pemerintah Kota Bandar Lampung: pengajuan daring, unggah berkas, pelacakan status, dan penilaian peserta. Dibangun dengan Laravel dan React.",
      points: [
        "Alur pendaftaran publik: formulir, unggah dokumen, dan konfirmasi",
        "Pelacakan status lamaran dari pengajuan sampai selesai",
        "Dashboard admin untuk penyaringan pelamar dan penilaian",
        "Pemisahan data antara peran admin dan pelamar",
      ],
      stack: ["Laravel", "React.js", "MySQL"],
      image: "/projects/simamang.png",
    },
    harmony: {
      name: "Harmony FTI ITERA",
      kicker: "Administrasi kampus",
      summary:
        "Subsistem administrasi korespondensi Fakultas Teknologi Industri ITERA, dipakai lintas jurusan. Dibangun dengan React, Laravel, dan MySQL memakai metode RUP serta papan Kanban.",
      points: [
        "Antarmuka React untuk alur persetujuan berjenjang pimpinan, dosen, dan mahasiswa",
        "Proses surat turun dari 7–10 hari kerja menjadi 2–5 hari kerja",
        "Integrasi API Laravel–MySQL dengan validasi data lintas peran",
        "Pengujian black box & UAT: 100% lulus fungsional, skor UAT 88.57%",
      ],
      stack: ["React.js", "Laravel", "MySQL", "Trello"],
      image: "/projects/harmony.jpg",
    },
  },

  // ---- Penutup ----
  closingTitle: "Siap Berkontribusi di DLH DKI Jakarta",
  closingText:
    "Saya mencari posisi Junior Programmer untuk tumbuh sambil membangun layanan digital yang rapi dan andal. Dengan pengalaman mengembangkan antarmuka React, mengintegrasikan REST API, dan menguji sistem sampai diterima pengguna, saya siap membantu digitalisasi layanan Dinas Lingkungan Hidup Provinsi DKI Jakarta.",
  valueProposition:
    "Kombinasi yang saya bawa: pengembangan frontend React yang responsif, integrasi API yang tertata, kebiasaan pengujian sebelum rilis, dan pengalaman bekerja dengan instansi pemerintah — tanpa perlu waktu lama untuk beradaptasi dengan alur kerja dinas.",
};

export default deckJpData;
