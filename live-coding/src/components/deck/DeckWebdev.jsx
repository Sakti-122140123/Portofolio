import DeckSlides from "./DeckSlides";
import data from "../../data/deckWebdevData";

const webdevCertIds = [
  "Belajar Back-End Pemula dengan JavaScript",
  "Belajar Dasar Structured Query Language (SQL)",
  "Belajar Prinsip Pemrograman SOLID",
  "Cloud Practitioner Essentials (Belajar Dasar AWS Cloud)",
  "Belajar Dasar Git dengan GitHub",
  "Anggota Tim Pengembang Website Harmony FTI (Tahun Ajaran 2025/2026)",
];

export default function DeckWebdev() {
  return <DeckSlides deck="webdev" data={data} certificateIds={webdevCertIds} />;
}
