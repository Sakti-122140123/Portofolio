// Kerangka /interactive dan /projects/<id>: bahasa, bilah atas, dan footer.
// Gaya dan kodenya dimuat terpisah, jadi halaman lain tidak terpengaruh.
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft } from "lucide-react";
import ThemeToggle from "../common/ThemeToggle";
import Footer from "../layout/Footer";
import { LanguageContext, translate } from "../../lib/language";
import "./interactive.css";

export default function Shell({ backTo, backLabel, children }) {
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
          <a href={backTo} className="deck-home" aria-label={t(backLabel)}>
            <ArrowLeft size={18} aria-hidden="true" /> <span>{t(backLabel)}</span>
          </a>
          <div className="deck-toolbar-actions">
            <button type="button" className="language-toggle" onClick={() => setLang(lang === "id" ? "en" : "id")} aria-label={switchLabel} title={switchLabel}>
              <span data-active={lang === "en"}>EN</span>
              <span data-active={lang === "id"}>ID</span>
            </button>
            <ThemeToggle />
          </div>
        </nav>
        <main>{children}</main>
        <Footer />
      </div>
    </LanguageContext>
  );
}
