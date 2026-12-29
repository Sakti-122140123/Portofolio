// Kerangka /interactive dan /projects/<id>: bahasa, bilah atas, dan footer.
// Gaya dan kodenya dimuat terpisah, jadi halaman lain tidak terpengaruh.
import { ArrowLeft } from "lucide-react";
import LanguageProvider from "../common/LanguageProvider";
import LanguageToggle from "../common/LanguageToggle";
import ThemeToggle from "../common/ThemeToggle";
import Footer from "../layout/Footer";
import { useLanguage } from "../../lib/language";
import "./interactive.css";

function Toolbar({ backTo, backLabel }) {
  const { t } = useLanguage();
  return (
    <nav className="deck-toolbar" aria-label={t("Main")}>
      <a href={backTo} className="deck-home" aria-label={t(backLabel)}>
        <ArrowLeft size={18} aria-hidden="true" /> <span>{t(backLabel)}</span>
      </a>
      <div className="deck-toolbar-actions">
        <LanguageToggle className="language-toggle" />
        <ThemeToggle />
      </div>
    </nav>
  );
}

export default function Shell({ backTo, backLabel, children }) {
  return (
    <LanguageProvider>
      {/* ketebalan 900 untuk judul besar; halaman lain hanya memuat sampai 700 */}
      <link rel="stylesheet" precedence="default" href="https://fonts.googleapis.com/css2?family=Inter:wght@900&display=swap" />
      <div className="interactive">
        <Toolbar backTo={backTo} backLabel={backLabel} />
        <main>{children}</main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}
