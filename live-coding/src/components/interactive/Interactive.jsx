// Halaman /interactive — keahlian, proyek, HP, dan sertifikat yang bisa digerakkan.
// Gaya dan kodenya dimuat terpisah, jadi halaman lain tidak terpengaruh.
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft } from "lucide-react";
import profile from "../../data/profile";
import ThemeToggle from "../common/ThemeToggle";
import Footer from "../layout/Footer";
import FallingNotes from "./FallingNotes";
import ProjectShowcase from "./ProjectShowcase";
import PhoneModel from "./PhoneModel";
import CertificateWheel from "./CertificateWheel";
import { LanguageContext, translate } from "./language";
import "./interactive.css";

export default function Interactive() {
  const [lang, setLang] = useState(() => (localStorage.getItem("language") === "id" ? "id" : "en"));
  const language = useMemo(() => ({ lang, t: (text) => translate(lang, text) }), [lang]);
  const { t } = language;
  const switchLabel = lang === "id" ? "Switch to English" : "Ganti ke bahasa Indonesia";

  useEffect(() => {
    document.documentElement.lang = lang;
    localStorage.setItem("language", lang);
  }, [lang]);

  return (
    <LanguageContext value={language}>
      {/* ketebalan 900 untuk judul besar; halaman lain hanya memuat sampai 700 */}
      <link rel="stylesheet" precedence="default" href="https://fonts.googleapis.com/css2?family=Inter:wght@900&display=swap" />
      <div className="interactive">
        <nav className="deck-toolbar" aria-label={t("Main")}>
          <a href="/" className="deck-home" aria-label={t("Back to portfolio")}>
            <ArrowLeft size={18} aria-hidden="true" /> <span>{t("Portfolio")}</span>
          </a>
          <div className="deck-toolbar-actions">
            <button type="button" className="language-toggle" onClick={() => setLang(lang === "id" ? "en" : "id")} aria-label={switchLabel} title={switchLabel}>
              <span data-active={lang === "en"}>EN</span>
              <span data-active={lang === "id"}>ID</span>
            </button>
            <ThemeToggle />
          </div>
        </nav>
        <main>
          <FallingNotes />
          <ProjectShowcase />
          <PhoneModel />
          <CertificateWheel />
          <section id="contact" className="contact">
            <div className="section wrap">
              <h2>{t("Get in touch")}</h2>
              <p>{t("Interested in discussing full-time software engineering, web development, or software quality assurance opportunities? Feel free to reach out.")}</p>
              <div className="contact-actions">
                <a className="button" href={`mailto:${profile.links.email}`}>{t("Email Sakti")}</a>
                <a className="link" href={`mailto:${profile.links.email}`}>{profile.links.email}</a>
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </LanguageContext>
  );
}
