// Bahasa halaman utama dan interaktif: Inggris (bawaan) atau Indonesia
import { createContext, useContext } from "react";
import homeIndonesian from "../data/homeIndonesian";

const indonesian = {
  ...homeIndonesian,
  "Main": "Utama",
  "Projects": "Proyek",
  "Skills": "Keahlian",
  "Back to portfolio": "Kembali ke portofolio",
  "Portfolio": "Portofolio",
  "Visit site": "Buka situs",
  "Filter certificates by category": "Saring sertifikat menurut kategori",
  "Teaching Assistant": "Asisten Praktikum",
  "Organization": "Organisasi",
  "Seminars & Workshops": "Seminar & Lokakarya",
  "Others": "Lainnya",
  "Hire me for your next build": "Rekrut saya untuk proyek berikutnya",
  "I am open to full-time roles in web development, software engineering, and quality assurance.":
    "Saya terbuka untuk pekerjaan penuh waktu di bidang pengembangan web, software engineering, dan quality assurance.",
  "Photos of": "Foto",
  "Inspired by": "Terinspirasi dari",
  "Certificates": "Sertifikat",
  "Postman (API Testing)": "Postman (Pengujian API)",
  "Git & GitHub Version Control": "Version Control Git & GitHub",
  "Vercel Deployment": "Rilis di Vercel",
  "I build web systems people rely on": "Saya membangun sistem web yang diandalkan banyak orang",
  "Web developer at Human Initiative. I build systems from scratch, improve the ones already in use, and test them before release, including a campus system with 11,000+ users.":
    "Web developer di Human Initiative. Saya membangun sistem dari nol, memperbaiki yang sudah berjalan, dan mengujinya sebelum rilis, termasuk sistem kampus dengan 11.000+ pengguna.",
  "See my projects": "Lihat proyek saya",
  "View project": "Lihat proyek",
  "All projects": "Semua proyek",
  "Next project": "Proyek berikutnya",
  "Previous project": "Proyek sebelumnya",
  "This project page does not exist": "Halaman proyek ini tidak ada",
  "Role": "Peran",
  "Type": "Jenis",
  "Built with": "Teknologi",
  "Starting point": "Titik awal",
  "Built from scratch": "Dibangun dari nol",
  "Existing system": "Sistem yang sudah ada",
  "The project": "Tentang proyek",
  "What I did": "Yang saya kerjakan",
  "phone": "HP",
  "Documentation": "Dokumentasi",
  "photo": "foto",
  "screenshot": "tangkapan layar",
  "Shipped, online, and responsive": "Sudah rilis, online, dan responsif",
  "Learning platforms, online payment, government correspondence, and public websites, all running in production. I am used to building responsive pages that stay comfortable on phones, tablets, and desktops.":
    "Platform belajar, pembayaran online, persuratan pemerintah, dan website publik, semuanya berjalan di produksi. Saya terbiasa membuat tampilan responsif yang nyaman di HP, tablet, dan desktop.",
  "View": "Lihat",
  "3D model": "Model 3D",
  "screen replaced": "layar diganti",
  "Certified across web, cloud, and AI": "Tersertifikasi di web, cloud, dan AI",
  "Turn the phone": "Putar HP",
  "Open certificate": "Buka sertifikat",
  "Previous certificate": "Sertifikat sebelumnya",
  "Next certificate": "Sertifikat berikutnya",
  "Open menu": "Buka menu",
  "Close menu": "Tutup menu",
  "back to top": "kembali ke atas",
  "Switch to light mode": "Ganti ke mode terang",
  "Switch to dark mode": "Ganti ke mode gelap",
};

export const translate = (lang, text) => (lang === "id" ? indonesian[text] ?? text : text);

export const LanguageContext = createContext({ lang: "en", setLang: () => {}, t: (text) => text });
export const useLanguage = () => useContext(LanguageContext);
