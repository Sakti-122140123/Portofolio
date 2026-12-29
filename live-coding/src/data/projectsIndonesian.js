// Terjemahan proyek untuk /interactive dan /projects/<id>, dikunci dengan `id` proyek.
// Kalau teks di projects.js diubah, ubah juga di sini.
const projectsIndonesian = {
  "hi-institute": {
    category: "Platform E-Learning",
    role: "Developer, proyek tim",
    shortDescription:
      "Platform kelas online HI Institute: pendaftaran, progres belajar, penilaian, dan sertifikat, lengkap dengan area admin untuk menjalankan programnya.",
    description:
      "HI Institute menyediakan kelas online dan konsultasi untuk organisasi. Platformnya terdiri dari website publik, halaman belajar peserta, dan area admin. Saya mengerjakannya bersama tim web Human Initiative, terutama modul pembelajaran: kelas dan kompetensi, penilaian, serta sertifikat.",
    keyContribution: [
      "Mengembangkan penilaian sertifikat, termasuk tabel nilai di bagian belakang sertifikat",
      "Menata ulang struktur kelas dan kompetensi di area admin beserta migrasi basis datanya",
      "Memperbaiki pendaftaran akun publik dan proses login",
      "Memperbaiki dashboard: mode gelap, tampilan HP, dan daftar yang terurut dari perubahan terakhir",
      "Menyiapkan rilis otomatis ke staging dan produksi dengan GitHub Actions",
    ],
  },
  "aqiqah-berbagi": {
    category: "Platform Pemesanan Online",
    role: "Developer, proyek tim",
    shortDescription:
      "Platform pemesanan aqiqah milik Human Initiative. Keluarga memesan, membayar online, dan memantau pesanan dari HP.",
    description:
      "Aqiqah Berbagi adalah layanan Human Initiative untuk menunaikan aqiqah dan membagikannya ke wilayah yang membutuhkan. Platformnya terdiri dari situs publik React, area admin, dan API Express yang terhubung ke payment gateway Xendit. Saya mengerjakannya bersama tim web, pada bagian pembayaran, pelacakan pesanan, keamanan, dan kecepatan halaman.",
    keyContribution: [
      "Membangun cara membayar setiap pesanan yang belum lunas dari halaman statusnya, dengan tagihan Xendit yang dipakai ulang atau diperbarui",
      "Membangun cara mudah menemukan pesanan lagi: nomor yang bisa disalin, kirim ke WhatsApp, dan pesanan yang tersimpan di perangkat",
      "Menambah validasi untuk file yang diunggah",
      "Menyiapkan foto halaman utama yang lebih ringan, kompresi, dan cache",
    ],
  },
  "human-initiative": {
    category: "Website Organisasi",
    role: "Web Developer, proyek tim",
    shortDescription:
      "Website utama Human Initiative, organisasi kemanusiaan yang berdiri sejak 1999, berisi berita, kampanye, acara, dan publikasi dalam tiga bahasa.",
    description:
      "Lewat website ini Human Initiative menerbitkan program, kampanye, laporan publik, dan berita dalam bahasa Indonesia, Inggris, dan Arab. Saya menjadi web developer di sana: membuat microsite serta merawat dan memperbarui situs WordPress-nya.",
    keyContribution: [
      "Membuat microsite: Hari Ibu 2026, recap donasi 2026, dan seminar nasional HFI",
      "Merawat website WordPress supaya tetap berjalan baik",
      "Memperbarui halaman dan fitur di website utama",
    ],
  },
  harmony: {
    category: "Sistem Informasi Akademik",
    role: "Quality Assurance & Developer",
    shortDescription: "Sistem persuratan akademik terintegrasi untuk Fakultas Teknologi Industri, Institut Teknologi Sumatera — menangani alur persetujuan dokumen berjenjang antara fakultas, program studi, dan mahasiswa di seluruh kampus.",
    metrics: [
      {
        label: "Jangkauan Kampus",
        value: "11.000+ Pengguna"
      },
      {
        label: "Skor UAT Pemangku Kepentingan",
        value: "88,57%"
      },
      {
        label: "Peran Akses Terverifikasi",
        value: "4 Tingkat Pengguna"
      }
    ],
    description: "Subsistem persuratan Harmony mengelola alur dokumen resmi (surat masuk, persetujuan surat keluar, rantai disposisi) di seluruh Fakultas Teknologi Industri. Tantangan utamanya adalah memastikan rantai persetujuan berjenjang antara Dekan, Ketua Program Studi, Dosen, dan Mahasiswa berjalan benar tanpa kebocoran data antarperan. Saya merancang skenario uji dengan Equivalence Partitioning dan Boundary Value Analysis, membandingkan hasil yang diharapkan dengan hasil aktual di semua tingkat izin, dan menjalankan regression testing setelah setiap siklus perbaikan bug untuk memastikan tidak ada efek samping pada alur yang sudah ada.",
    keyContribution: [
      "Memvalidasi rantai persetujuan dokumen berjenjang pada 4 peran pengguna (Admin, Fakultas, Dosen, Mahasiswa)",
      "Merancang 120+ test case dengan EP dan BVA untuk mencakup batas input ekstrem dan alur multi-langkah",
      "Meraih skor penerimaan UAT 88,57% yang diukur lewat formulir evaluasi pemangku kepentingan yang terstruktur",
      "Menjalankan retesting dan regression testing setelah setiap perbaikan untuk memastikan tidak ada dampak pada alur pengguna yang ada"
    ]
  },
  simamang: {
    category: "Sistem Informasi Pemerintah",
    role: "Quality Assurance & Developer",
    shortDescription: "Portal resmi pengelolaan magang Dinas Kominfo Kota Bandar Lampung — mengelola pendaftaran publik, verifikasi dokumen, penilaian peserta, dan laporan administrasi untuk program magang pemerintah kota.",
    metrics: [
      {
        label: "Peserta Diproses",
        value: "50+ Peserta Magang"
      },
      {
        label: "Arsitektur Sistem"
      },
      {
        label: "Cakupan Alur",
        value: "Pendaftaran hingga Evaluasi"
      }
    ],
    description: "SIMAMANG mendigitalkan seluruh proses magang di Dinas Kominfo — dari pendaftaran peserta dan unggah dokumen, peninjauan dan penempatan oleh admin, hingga penilaian berkala dan laporan akhir. Tantangan pengujian utamanya adalah memvalidasi batas unggah file (ukuran dan format), memastikan nilai peserta hanya terlihat oleh admin, dan memastikan perubahan status (Menunggu → Diterima → Aktif → Selesai) tidak dapat dilewati atau dibalik. Saya menguji alur pendaftaran publik dan dasbor pengelolaan admin secara terpisah.",
    keyContribution: [
      "Memvalidasi alur pendaftaran dari awal hingga akhir: pengisian formulir, batasan unggah file, dan email konfirmasi",
      "Menguji dasbor admin: penyaringan pendaftar, pengisian nilai, dan perubahan status",
      "Memverifikasi pemisahan data antara peran Admin dan Pendaftar agar nilai tidak terlihat tanpa izin",
      "Bekerja sama dengan pembimbing dari pemerintah untuk menyelaraskan skenario uji dengan kebutuhan instansi"
    ]
  },
  simas: {
    category: "Alur Kerja & Arsip Pemerintah",
    role: "Quality Assurance & Developer",
    shortDescription: "Sistem persuratan digital antarinstansi untuk Dinas Kominfo Kota Bandar Lampung — mendukung disposisi dokumen resmi, rantai persetujuan berjenjang, dan pengarsipan elektronik di 30+ organisasi perangkat daerah (OPD).",
    metrics: [
      {
        label: "OPD Terhubung"
      },
      {
        label: "Alur Dokumen",
        value: "Disposisi Berjenjang"
      },
      {
        label: "Verifikasi",
        value: "Matriks Izin Peran"
      }
    ],
    description: "SIMAS menangani persuratan resmi pemerintah di 30+ OPD (Organisasi Perangkat Daerah) di Bandar Lampung — pencatatan surat masuk, penerusan disposisi bertingkat antar kepala instansi, dan pengarsipan digital dengan jejak audit. Tantangan pengujian utamanya adalah memastikan rantai disposisi diteruskan dengan benar melalui hierarki organisasi yang kompleks dan arsip dokumen tetap terjaga integritasnya. Saya merancang matriks izin peran untuk Admin, Kepala Instansi, dan Staf di berbagai OPD, lalu memvalidasi perubahan status dokumen dan ketepatan log audit.",
    keyContribution: [
      "Merancang dan menjalankan matriks izin peran untuk Admin, Kepala Instansi, dan Staf di 30+ OPD",
      "Memvalidasi penerusan disposisi bertingkat: surat masuk → peninjauan kepala instansi → tindak lanjut staf → arsip",
      "Memverifikasi integritas jejak audit dokumen dan mencegah pembalikan status tanpa izin",
      "Menjalankan regression testing sebelum rilis ke instansi pemerintah yang terhubung"
    ]
  },
  casheye: {
    category: "Aplikasi AI & Aksesibilitas",
    role: "Machine Learning, proyek tim",
    shortDescription:
      "Aplikasi AI yang membantu tunanetra mengenali uang Rupiah: arahkan kamera HP ke uang, lalu nominalnya disebutkan dengan suara.",
    metrics: [
      { label: "Uang yang Dikenali", value: "7 Nominal" },
      { label: "Data Latih", value: "1.200 Gambar" },
      { label: "Model Deteksi" },
    ],
    description:
      "CashEye adalah proyek capstone tim beranggotakan enam orang di Coding Camp 2025. Tunanetra dan orang dengan gangguan penglihatan sering bergantung pada orang lain untuk membedakan uang, sehingga berisiko salah nominal dan tertipu. CashEye membaca gambar kamera di browser, mendeteksi uang dengan model YOLOv5s yang dijalankan lewat FastAPI, lalu menyebutkan nominalnya dalam bahasa Indonesia. Saya berada di bagian machine learning.",
    keyContribution: [
      "Mengerjakan bagian machine learning: model YOLOv5s yang mendeteksi tujuh nominal Rupiah, dari 1.000 sampai 100.000",
      "Model dilatih dengan PyTorch memakai 1.200 foto milik tim, dilabeli di Label Studio dan dibagi 80/20 untuk pelatihan dan validasi",
      "Deteksi berjalan sebagai layanan FastAPI yang mengirim nominal dan skor keyakinan ke aplikasi Laravel",
    ],
  },
  "afenter-pcd": {
    category: "Computer Vision & Aplikasi Web",
    role: "Manajer Proyek & Developer",
    shortDescription: "Sistem deteksi parkir motor otomatis untuk kampus Institut Teknologi Sumatera (ITERA) — menganalisis ketersediaan slot pada 243 gambar dengan pipeline pengolahan citra digital 11 tahap yang dirilis di Streamlit.",
    techStack: [
      "Python",
      "Streamlit",
      "OpenCV",
      "NumPy",
      "Pengolahan Citra Digital"
    ],
    metrics: [
      {
        label: "Ukuran Dataset",
        value: "243 Gambar Kampus"
      },
      {
        label: "Cakupan Pipeline",
        value: "11 Tahap Pengolahan"
      },
      {
        label: "Cakupan Kampus",
        value: "6 Lokasi ITERA"
      }
    ],
    description: "AFEnter adalah proyek pengolahan citra digital dan computer vision yang dikembangkan untuk mendukung inisiatif smart campus di Institut Teknologi Sumatera. Sistem ini otomatis mendeteksi slot parkir motor yang kosong dan terisi di fasilitas utama kampus (GK-1, GK-2, Labtek 1 & 3, Gedung C & E) tanpa sensor IoT fisik. Sebagai Manajer Proyek, saya memimpin siklus proyek, koordinasi sprint, dan dokumentasi teknis, sekaligus ikut mengembangkan pipeline pengolahan citra 11 tahap (konversi grayscale, adaptive thresholding, penyaringan morfologi, dan deteksi kontur) yang dirilis ke dasbor Streamlit interaktif.",
    keyContribution: [
      "Memimpin proyek sebagai Manajer Proyek: mengoordinasikan rencana pencapaian, pembagian tugas, dan dokumentasi tim",
      "Ikut mengembangkan pipeline pengolahan citra 11 tahap dengan OpenCV dan Python untuk segmentasi dan deteksi keterisian slot parkir",
      "Mengumpulkan dan mengolah awal dataset berisi 243 gambar parkir motor kampus dengan beragam kondisi cahaya dan keterisian",
      "Merilis dan mengintegrasikan alur deteksi ke aplikasi web Streamlit interaktif untuk pemeriksaan visual secara real-time"
    ]
  },
  "bike-sharing-dashboard": {
    category: "Analisis Data & Dashboard",
    role: "Analis Data & Developer",
    shortDescription: "Dasbor analisis data interaktif tentang pola penyewaan sepeda di Washington D.C. sepanjang 2011–2012 — menganalisis kondisi cuaca, tren musiman, dan perilaku pengguna dengan Pandas, Seaborn, dan Streamlit.",
    metrics: [
      {
        label: "Rentang Dataset",
        value: "Data 2011–2012"
      },
      {
        label: "Fokus Analisis",
        value: "Cuaca & Musim"
      },
      {
        label: "Teknologi Dasbor"
      }
    ],
    description: "Proyek analisis dan visualisasi data dari awal hingga akhir atas dataset Capital Bikeshare dari Washington D.C. (2011–2012). Proyek ini mengikuti pipeline analisis data yang lengkap: pengumpulan, penilaian, pembersihan, exploratory data analysis (EDA), dan visualisasi interaktif. Dasbor Streamlit yang dirilis menyediakan filter dinamis real-time (rentang tanggal, pola cuaca, dan faktor musim) untuk melihat laju penyewaan per jam dan per hari antara pengguna biasa dan pengguna terdaftar.",
    keyContribution: [
      "Membersihkan data secara menyeluruh: menangani nilai kosong, konversi tipe data, dan pemeriksaan outlier pada 17.000+ data sepeda per jam",
      "Melakukan exploratory data analysis (EDA) untuk menilai korelasi antara kondisi cuaca (suhu, kelembapan, kecepatan angin) dan permintaan sewa",
      "Membuat grafik dengan Seaborn dan Matplotlib untuk menggambarkan puncak sewa musiman serta perbedaan perilaku hari kerja dan akhir pekan",
      "Membangun dan merilis dasbor Streamlit interaktif siap produksi dengan filter tanggal dan kategori di Streamlit Cloud"
    ]
  },
  "kyuubi-mml": {
    category: "Machine Learning & Riset",
    role: "Anggota Tim, Riset & Dokumentasi",
    shortDescription: "Proyek riset akademik tentang klasifikasi emosi dalam musik dengan menggabungkan tiga modalitas data — audio, lirik, dan MIDI — melalui arsitektur deep learning late fusion.",
    metrics: [
      {
        label: "Arsitektur",
        value: "Late Fusion"
      },
      {
        label: "Modalitas Data",
        value: "Audio · Lirik · MIDI"
      },
      {}
    ],
    description: "Kyuubi meneliti apakah penggabungan beberapa modalitas data meningkatkan akurasi klasifikasi emosi dibandingkan pendekatan satu modalitas. Tim mengelompokkan 903 lagu dari dataset MIREX ke dalam lima kelompok emosi. Audio dibaca dari log-mel spectrogram oleh model terlatih PANN (Cnn14), lirik oleh DeBERTa-v3, dan nada MIDI oleh BiGRU yang fiturnya diteruskan ke SVM. Setiap model memberi prediksinya sendiri, lalu late fusion menggabungkannya. Versi awalnya, yaitu CRNN, BERT, dan BiGRU dengan attention, menjadi pembanding. Saya berfokus pada dokumentasi eksperimen, visualisasi performa, dan koordinasi jalur riset paralel antaranggota tim.",
    keyContribution: [
      "Mendokumentasikan prosedur eksperimen, konfigurasi hyperparameter, dan metrik akurasi tiap modalitas",
      "Membuat visualisasi perbandingan performa antara model satu modalitas dan model gabungan",
      "Mengoordinasikan pembagian tugas untuk pipeline ekstraksi fitur paralel (audio, lirik, MIDI)",
      "Berkontribusi pada penulisan akademik dan materi presentasi untuk pengumpulan akhir"
    ]
  }
};

// proyek dengan teks dalam bahasa yang dipilih; metrik hanya memuat bagian yang diterjemahkan
export const inLanguage = (project, lang) => {
  if (lang !== "id") return project;
  const text = projectsIndonesian[project.id];
  return { ...project, ...text, metrics: project.metrics?.map((metric, i) => ({ ...metric, ...text?.metrics?.[i] })) };
};
