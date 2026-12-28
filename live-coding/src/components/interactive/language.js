// Bahasa halaman interaktif: Inggris (bawaan) atau Indonesia
import { createContext, useContext } from "react";

const indonesian = {
  "Main": "Utama",
  "Projects": "Proyek",
  "Skills": "Keahlian",
  "Back to portfolio": "Kembali ke portofolio",
  "Portfolio": "Portofolio",
  "interface": "tampilan",
  "Visit site": "Buka situs",
  "Certificates": "Sertifikat",
  "Filter certificates by category": "Saring sertifikat menurut kategori",
  "Teaching Assistant": "Asisten Praktikum",
  "Organization": "Organisasi",
  "Seminars & Workshops": "Seminar & Lokakarya",
  "Others": "Lainnya",
  "Get in touch": "Hubungi saya",
  "Email Sakti": "Kirim email",
  "Interested in discussing full-time software engineering, web development, or software quality assurance opportunities? Feel free to reach out.": "Ingin membahas peluang kerja penuh waktu di bidang software engineering, pengembangan web, atau quality assurance? Silakan hubungi saya.",
  "Postman (API Testing)": "Postman (Pengujian API)",
  "Git & GitHub Version Control": "Version Control Git & GitHub",
  "Vercel Deployment": "Rilis di Vercel",
  "Everything here moves.": "Semua di sini bisa bergerak.",
  "Pick up a note and throw it. Each one is something I work with.":
    "Angkat satu catatan, lalu lempar. Setiap catatan adalah hal yang saya kerjakan.",
  "Each note is something I work with.": "Setiap catatan adalah hal yang saya kerjakan.",
  "Drop them again": "Jatuhkan lagi",
  "This site, in your hand": "Situs ini, di tangan Anda",
  "Drag the phone to turn it around. The page on its screen follows your scroll.":
    "Seret HP untuk memutarnya. Halaman di layarnya mengikuti guliran Anda.",
  "Face the front": "Hadapkan ke depan",
  "Turn the phone": "Putar HP",
  "Open certificate": "Buka sertifikat",
  "Previous certificate": "Sertifikat sebelumnya",
  "Next certificate": "Sertifikat berikutnya",
  "Open menu": "Buka menu",
  "Close menu": "Tutup menu",
  "back to top": "kembali ke atas",
  "Switch to light mode": "Ganti ke mode terang",
  "Switch to dark mode": "Ganti ke mode gelap",
  "Developer, team project": "Developer, proyek tim",
  "Website contributor": "Kontributor website",
};

export const translate = (lang, text) => (lang === "id" ? indonesian[text] ?? text : text);

export const LanguageContext = createContext({ lang: "en", t: (text) => text });
export const useLanguage = () => useContext(LanguageContext);
