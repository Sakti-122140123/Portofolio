// Cerita kerja di /projects/<id>, ditulis dengan urutan STAR tanpa menyebut labelnya.
// Tiap bahasa berisi: [angka hasil, judul, cerita (situasi, tugas, tindakan), hasil]; link boleh diisi untuk hasil yang bisa dibuka
const projectStories = {
  "hi-institute": [
    {
      en: [
        "320 px and up",
        "A home page made for phones",
        "Many people open the site on a small phone, where a long menu and heavy pages are hard to use. My task was to make the whole public site comfortable on small screens. I rebuilt the mobile home page, menu panel, and footer, and served smaller class covers.",
        "On a 320 × 568 screen the headline and the main button are visible without scrolling, and footer links are 44 px tall.",
      ],
      id: [
        "Mulai layar 320 px",
        "Beranda yang dibuat untuk HP",
        "Banyak orang membuka situs dari HP kecil, padahal menu panjang dan halaman berat sulit dipakai di sana. Tugas saya membuat seluruh situs publik nyaman di layar kecil. Saya merombak beranda, panel menu, dan footer versi HP, serta mengirim sampul kelas yang lebih kecil.",
        "Di layar 320 × 568, judul dan tombol utama terlihat tanpa menggulir, dan tautan footer setinggi 44 px.",
      ],
    },
    {
      en: [
        "3-part chapters",
        "Chapters with their own tests",
        "A class was one long list of steps, which made it hard to see where a topic starts and ends. To give each chapter a clear start, material, and finish, I restructured classes in Yii2 and PostgreSQL, with database migrations for the new structure.",
        "A chapter now has 3 parts: a pre-test, the material, and a post-test.",
      ],
      id: [
        "Bab dengan 3 bagian",
        "Bab dengan ujiannya sendiri",
        "Kelas berupa satu daftar tahap yang panjang, sehingga sulit melihat awal dan akhir sebuah topik. Untuk memberi setiap bab awal, materi, dan penutup yang jelas, saya menata ulang struktur kelas di Yii2 dan PostgreSQL beserta migrasi basis datanya.",
        "Satu bab kini punya 3 bagian: pre-test, materi, dan post-test.",
      ],
    },
    {
      en: [
        "2-sided certificate",
        "Scores people can read",
        "A certificate that only says someone finished a class does not show how they did. I wanted to show the result of each part of the class, so I extended the certificate scoring and added a grade table.",
        "Certificates now have 2 sides: the certificate itself and the grade table on the back.",
      ],
      id: [
        "Sertifikat 2 sisi",
        "Nilai yang bisa dibaca",
        "Sertifikat yang hanya menyatakan kelulusan tidak menunjukkan hasil belajar pesertanya. Saya ingin menampilkan hasil dari setiap bagian kelas, jadi saya mengembangkan penilaian sertifikat dan menambah tabel nilai.",
        "Sertifikat kini punya 2 sisi: sertifikatnya sendiri dan tabel nilai di bagian belakang.",
      ],
    },
    {
      en: [
        "2 environments",
        "Automated releases",
        "Changes have to land without disturbing classes in progress. The goal was to make every release follow the same repeatable path. I set up GitHub Actions, with every change going through a pull request.",
        "Releases run automatically to 2 environments, staging first and then production.",
      ],
      id: [
        "2 lingkungan",
        "Rilis otomatis",
        "Perubahan harus masuk tanpa mengganggu kelas yang sedang berlangsung. Tujuannya membuat setiap rilis melewati jalur yang sama dan bisa diulang. Saya menyiapkan GitHub Actions, dan setiap perubahan lewat pull request.",
        "Rilis berjalan otomatis ke 2 lingkungan, staging dulu lalu produksi.",
      ],
    },
    {
      en: [
        "2 themes",
        "A dashboard for daily work",
        "Admins run the programs from the back office, on laptops and on phones. To make the dashboard easier to read and to scan, I added a dark mode and a mobile layout, and sorted lists by latest change.",
        "The dashboard works in 2 themes, light and dark, and the newest changes are always on top.",
      ],
      id: [
        "2 tema",
        "Dashboard untuk kerja harian",
        "Admin menjalankan program dari area admin, di laptop maupun di HP. Untuk membuat dashboard lebih mudah dibaca dan dipindai, saya menambah mode gelap dan tampilan HP, serta mengurutkan daftar dari perubahan terakhir.",
        "Dashboard berjalan dalam 2 tema, terang dan gelap, dan perubahan terbaru selalu di atas.",
      ],
    },
  ],
  "aqiqah-berbagi": [
    {
      en: [
        "3 parts, 1 order",
        "Work across the whole platform",
        "An order passes through the public site, the admin area, and the API before it is fulfilled. My task was to keep the three working together as features are added. I worked in React, Express, and MySQL with the Xendit payment gateway, and added validation for uploaded files.",
        "All 3 parts share 1 order flow, from the first form to payment.",
      ],
      id: [
        "3 bagian, 1 pesanan",
        "Bekerja di seluruh platform",
        "Sebuah pesanan melewati situs publik, area admin, dan API sebelum dipenuhi. Tugas saya menjaga ketiganya tetap selaras saat fitur bertambah. Saya bekerja dengan React, Express, dan MySQL serta payment gateway Xendit, dan menambah validasi file unggahan.",
        "Ketiga bagian memakai 1 alur pesanan, dari formulir pertama sampai pembayaran.",
      ],
    },
    {
      en: [
        "1 bill per order",
        "Payment that can always be resumed",
        "Families may close the payment page or let an invoice expire before paying. To make sure an unpaid order can always be paid, I built a pay button on the status page that reuses the active Xendit invoice or creates a new one.",
        "The new flow keeps 1 active bill per order. It is built and ready for release.",
      ],
      id: [
        "1 tagihan per pesanan",
        "Pembayaran yang selalu bisa dilanjutkan",
        "Keluarga bisa saja menutup halaman pembayaran atau tagihannya kedaluwarsa sebelum dibayar. Untuk memastikan pesanan yang belum lunas selalu bisa dibayar, saya membuat tombol bayar di halaman status yang memakai ulang tagihan Xendit yang aktif atau membuat yang baru.",
        "Alur baru ini menjaga 1 tagihan aktif per pesanan. Fiturnya selesai dibuat dan siap dirilis.",
      ],
    },
    {
      en: [
        "3 ways back",
        "Orders that are easy to find",
        "Customers follow an order by its number, so losing the number means losing the order page. I wanted to help people return to their order without contacting support, so I built a copy button, sharing to WhatsApp, and a list of orders remembered on the device.",
        "3 ways back to an order, built and ready for release.",
      ],
      id: [
        "3 cara kembali",
        "Pesanan yang mudah ditemukan",
        "Pelanggan memantau pesanan lewat nomornya, jadi kehilangan nomor berarti kehilangan halaman pesanannya. Saya ingin membantu orang kembali ke pesanannya tanpa menghubungi admin, jadi saya membuat tombol salin, kirim ke WhatsApp, dan daftar pesanan yang tersimpan di perangkat.",
        "3 cara kembali ke pesanan, selesai dibuat dan siap dirilis.",
      ],
    },
    {
      en: [
        "10 photos",
        "A lighter landing page",
        "The landing page is built around large photos, which are slow on a phone connection. The goal was to cut the download without making the photos look worse. I compressed the photos, and prepared compression and caching for static files.",
        "All 10 landing page photos have a lighter version, ready for release.",
      ],
      id: [
        "10 foto",
        "Halaman utama yang lebih ringan",
        "Halaman utama mengandalkan foto berukuran besar yang terasa lambat di jaringan HP. Tujuannya memangkas unduhan tanpa membuat foto terlihat buruk. Saya mengompres foto-fotonya, serta menyiapkan kompresi dan cache untuk file statis.",
        "Ke-10 foto halaman utama sudah punya versi yang lebih ringan dan siap dirilis.",
      ],
    },
  ],
  "human-initiative": [
    {
      link: "https://human-initiative.org/hari-ibu-2026/",
      en: [
        "4 steps, 2 minutes",
        "Mother's Day 2026 microsite",
        "For Mother's Day, the #WonderMother campaign invites women to thank themselves. My task was to turn that message into something people want to make and share. I built a microsite where visitors choose a character, write a message, and get a poster.",
        "A finished poster takes 4 short steps, about 2 minutes, and can be shared straight away.",
      ],
      id: [
        "4 langkah, 2 menit",
        "Microsite Hari Ibu 2026",
        "Untuk Hari Ibu, kampanye #WonderMother mengajak perempuan berterima kasih pada dirinya sendiri. Tugas saya mengubah pesan itu menjadi sesuatu yang ingin dibuat dan dibagikan orang. Saya membuat microsite tempat pengunjung memilih karakter, menulis ucapan, dan mendapat poster.",
        "Poster jadi dalam 4 langkah singkat, sekitar 2 menit, dan bisa langsung dibagikan.",
      ],
    },
    {
      link: "https://human-initiative.org/recap-2026/",
      en: [
        "5 screens",
        "Donor recap 2026",
        "A yearly report is long and full of figures. To show the path of a donation as a story, I built Passport Kebaikan, a recap in the form of a travel passport that moves from screen to screen.",
        "The journey is told in 5 screens, on phones and on desktop.",
      ],
      id: [
        "5 layar",
        "Recap donasi 2026",
        "Laporan tahunan itu panjang dan penuh angka. Untuk menampilkan perjalanan donasi sebagai cerita, saya membuat Passport Kebaikan, recap berbentuk paspor perjalanan yang berpindah dari layar ke layar.",
        "Perjalanannya diceritakan dalam 5 layar, di HP maupun desktop.",
      ],
    },
    {
      link: "https://www.humanitarianforum.or.id/seminar-nasional-rkt-hfi-2026/",
      en: [
        "12 speakers, 1 page",
        "HFI national seminar page",
        "Humanitarian Forum Indonesia held a national seminar on site and online on 26 November 2026. I wanted to give participants everything they need in one place, so I built the event page with the agenda, map, online access, speakers, and partners.",
        "1 page covers the full agenda and 12 speakers, and now leads to the recording.",
      ],
      id: [
        "12 pembicara, 1 halaman",
        "Halaman seminar nasional HFI",
        "Humanitarian Forum Indonesia mengadakan seminar nasional secara langsung dan daring pada 26 November 2026. Saya ingin menyediakan semua kebutuhan peserta di satu tempat, jadi saya membuat halaman acara berisi agenda, peta, akses daring, pembicara, dan mitra.",
        "1 halaman memuat seluruh agenda dan 12 pembicara, dan kini mengarah ke rekamannya.",
      ],
    },
    {
      en: [
        "3 languages",
        "Keeping the main site running",
        "The organization publishes news, campaigns, and public reports to readers in Indonesia and abroad. The goal was to maintain the WordPress site that carries all of it. I handle routine maintenance and fixes on the site and its custom PHP theme.",
        "The site serves its content in 3 languages: Indonesian, English, and Arabic.",
      ],
      id: [
        "3 bahasa",
        "Menjaga situs utama tetap berjalan",
        "Organisasi menerbitkan berita, kampanye, dan laporan publik untuk pembaca di Indonesia dan luar negeri. Tujuannya merawat situs WordPress yang memuat semuanya. Saya menangani perawatan rutin dan perbaikan pada situs serta tema PHP khususnya.",
        "Situs menyajikan isinya dalam 3 bahasa: Indonesia, Inggris, dan Arab.",
      ],
    },
    {
      en: [
        "4 kinds of content",
        "Regular updates",
        "Programs change through the year, and visitors expect current information. To keep the main website current, I update pages and features in WordPress together with the web team.",
        "4 kinds of content share one site: news, campaigns, events, and publications.",
      ],
      id: [
        "4 jenis konten",
        "Pembaruan rutin",
        "Program berubah sepanjang tahun, dan pengunjung mengharapkan informasi terbaru. Untuk menjaga website utama tetap mutakhir, saya memperbarui halaman dan fitur di WordPress bersama tim web.",
        "4 jenis konten berada di satu situs: berita, kampanye, acara, dan publikasi.",
      ],
    },
  ],
  harmony: [
    {
      en: [
        "7–10 days to 2–5",
        "Faster official letters",
        "Official letters moved by hand between students, lecturers, and faculty offices, and took 7 to 10 working days. My task was to move the whole process into one system that people can follow. I built correspondence features with Laravel and React, with a digital approval step for each office.",
        "Letters are now finished in 2 to 5 working days.",
      ],
      id: [
        "7–10 hari jadi 2–5",
        "Surat resmi yang lebih cepat",
        "Surat resmi berpindah tangan antara mahasiswa, dosen, dan kantor fakultas, dan memakan 7 sampai 10 hari kerja. Tugas saya memindahkan seluruh proses ke satu sistem yang bisa dipantau. Saya membangun fitur persuratan dengan Laravel dan React, dengan persetujuan digital di setiap bagian.",
        "Surat kini selesai dalam 2 sampai 5 hari kerja.",
      ],
    },
    {
      en: [
        "120+ test cases",
        "Testing the edges",
        "One wrong input in a letter with several steps can block everyone who comes after it. To find those faults before users do, I designed black-box test cases with Equivalence Partitioning and Boundary Value Analysis, then retested after every fix.",
        "More than 120 test cases, with a 100% functional pass rate at the end.",
      ],
      id: [
        "120+ test case",
        "Menguji batas-batasnya",
        "Satu isian yang salah pada surat dengan beberapa langkah bisa menghambat semua orang sesudahnya. Untuk menemukan masalah itu sebelum pengguna, saya merancang test case black box dengan Equivalence Partitioning dan Boundary Value Analysis, lalu menguji ulang setelah setiap perbaikan.",
        "Lebih dari 120 test case, dengan tingkat lulus fungsional 100% di akhir.",
      ],
    },
    {
      en: [
        "88.57% acceptance",
        "Letting users decide",
        "A system that passes technical tests can still feel wrong to the people who use it daily. I wanted to measure whether the faculty accepts the system, so I ran user acceptance testing with stakeholders and a structured evaluation form.",
        "The system scored 88.57% in user acceptance testing.",
      ],
      id: [
        "Penerimaan 88,57%",
        "Pengguna yang menilai",
        "Sistem yang lulus uji teknis belum tentu terasa pas bagi orang yang memakainya setiap hari. Saya ingin mengukur apakah fakultas menerima sistem ini, jadi saya menjalankan user acceptance testing bersama pemangku kepentingan dengan formulir evaluasi terstruktur.",
        "Sistem meraih skor 88,57% di user acceptance testing.",
      ],
    },
    {
      en: [
        "4 user roles",
        "Everyone sees only their part",
        "Admins, faculty staff, lecturers, and students work on the same letters with different rights. The goal was to prove that no role can open or approve what belongs to another. I walked each approval chain once per role and compared what should happen with what did.",
        "Approval chains were verified for all 4 roles.",
      ],
      id: [
        "4 peran pengguna",
        "Setiap orang melihat bagiannya",
        "Admin, fakultas, dosen, dan mahasiswa mengerjakan surat yang sama dengan hak yang berbeda. Tujuannya membuktikan tidak ada peran yang bisa membuka atau menyetujui milik peran lain. Saya menjalankan setiap rantai persetujuan untuk tiap peran dan membandingkan hasil yang diharapkan dengan yang terjadi.",
        "Rantai persetujuan terverifikasi untuk keempat peran.",
      ],
    },
    {
      en: [
        "11,000+ users",
        "Ready for the whole faculty",
        "The Faculty of Industrial Technology has more than 11,000 students, so a small fault reaches many people. To keep existing features stable while new ones are added, I ran regression tests after each round of fixes and checked the API with Postman.",
        "The system runs in production for a community of more than 11,000 people.",
      ],
      id: [
        "11.000+ pengguna",
        "Siap untuk satu fakultas",
        "Fakultas Teknologi Industri punya lebih dari 11.000 mahasiswa, jadi masalah kecil berdampak ke banyak orang. Untuk menjaga fitur lama tetap stabil saat fitur baru ditambahkan, saya menjalankan regression testing setelah setiap putaran perbaikan dan memeriksa API dengan Postman.",
        "Sistem berjalan di produksi untuk lebih dari 11.000 orang.",
      ],
    },
  ],
  simamang: [
    {
      en: [
        "50+ interns",
        "Registration from start to finish",
        "Applying for an internship at the city's communication office involved forms, documents, and waiting for news. My task was to make sure anyone can register online without help. I tested the full path: filling the form, uploading documents, and receiving the confirmation email.",
        "The portal has handled more than 50 interns.",
      ],
      id: [
        "50+ peserta magang",
        "Pendaftaran dari awal sampai akhir",
        "Mendaftar magang di Dinas Kominfo melibatkan formulir, dokumen, dan menunggu kabar. Tugas saya memastikan siapa pun bisa mendaftar online tanpa bantuan. Saya menguji seluruh jalurnya: mengisi formulir, mengunggah dokumen, dan menerima email konfirmasi.",
        "Portal ini sudah menangani lebih dari 50 peserta magang.",
      ],
    },
    {
      en: [
        "4 status stages",
        "Applications that move in order",
        "Each application goes from pending to accepted, active, and completed. To make sure no stage can be skipped or reversed, I tried every change of status, including the ones that should be refused.",
        "All 4 stages follow one fixed order.",
      ],
      id: [
        "4 tahap status",
        "Pendaftaran yang berjalan berurutan",
        "Setiap pendaftaran bergerak dari menunggu ke diterima, aktif, lalu selesai. Untuk memastikan tidak ada tahap yang bisa dilewati atau dibalik, saya mencoba setiap perubahan status, termasuk yang seharusnya ditolak.",
        "Keempat tahap mengikuti satu urutan yang tetap.",
      ],
    },
    {
      en: [
        "2 separate roles",
        "Private scores",
        "Supervisors score interns in the same system where applicants sign in. I wanted to keep scores visible to admins only, so I checked pages and API responses as an admin and as an applicant.",
        "Data stays separated between the 2 roles, and applicants cannot open the scoring.",
      ],
      id: [
        "2 peran terpisah",
        "Nilai yang terjaga",
        "Pembimbing menilai peserta di sistem yang sama dengan tempat pendaftar masuk. Saya ingin menjaga nilai hanya terlihat oleh admin, jadi saya memeriksa halaman dan jawaban API sebagai admin dan sebagai pendaftar.",
        "Data terpisah di antara 2 peran, dan pendaftar tidak bisa membuka penilaian.",
      ],
    },
    {
      en: [
        "2 upload limits",
        "Documents the system can trust",
        "Applicants upload files from many kinds of devices. The goal was to accept the right documents and refuse the rest with a clear reason. I tested files just below, at, and above the limits, using Boundary Value Analysis.",
        "Both limits, file size and file format, were verified at their edges.",
      ],
      id: [
        "2 batas unggahan",
        "Dokumen yang bisa dipercaya",
        "Pendaftar mengunggah file dari beragam perangkat. Tujuannya menerima dokumen yang benar dan menolak sisanya dengan alasan yang jelas. Saya menguji file tepat di bawah, pada, dan di atas batas dengan Boundary Value Analysis.",
        "Kedua batas, ukuran dan format file, terverifikasi sampai ke tepinya.",
      ],
    },
  ],
  simas: [
    {
      en: [
        "30+ agencies",
        "One system for city letters",
        "More than 30 city agencies in Bandar Lampung exchange official letters. My task was to help deliver one place to register, forward, and archive them. I developed features with Laravel and React, and ran regression tests before release.",
        "The system connects more than 30 agencies.",
      ],
      id: [
        "30+ instansi",
        "Satu sistem untuk surat kota",
        "Lebih dari 30 perangkat daerah di Bandar Lampung saling berkirim surat resmi. Tugas saya ikut menghadirkan satu tempat untuk mencatat, meneruskan, dan mengarsipkannya. Saya mengembangkan fitur dengan Laravel dan React, serta menjalankan regression testing sebelum rilis.",
        "Sistem menghubungkan lebih dari 30 instansi.",
      ],
    },
    {
      en: [
        "3 roles checked",
        "Clear access rights",
        "Admins, agency heads, and staff each have different rights in every agency. To verify that access follows the role, I built a role and permission matrix and tested each combination against the system.",
        "All 3 roles were checked against the matrix.",
      ],
      id: [
        "3 peran diperiksa",
        "Hak akses yang jelas",
        "Admin, kepala instansi, dan staf punya hak yang berbeda di setiap instansi. Untuk memastikan akses mengikuti peran, saya menyusun matriks peran dan izin, lalu menguji setiap kombinasinya di sistem.",
        "Ketiga peran diperiksa terhadap matriks tersebut.",
      ],
    },
    {
      en: [
        "4-step route",
        "Letters that reach the right desk",
        "A letter passes from registration to the agency head, then to staff, then to the archive. I wanted to confirm that every letter follows that route, so I followed test letters through each step and checked who received them.",
        "All 4 steps were validated from the incoming letter to the archive.",
      ],
      id: [
        "Jalur 4 langkah",
        "Surat yang sampai ke meja yang tepat",
        "Surat bergerak dari pencatatan ke kepala instansi, lalu ke staf, lalu ke arsip. Saya ingin memastikan setiap surat mengikuti jalur itu, jadi saya mengikuti surat uji di setiap langkah dan memeriksa siapa penerimanya.",
        "Keempat langkah tervalidasi, dari surat masuk sampai arsip.",
      ],
    },
    {
      en: [
        "2 records compared",
        "An archive that can be checked",
        "Official letters may be needed again long after they are handled. The goal was to make sure the history of a letter stays correct. I compared each letter's status with its audit log, and tried to reverse a finished status without permission.",
        "The 2 records matched, and unauthorized reversals were refused.",
      ],
      id: [
        "2 catatan dicocokkan",
        "Arsip yang bisa diperiksa",
        "Surat resmi bisa dibutuhkan lagi lama setelah selesai ditangani. Tujuannya memastikan riwayat surat tetap benar. Saya mencocokkan status setiap surat dengan log auditnya, dan mencoba membalik status selesai tanpa izin.",
        "Kedua catatan cocok, dan pembalikan tanpa izin ditolak.",
      ],
    },
  ],
  casheye: [
    {
      en: [
        "7 denominations",
        "Recognizing Rupiah",
        "People who are blind or have low vision often rely on others to tell banknotes apart. My task was to teach a model to recognize the notes people use every day. I worked on a YOLOv5s detection model with the machine learning side of the team.",
        "The model covers 7 denominations, from Rp1,000 to Rp100,000.",
      ],
      id: [
        "7 nominal",
        "Mengenali Rupiah",
        "Tunanetra dan orang dengan gangguan penglihatan sering bergantung pada orang lain untuk membedakan uang. Tugas saya melatih model untuk mengenali uang yang dipakai sehari-hari. Saya mengerjakan model deteksi YOLOv5s bersama bagian machine learning di tim.",
        "Model mencakup 7 nominal, dari Rp1.000 sampai Rp100.000.",
      ],
    },
    {
      en: [
        "1,200 photos",
        "Our own dataset",
        "A model learns only as well as its examples, so the team made its own. To prepare images that are labeled and ready for training, we used our own banknote photos and labeled them in Label Studio.",
        "1,200 labeled images, split into 960 for training and 240 for validation.",
      ],
      id: [
        "1.200 foto",
        "Dataset buatan sendiri",
        "Model hanya sebaik contohnya, jadi tim membuat contohnya sendiri. Untuk menyiapkan gambar yang sudah berlabel dan siap dilatih, kami memakai foto uang milik tim dan melabelinya di Label Studio.",
        "1.200 gambar berlabel, dibagi 960 untuk pelatihan dan 240 untuk validasi.",
      ],
    },
    {
      en: [
        "40 epochs",
        "Training a small, quick model",
        "The answer has to come while someone is still holding the note. We wanted to train a model light enough for that, so we chose YOLOv5s, the small version, and trained it in PyTorch with automatic image augmentation.",
        "Training ran for 40 epochs and produced the model used in the app.",
      ],
      id: [
        "40 epoch",
        "Melatih model yang kecil dan cepat",
        "Jawaban harus muncul selagi orang masih memegang uangnya. Kami ingin melatih model yang cukup ringan untuk itu, jadi kami memilih YOLOv5s, versi kecilnya, dan melatihnya di PyTorch dengan augmentasi gambar otomatis.",
        "Pelatihan berjalan 40 epoch dan menghasilkan model yang dipakai di aplikasi.",
      ],
    },
    {
      en: [
        "2 values per scan",
        "From camera to voice",
        "The model runs in Python, while the app runs on Laravel in the browser. The goal was to connect the two so a scan ends in a spoken answer. The model was served through a FastAPI service that the web app calls with each camera image.",
        "Each scan returns 2 values, the denomination and a confidence score, and the app reads the amount aloud in Indonesian.",
      ],
      id: [
        "2 nilai per pindaian",
        "Dari kamera menjadi suara",
        "Model berjalan di Python, sedangkan aplikasinya berjalan di Laravel lewat browser. Tujuannya menghubungkan keduanya supaya pindaian berakhir dengan jawaban suara. Model dijalankan lewat layanan FastAPI yang dipanggil aplikasi web untuk setiap gambar kamera.",
        "Setiap pindaian mengembalikan 2 nilai, nominal dan skor keyakinan, lalu aplikasi menyebutkan nominalnya dalam bahasa Indonesia.",
      ],
    },
  ],
  "afenter-pcd": [
    {
      en: [
        "6 people, 1 release",
        "Leading the team",
        "Six students with different strengths had one semester project to deliver. My task was to turn the work into something people can open and use. As Project Manager, I planned the milestones, divided the tasks, and kept the documentation together.",
        "The team of 6 delivered a working app that is still online.",
      ],
      id: [
        "6 orang, 1 rilis",
        "Memimpin tim",
        "Enam mahasiswa dengan keahlian berbeda punya satu proyek semester untuk diselesaikan. Tugas saya mengubah pekerjaan itu menjadi sesuatu yang bisa dibuka dan dipakai. Sebagai Manajer Proyek, saya menyusun target, membagi tugas, dan merapikan dokumentasi.",
        "Tim beranggota 6 orang merilis aplikasi yang masih online.",
      ],
    },
    {
      en: [
        "243 photos",
        "Real parking, real light",
        "Clean sample images do not show how a campus parking area really looks. To match the conditions the system would meet, I gathered and prepared motorcycle parking photos with different light and different numbers of vehicles.",
        "243 photos from 6 campus locations.",
      ],
      id: [
        "243 foto",
        "Parkir dan cahaya yang nyata",
        "Gambar contoh yang bersih tidak menunjukkan keadaan parkir kampus yang sebenarnya. Supaya sesuai dengan kondisi yang akan ditemui sistem, saya mengumpulkan dan menyiapkan foto parkir motor dengan cahaya dan jumlah kendaraan yang beragam.",
        "243 foto dari 6 lokasi di kampus.",
      ],
    },
    {
      en: [
        "11 stages, 0 sensors",
        "Finding empty slots",
        "Parking sensors need hardware in every slot. I wanted to detect empty and occupied slots from an ordinary photo, so I co-developed an OpenCV pipeline with grayscale conversion, adaptive thresholding, morphology, and contour detection.",
        "An 11-stage pipeline marks each slot as empty or occupied, with 0 physical sensors.",
      ],
      id: [
        "11 tahap, 0 sensor",
        "Menemukan slot kosong",
        "Sensor parkir membutuhkan perangkat di setiap slot. Saya ingin mendeteksi slot kosong dan terisi dari foto biasa, jadi saya ikut mengembangkan pipeline OpenCV dengan konversi grayscale, adaptive thresholding, morfologi, dan deteksi kontur.",
        "Pipeline 11 tahap menandai setiap slot sebagai kosong atau terisi, dengan 0 sensor fisik.",
      ],
    },
    {
      en: [
        "4 pages",
        "Results anyone can read",
        "A notebook full of code does not help someone looking for a parking space. The goal was to present the process in a simple web app. I brought the pipeline into Streamlit, with slot counts and a picture for each main stage.",
        "4 pages cover the background, the dataset, the detection process, and uploading your own photo.",
      ],
      id: [
        "4 halaman",
        "Hasil yang bisa dibaca siapa saja",
        "Notebook penuh kode tidak membantu orang yang sedang mencari tempat parkir. Tujuannya menyajikan prosesnya dalam aplikasi web sederhana. Saya memasukkan pipeline ke Streamlit, lengkap dengan jumlah slot dan gambar tiap tahap utama.",
        "4 halaman memuat latar belakang, dataset, proses deteksi, dan unggah foto sendiri.",
      ],
    },
    {
      en: [
        "2 upload checks",
        "Honest limits",
        "Photos from visitors can be blurry or far more crowded than the dataset. To avoid giving a confident answer to a photo the system cannot read, the upload page checks a photo before processing it and explains the rules first.",
        "2 automatic checks: blurry photos, and photos with more than 4 motorcycles.",
      ],
      id: [
        "2 pemeriksaan unggahan",
        "Batas yang jujur",
        "Foto dari pengunjung bisa buram atau jauh lebih padat daripada dataset. Untuk menghindari jawaban yang terlihat yakin untuk foto yang tidak bisa dibaca sistem, halaman unggah memeriksa foto sebelum diproses dan menjelaskan aturannya lebih dulu.",
        "2 pemeriksaan otomatis: foto buram, dan foto dengan lebih dari 4 motor.",
      ],
    },
  ],
  "bike-sharing-dashboard": [
    {
      en: [
        "17,379 hours",
        "Preparing the data",
        "Two years of bike rentals came as raw hourly and daily tables. My task was to make the data reliable enough to draw conclusions. I checked missing values, corrected data types, and inspected outliers with Pandas.",
        "17,379 hourly records covering 731 days and 3.29 million rentals, ready for analysis.",
      ],
      id: [
        "17.379 jam",
        "Menyiapkan data",
        "Data penyewaan sepeda selama dua tahun berupa tabel mentah per jam dan per hari. Tugas saya membuat data cukup andal untuk menarik kesimpulan. Saya memeriksa nilai kosong, membetulkan tipe data, dan meninjau outlier dengan Pandas.",
        "17.379 catatan per jam yang mencakup 731 hari dan 3,29 juta penyewaan, siap dianalisis.",
      ],
    },
    {
      en: [
        "2.2× in fall",
        "When people ride",
        "An operator needs to know which season calls for the most bikes. To compare demand between seasons, I grouped daily rentals by season and charted the averages with Seaborn.",
        "Fall averages 5,644 rentals a day against 2,604 in spring, about 2.2 times as many.",
      ],
      id: [
        "2,2× di musim gugur",
        "Kapan orang bersepeda",
        "Pengelola perlu tahu musim mana yang membutuhkan sepeda paling banyak. Untuk membandingkan permintaan antarmusim, saya mengelompokkan penyewaan harian menurut musim dan menggambarkan rata-ratanya dengan Seaborn.",
        "Musim gugur rata-rata 5.644 penyewaan per hari, musim semi 2.604, sekitar 2,2 kali lipat.",
      ],
    },
    {
      en: [
        "63% fewer",
        "What bad weather costs",
        "Rain and snow keep riders at home, but by how much? I wanted to put a number on the effect of weather, so I compared average daily rentals for each weather condition.",
        "Days with light rain or snow average 1,803 rentals against 4,877 on clear days, 63% fewer.",
      ],
      id: [
        "63% lebih sedikit",
        "Dampak cuaca buruk",
        "Hujan dan salju membuat orang tinggal di rumah, tetapi seberapa besar pengaruhnya? Saya ingin menghitung pengaruh cuaca dengan angka, jadi saya membandingkan rata-rata penyewaan harian untuk tiap kondisi cuaca.",
        "Hari dengan hujan atau salju ringan rata-rata 1.803 penyewaan, hari cerah 4.877, atau 63% lebih sedikit.",
      ],
    },
    {
      en: [
        "5 p.m. peak",
        "The busiest hour",
        "Bikes have to be in place before people need them. The goal was to find the hours with the highest demand. I averaged rentals for each hour of the day across both years.",
        "5 p.m. is the busiest hour with 461 rentals on average, followed by 6 p.m. with 426.",
      ],
      id: [
        "Puncak pukul 17.00",
        "Jam tersibuk",
        "Sepeda harus tersedia sebelum orang membutuhkannya. Tujuannya menemukan jam dengan permintaan tertinggi. Saya menghitung rata-rata penyewaan untuk tiap jam selama dua tahun.",
        "Pukul 17.00 adalah jam tersibuk dengan rata-rata 461 penyewaan, disusul pukul 18.00 dengan 426.",
      ],
    },
    {
      en: [
        "3 filters",
        "A dashboard to explore",
        "A fixed report answers only the questions its author thought of. To let readers look for their own answers, I built the dashboard in Streamlit and published it on Streamlit Cloud.",
        "3 filters, date, season, and weather, update the charts, and the dashboard is open to anyone online.",
      ],
      id: [
        "3 filter",
        "Dasbor untuk dijelajahi",
        "Laporan yang tetap hanya menjawab pertanyaan yang terpikir oleh penulisnya. Untuk membiarkan pembaca mencari jawabannya sendiri, saya membangun dasbor di Streamlit dan menerbitkannya di Streamlit Cloud.",
        "3 filter, yaitu tanggal, musim, dan cuaca, memperbarui grafiknya, dan dasbornya terbuka untuk siapa saja.",
      ],
    },
  ],
  "kyuubi-mml": [
    {
      en: [
        "36.8% to 42.1%",
        "Two sources beat one",
        "Lyrics or sound alone often misses the mood of a song. My task was to show whether combining them improves the prediction. I documented the experiments and compared each single source with the combined results.",
        "Accuracy across 5 emotion groups rose from 36.8% with lyrics alone to 42.1% with lyrics and audio together.",
      ],
      id: [
        "36,8% jadi 42,1%",
        "Dua sumber lebih baik dari satu",
        "Lirik saja atau suara saja sering meleset menangkap suasana lagu. Tugas saya menunjukkan apakah penggabungan keduanya memperbaiki prediksi. Saya mendokumentasikan eksperimen dan membandingkan tiap sumber tunggal dengan hasil gabungannya.",
        "Akurasi pada 5 kelompok emosi naik dari 36,8% dengan lirik saja menjadi 42,1% dengan lirik dan audio.",
      ],
    },
    {
      en: [
        "903 songs",
        "Data with gaps",
        "Every song had audio, but not every song had lyrics or a MIDI file. To describe the dataset clearly before any model is trained, I recorded how many songs each source covers so results could be read fairly.",
        "903 songs with audio, 764 with lyrics, and 193 with MIDI.",
      ],
      id: [
        "903 lagu",
        "Data yang tidak lengkap",
        "Semua lagu punya audio, tetapi tidak semuanya punya lirik atau file MIDI. Untuk menjelaskan dataset dengan terang sebelum model dilatih, saya mencatat berapa lagu yang dicakup tiap sumber supaya hasilnya bisa dibaca dengan adil.",
        "903 lagu dengan audio, 764 dengan lirik, dan 193 dengan MIDI.",
      ],
    },
    {
      en: [
        "11 setups compared",
        "A fair comparison",
        "Three sources can be combined in many ways, and results are easy to mix up. I wanted to keep every setup measured in the same way, so I collected accuracy and macro F1 for each setup and turned them into comparison charts.",
        "11 setups compared side by side: 3 single sources and 8 combinations.",
      ],
      id: [
        "11 susunan dibandingkan",
        "Perbandingan yang adil",
        "Tiga sumber bisa digabungkan dengan banyak cara, dan hasilnya mudah tertukar. Saya ingin menjaga setiap susunan diukur dengan cara yang sama, jadi saya mengumpulkan akurasi dan macro F1 tiap susunan lalu menjadikannya grafik perbandingan.",
        "11 susunan dibandingkan berdampingan: 3 sumber tunggal dan 8 gabungan.",
      ],
    },
    {
      en: [
        "4 milestones",
        "Keeping research on track",
        "Five people worked on audio, lyrics, and MIDI at the same time. The goal was to bring the parts together on schedule. I coordinated the division of work and contributed to the paper and presentation.",
        "All 4 milestones were completed: proposal, data exploration, first experiment, and final report.",
      ],
      id: [
        "4 tahap selesai",
        "Menjaga riset tetap di jalurnya",
        "Lima orang mengerjakan audio, lirik, dan MIDI pada waktu yang sama. Tujuannya menyatukan semua bagian tepat waktu. Saya mengoordinasikan pembagian kerja dan ikut menulis makalah serta presentasi.",
        "Keempat tahap selesai: proposal, eksplorasi data, eksperimen awal, dan laporan akhir.",
      ],
    },
  ],
};

export default projectStories;
