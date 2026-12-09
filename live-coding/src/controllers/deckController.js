// Controller untuk deck portofolio — tangani cetak/export PDF, navigasi slide,
// dan konfigurasi slide. Digunakan oleh komponen DeckJp (dan bisa digunakan ulang
// oleh deck lain jika diperlukan).
//
// Semua fungsi di sini murni (tidak bergantung React) sehingga mudah diuji
// dan dipakai kembali di luar komponen presentasi.

const TOTAL_SLIDES = 8;

// KONFIGURASI CETAK (PDF A4 landscape)
// Sesuai blok @media print di src/index.css: lebar 297 mm, tinggi 210 mm.
const PRINT_CONFIG = {
  paperWidth: 11.69,   // inchi (A4 landscape lebar)
  paperHeight: 8.27,   // inchi (A4 landscape tinggi)
  marginTop: 0,
  marginBottom: 0,
  marginLeft: 0,
  marginRight: 0,
  scale: 1,
  displayHeaderFooter: false,
  printBackground: true,
  landscape: true,
};

// Judul default untuk file PDF yang diekspor.
const DEFAULT_PDF_FILENAME = "deck-jp.pdf";

// Dapatkan jumlah total slide.
export function getSlideCount() {
  return TOTAL_SLIDES;
}

// Dapatkan konfigurasi cetak PDF.
export function getPrintConfig() {
  return PRINT_CONFIG;
}

// Picu pencetakan browser (hasilnya disimpan sebagai PDF lewat dialog cetak).
export function handlePrint() {
  window.print();
}

// Siapkan nama file PDF default.
export function getDefaultPdfFilename() {
  return DEFAULT_PDF_FILENAME;
}

// Konfigurasi meta slide untuk footer dan navigasi.
export function getSlideConfig() {
  return {
    total: TOTAL_SLIDES,
    print: PRINT_CONFIG,
    filename: DEFAULT_PDF_FILENAME,
  };
}
