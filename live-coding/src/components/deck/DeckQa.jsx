import DeckSlides from "./DeckSlides";
import data from "../../data/deckQaData";

const qaCertIds = [
  "Asisten Praktikum Dasar Rekayasa Perangkat Lunak, ITERA (Semester Genap 2024/2025)",
  "Belajar Prinsip Pemrograman SOLID",
  "Belajar Dasar Manajemen Proyek",
  "Belajar Dasar Git dengan GitHub",
  "Belajar Dasar Structured Query Language (SQL)",
  "Anggota Tim Pengembang Website Harmony FTI (Tahun Ajaran 2025/2026)",
];

export default function DeckQa() {
  return <DeckSlides deck="qa" data={data} certificateIds={qaCertIds} />;
}
